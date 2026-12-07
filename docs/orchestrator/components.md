# Components

The runtime launches workspace packages as separate processes. ROS 2 connects
them through topics for streams and **services** for requests with a response.
A **launch file** starts nodes and supplies their configuration. See the
[ROS reference](ros_reference.md) for precise names, types and profiles.

## Acquisition and observation

| Component | Inputs and outputs | When data is missing |
| --- | --- | --- |
| `hardware_bridge` | Owns the UDP socket. Filters the configured device peer, parses packets and validates source clock and order. Emits typed `ExoTelemetry`, available `JointState` and `Imu` readings, and diagnostic status. In typed hardware mode it also owns the final device-command gate. | Malformed, stale or mismatched samples cannot supply fresh observations. Requested and received groups remain visible alongside value availability. |
| `telemetry_monitor` | Observes acquisition telemetry and reports freshness, rates, source/order and group availability through diagnostics. Launches alongside acquisition or replay. | The operator can see waiting, stale or invalid data as a change in diagnostic status. |
| `state_orchestrator` | Listens to acquisition and diagnostics. Publishes `/eduexo/system_state` at a nominal 10 Hz with source, session and connectivity state. | A 0.5 s default freshness limit gates the passive summary. The observer's request field describes its own Idle baseline. For live typed-control state, inspect the control view and device transmission status. |
| `unity_bridge` | Relays accepted telemetry from the profile's acquisition namespace to `/eduexo/unity/telemetry` with reliable depth-1 delivery. The ROS-TCP endpoint exposes it to the Game. | The relay suppresses old or invalid samples and waits for a new valid sample. The absence of fresh samples is observable as a client timeout. |
| UDP fixture and `testdata_replay` | Mock simulates the UDP device; replay reads the packaged fixture and publishes ROS samples directly. | Mock includes a scheduled silence/recovery cycle. Replay reaches EOF and stops publishing. |

## Client and control paths

```mermaid
flowchart TB
    DASH["Dashboard backend"]
    GAME["Game"]
    BRIDGE["Hardware bridge · final command checks"]
    EXO["EduExo embedded controller"]
    ROS["ROS topics and services"]
    HTTPS["HTTPS operator gateway · paired identity"]
    WS["rosbridge · telemetry"]
    TCP["ROS-TCP endpoint"]
    POLICY["Normalized control policy"]

    EXO -->|"UDP telemetry"| BRIDGE
    BRIDGE --> ROS
    ROS --> WS --> DASH
    ROS <--> TCP <--> GAME
    DASH -->|"authorized request"| HTTPS --> POLICY
    ROS -->|"observations and context"| POLICY
    POLICY -->|"short-lived ROS intent"| BRIDGE
    BRIDGE -->|"validated UDP request"| EXO
```

- **Game relay and TCP endpoint** — the Game consumes relayed sensor messages
  and can supply permitted Game observations, samples and events. Its TCP
  connection and the device's UDP acquisition are independent links.
- **rosbridge** — serves a loopback WebSocket in
  the hardware and mock profiles. The Dashboard telemetry adapter uses that
  route for subscriptions. Deployed client compatibility depends on its
  selected transport and source.
- **Operator gateway** — uses HTTPS with mutual TLS, where both sides
  authenticate with certificates. Operator requests require the
  `dashboard-operator` role. Pairing, a current operator lease and a valid
  control context are distinct requirements. Mock and legacy scope do not
  provide typed physical Gain control.
- **Normalized coordinator** — runs in the typed hardware scope. It combines
  approved operator presence, calibration and live acquisition context with
  the selected manual reference or Game observation. A valid application
  creates a short-lived control intent. Lost presence, stale required data
  or a changed context revokes the application and requires a fresh one.
- **Final device gate** — the hardware bridge validates intent lifetime,
  source/session, required encoder and force values, limits, persistent
  command IDs and acceptance progress. In the typed wire profile, Type 0
  requests Idle. Activation passes through a firmware acceptance stage before
  requested Gain can be sent. A firmware report or matching `LastID` gives
  protocol evidence. Physical motion and stop timing require independent
  verification.

The typed controller uses a nominal 20 ms period. The periodic ROS intent
has a 100 ms lifetime. These settings specify the host policy. The embedded
controller and independent local stop remain responsible for local safety.
`Send=63` is the acquisition policy. In typed JSON, it is not an extra
packet field. A Type 5 update with zero Gain and a Type 0 Idle request have
different device semantics.

The older `mode_orchestrator` coordinates a separate opt-in mode experiment
using ROS requests and reference leases. Simulated standby and M3
network-entry/WSS experiments also have their own launch paths. They are
included in the source inventory where relevant and are outside the four
handover profiles.

## Recording and export

`session_recorder` starts with the observation launch and opens a bag only
after an explicit REC request. It subscribes to acquisition, status and
optional Game context, and writes through a bounded worker queue to
rosbag2/SQLite. Recording selection changes the copied data written to storage.
Review IMU and raw-packet selection when those data are needed. REC start,
confirmed `RECORDING`, pause, finalization and completion are separate states.

The writer queue holds up to 1,024 messages and splits storage every 60 s.
The owner sends a nominal 2 Hz heartbeat. After 2 s without owner presence
the recorder finalizes the affected session as incomplete. Queue overflow
and storage errors also surface in the recorder's status. `COMPLETED` means
the writer has closed and final metadata has been persisted.

`session_exporter` serves the recording library from a separate process. It
lists completed sessions and can run export jobs using scratch data without
altering the source bag. The library-only profile uses this path with no live
EXO. The handover's stored telemetry and metadata do not carry the full
normalized intent and acceptance history, so a bag alone cannot reconstruct
every control decision.

## State to check during operation

| Question | Use this evidence |
| --- | --- |
| Is the service available? | Container health and `/eduexo/recording/library` availability. |
| Is EXO telemetry fresh? | Telemetry and relay header age, source/session, group availability, diagnostics and the dedicated IMU stream. |
| Is the device reporting Idle? | Fresh device-reported mode and, for typed hardware, the corresponding transmission phase. |
| Is there valid actuator authority? | Current gateway lease, control context, intent and bridge status. |
| Is REC active or finished? | A fresh `/eduexo/recording/status` from the owning runtime. |

The [operation guide](operation.md) walks through the read-only checks and
shows what evidence to collect before changing profiles.
