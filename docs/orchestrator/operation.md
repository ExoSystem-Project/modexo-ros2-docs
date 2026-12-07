# Operation & troubleshooting

Run these examples from an extracted, configured 4 December 2026 source
handover with its image built. Commands on this page refer to that snapshot.
Use [Requirements & Containers](requirements.md) to identify the profile,
container and matching endpoints before looking at live data.

## Start with the UDP mock

Confirm `MODEXO_MODE=udp_mock` in `.env`. The configured defaults are ROS
domain 44, TCP `127.0.0.1:10011` and UDP loopback 23911/20211.
Run the following commands in separate terminals.

**Terminal 1 — start and follow logs**

<!-- shared: mock_start -->
```bash
bash scripts/manage.sh start
bash scripts/manage.sh logs
```
<!-- /shared -->

Use `start` when there is no container for this extraction. If it is already
running, follow its logs. Use the guarded `recreate` when replacing a stopped
container or applying a profile change.

**Terminal 2 — check availability and inspect the graph**

<!-- shared: mock_status -->
```bash
bash scripts/manage.sh health
bash scripts/manage.sh status
bash scripts/manage.sh shell
```
<!-- /shared -->

`health` exits successfully when the recording-library service can be reached.
`status` lists the graph and reports gateway status in this profile. Inside
`shell`, which loads the Jazzy environment and the matching workspace overlay,
use read-only ROS commands.

<!-- shared: mock_inspect -->
```bash
printenv ROS_DISTRO ROS_DOMAIN_ID ROS_AUTOMATIC_DISCOVERY_RANGE
ros2 node list
ros2 topic info /eduexo_mock/telemetry --verbose
timeout 10s ros2 topic echo /eduexo_mock/telemetry --qos-reliability best_effort --once
timeout 10s ros2 topic echo /eduexo/unity/telemetry --once
timeout 10s ros2 topic hz /eduexo_mock/telemetry
ros2 interface show eduexo_interfaces/msg/ExoTelemetry
```
<!-- /shared -->

Expect Jazzy, domain 44 and localhost discovery under the default mock
configuration. When data are flowing, the acquisition and relay samples should
identify `source: udp_mock` with advancing samples. The fixture pauses once
after about 15 seconds for about one second, then recovers. Watch continuous
logs and note the transition and recovery. A controlled exit code 124 from
the bounded `hz` observation simply ends its reporting window. During
`echo --once` it means that no message arrived within the window.

This fixture requests only `ENC` and `FOR`. Use it to verify the local UDP
parsing and the ROS graph without a physical device. A valid relay sample
verifies the ROS-side Game relay. Actual Game input requires a compatible
player test.

## Replay and library

Finish any active REC and use the original extraction to stop its runtime.

<!-- shared: profile_stop -->
```bash
bash scripts/manage.sh stop
```
<!-- /shared -->

In `.env`, set `MODEXO_MODE` to `replay` or `library`, with
`MODEXO_ROS_DOMAIN_ID=42` and `MODEXO_TCP_PORT=10000` for the documented
defaults. Use the guarded commands to bring up the selected profile.

<!-- shared: profile_restart -->
```bash
bash scripts/manage.sh config
bash scripts/manage.sh recreate
bash scripts/manage.sh logs
```
<!-- /shared -->

For replay, inspect `/eduexo_replay/telemetry` while playback is in progress.
The fixture is played once and stops publishing at EOF. After the last sample,
freshness expires. The acquisition namespace changes, while the Unity relay
output retains its default name.

For library mode, run `bash scripts/manage.sh health`, then enter
`bash scripts/manage.sh shell` to list sessions from the library service.

<!-- shared: library_list -->
```bash
ros2 service call /eduexo/recording/library eduexo_interfaces/srv/RecordingCommand \
  "{operation: list, request_json: '{}'}"
```
<!-- /shared -->

A successful response contains a `sessions` list, which can be empty, and a
host recording root. Use completed session IDs when inspecting or exporting
historical recordings. Library mode starts the exporter and ROS-TCP only,
so the recorder interlock does not apply to a library-only stop.

## Hardware Idle acquisition

Use hardware only after the software checks pass and the installation's
firmware profile, device IPv4 and independent local stop are established.
Finish REC first and stop the previous profile through its own launcher.
For a handover configured on a different PC, verify that it has the same
source snapshot and matching image. A separate verified file transfer is
needed for a built image or player.

Use `MODEXO_MODE=hardware`, `MODEXO_ROS_DOMAIN_ID=42`,
`MODEXO_TCP_PORT=10000` and the installation's confirmed `MODEXO_REMOTE_IP`.
Use `MODEXO_WIRE_PROFILE=eduexo_json_6g_v1` only with confirmed compatible
firmware and independent local-stop evidence. The two prerequisite flags
record those checks. A legacy device needs its matching `legacy` profile and
the verified encoder conversion. The service requests all six acquisition
groups in either hardware profile.

**Terminal 1 — start the configured hardware profile and keep logs visible**

<!-- shared: hardware_start -->
```bash
bash scripts/manage.sh config
bash scripts/manage.sh recreate
bash scripts/manage.sh logs
```
<!-- /shared -->

Look for `Type=0 (Idle)`, `Send=63` and the six requested groups. The typed
profile uses Type 0 for Idle. Its `Send=63` label describes acquisition
policy. The startup log can report hardware readiness separately from the
ongoing acquisition process.

**Terminal 2 — run the passive full-acquisition gate**

<!-- shared: hardware_check -->
```bash
bash scripts/manage.sh check
```
<!-- /shared -->

The check subscribes for six seconds to the raw ROS telemetry, the Unity
relay, dedicated IMU, bridge diagnostics and `SystemState`. It checks
transmission status as well for typed hardware. It does not open a second
UDP socket or issue control requests.

Compare both the **ROS** and **UNITY** sections in the report. UNITY refers to
the ROS relay feeding the Game. For each of the six groups, record whether the
group was received, whether the reading is available, how many samples
arrived and the observed rate. Keep age and source/session information.

| Group requested by `Send=63` | Mask bit | What to look for |
| --- | ---: | --- |
| `ENC` | 1 | Received and valid elbow encoder sample. |
| `FOR` | 2 | Received and valid force-channel sample. |
| `EMG1` | 4 | Received and available EMG channel 1. |
| `EMG2` | 8 | Received and available EMG channel 2. |
| `IMU` | 16 | Received available values, plus a fresh dedicated `/eduexo/imu` sample. |
| `ACT` | 32 | Received group. The value may be unavailable in Idle. |

Expect **6/6 groups**, `missing=none`, valid fresh telemetry and relay,
recent `SystemState` reporting `OK` with Idle requested, and a final `PASS`.
The checker enforces a 0.5 s freshness bound for key samples. The typed
Idle baseline also requires fresh device-reported mode 0 and matching Type 0
transmission status. Null or missing EMG or IMU values prevent strict
full-acquisition approval. Keep the requested mask and diagnose the missing
stage if the gate fails.

Full acquisition starts with REC inactive. Before deliberately recording,
review storage fields, IMU and raw-packet selection. Preserve any explicit
custom selection. After REC, allow finalization to finish, then use
`bash scripts/manage.sh stop` for a guarded shutdown. Ctrl+C in the detached
log follower closes the log view while the container continues running.

## Troubleshooting

| Observation | Check next |
| --- | --- |
| Docker unavailable or permission denied | Use `docker info` to check daemon access, then confirm Compose v2 and Buildx. Keep the actual errors with the host version. |
| A port is occupied or another extraction owns the project | Identify the existing owner and finish REC before using its launcher to stop it. A host-networked container uses actual host ports. |
| Nodes or topics are missing | Verify `ROS_DISTRO`, `ROS_DOMAIN_ID`, discovery range, namespace and the sourced overlay from `manage.sh shell`. Compare with the [profile table](requirements.md#runtime-profiles). |
| Topic exists but `echo` receives nothing | Inspect publishers, subscribers and QoS with `ros2 topic info <topic> --verbose`. Use best effort when observing the acquisition topic, and check age, validity and source. |
| ROS telemetry is current but relay is absent | Check `unity_bridge`, input namespace, expected source and relay freshness. Inspect the relay topic before diagnosing the client. |
| Health passes but strict acquisition fails | Read Terminal 1 diagnostics and the group table in Terminal 2. Check the actual hardware profile, firmware/units, selected IPv4, availability and recent data on both streams. |
| Stop or recreate is blocked | Find the recorder owner and wait for a fresh `IDLE` or `COMPLETED` status after finalization. A missing or stale recorder status also blocks transition. |

## Verification record

For each run, capture date, operator, host/architecture, Docker and Compose
versions, image ID, source revision, profile, observed rates and output.
Record smoke tests, native ROS mock, replay, hardware and client tests as
separate results. Keep actual device addresses, credentials and recordings out
of public evidence.

| Stage | Evidence for this edition |
| --- | --- |
| Source and package | The 4 December packaging record reports archive integrity, file manifest and Compose configuration checks. The related source reviews exercised offline fixtures. These are historical preparation results. |
| Native Jazzy, mock and replay | No fresh run of this handover was supplied for this documentation edition. On the target Linux host, the operator can run `bash scripts/manage.sh test` in its isolated test container and attach the output along with the live mock and replay observations above. |
| Physical acquisition | Unverified for this edition. The operator runs and records the two-terminal Idle check on the matched installation. |
| Game or remote Dashboard | Unverified for this edition. ROS relay and service observations cover the Orchestrator side. Actual application acceptance needs the matching client. |

The manual describes observed or declared software behavior at the pinned
revision. For example, the passive state observer's Idle request is separate
from the typed control view, and some gateway observations have incomplete
freshness and provenance checks in this revision. Use the live evidence for
the specific stage you are assessing.
