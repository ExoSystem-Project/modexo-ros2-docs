# ROS 2 graph & packages

This is the Jazzy graph for the documented source revision. Names are relative
to the acquisition namespace where marked `<ns>`. Use `eduexo` for hardware,
`eduexo_mock` for the packaged UDP mock and `eduexo_replay` for replay.
Other paths are absolute unless the launch explicitly allows an override.

A **package** is a build and distribution unit. A **node** is a participant in
the ROS graph. A **topic** carries messages, while a **service** receives a
request and returns a response. **Quality of Service (QoS)** configures how
endpoints deliver and retain messages. Publisher and subscriber policies must
be compatible for messages to flow.

## Workspace packages and nodes

| Package | Source version | Nodes, executables or responsibility |
| --- | --- | --- |
| `eduexo_bringup` | `0.1.0` | Launch files and YAML that select and configure the graph. |
| `eduexo_hardware_bridge` | `0.1.0` | `hardware_bridge`, `udp_mock` process and separate `isolated_motor_bridge` bench executable. |
| `eduexo_interfaces` | `0.1.0` | Builds 13 message types and seven service types. |
| `eduexo_monitoring` | `0.1.0` | `telemetry_monitor` for acquisition/replay, `fake_monitor` for synthetic JointState. |
| `eduexo_orchestrator` | `0.1.0` | `state_orchestrator`, `session_recorder`, `session_exporter`, `dashboard_gateway`, legacy `mode_orchestrator` and simulated `runtime_supervisor`. Also contains administration, network entry and offline tools. |
| `eduexo_sim` | `0.1.0` | `testdata_replay`, `fake_exo_state_publisher`, `semantic_state_scenario` and simulation support. |
| `eduexo_unity_bridge` | `0.1.0` | `unity_bridge`, the reliable telemetry relay. |
| `ros_tcp_endpoint` | `0.7.0` | Vendored `default_server_endpoint` executable, whose main node is `UnityEndpoint`. It creates ROS endpoints on behalf of a connected Game. |

The `session_observation` launch uses `/eduexo` for the observer, recorder and
exporter, even when their input is mock or replay. The hardware handover
briefly starts a passive probe during hardware startup. The sensor monitor and
bridge use the acquisition namespace. rosbridge is a separate Jazzy dependency
started only in the hardware and mock profiles.

## Topics

All custom types in these tables are from `eduexo_interfaces/msg`.
Standard types are fully qualified. For QoS, **sensor data** means
KEEP_LAST depth 5, BEST_EFFORT and VOLATILE. A bare depth here describes a
reliable, volatile KEEP_LAST publisher unless stated otherwise. Subscriber
queue depths are identified independently. **TRANSIENT_LOCAL** can deliver
the latest retained value to a compatible late subscriber.
[ROS 2 QoS policies](https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html)

### Acquisition and state

| Topic | Type | Publisher → representative subscribers | Profile and QoS |
| --- | --- | --- | --- |
| `/<ns>/telemetry` | `ExoTelemetry` | Bridge or replay → monitor, observer, recorder, relay and configured gateway. | Hardware, mock, replay. Sensor data. |
| `/<ns>/joint_states` | `sensor_msgs/msg/JointState` | Bridge or replay → recorder. Synthetic fixture → synthetic monitor. | Acquisition/replay and separate synthetic demo. Sensor data. |
| `/<ns>/imu` | `sensor_msgs/msg/Imu` | Bridge or replay → recorder and hardware probe when applicable. Samples require complete valid IMU values. | Acquisition/replay. Sensor data. |
| `/<ns>/legacy_json` | `std_msgs/msg/String` | Bridge or replay → compatibility or CLI bag subscribers. | Acquisition/replay. Sensor data, separately limited to 30 Hz by default. |
| `/<ns>/diagnostics` | `diagnostic_msgs/msg/DiagnosticArray` | Bridge/replay and telemetry monitor → observer, recorder and hardware probe where applicable. | Reliable depth 10 publication. Recorder requests depth 100. |
| `/eduexo/unity/telemetry` | `ExoTelemetry` | Unity relay → ROS-TCP clients and passive probe. | Hardware, mock, replay. Reliable depth 1. |
| `/eduexo/system_state` | `SystemState` | Observer → clients and recorder. | Hardware, mock, replay. Reliable depth 10, recorder depth 100. |
| `/eduexo/device/state` | `ExoDeviceState` | Bridge → normalized coordinator where enabled. | Hardware and mock bridge. Reliable, TRANSIENT_LOCAL depth 1. |

### Control and Game context

| Topic | Type | Publisher → representative subscribers | Profile and QoS |
| --- | --- | --- | --- |
| `/eduexo/control/normalized_intent` | `NormalizedControlIntent` | Coordinator → final bridge. | Typed control. BEST_EFFORT depth 1. |
| `/eduexo/control/json_tx` | `JsonTransmissionStatus` | Bridge → coordinator and probes. | JSON bridge. Reliable depth 1. |
| `/eduexo/control/view` | `std_msgs/msg/String` | Coordinator → client control view. | Typed control. Reliable depth 1, JSON `schemaVersion=1`. |
| `/eduexo/calibration/state` | `ExoCalibration` | Coordinator → bridge and compatible Game client. | Typed control. Reliable, TRANSIENT_LOCAL depth 1. |
| `/eduexo/game/sample` | `GameSample` | Game via ROS-TCP → recorder. | Game-connected observation. Recorder depth 100. |
| `/eduexo/game/events` | `GameEvent` | Game via ROS-TCP → recorder. | Game-connected observation. Recorder depth 100. |
| `/eduexo/game/scene` | `std_msgs/msg/String` | Game scene JSON → recorder. | Optional scene context. Recorder depth 100. |
| `/eduexo/game/dashboard_state` | `std_msgs/msg/String` | Game operational JSON → coordinator or non-normalized gateway. | When a compatible Game and gateway are present. Gateway subscriber depth 10. |
| `/eduexo/control/reference` | `ControlReference` | Legacy reference source → mode orchestrator. | Legacy mode experiment. Subscriber depth 1. |
| `/eduexo/control/command` | `ControlCommand` | Legacy mode orchestrator → hardware bridge. | Legacy mode experiment. Depth 1. |
| `/eduexo/control/receipt` | `CommandReceipt` | Bridge → legacy mode orchestrator. | Legacy mode experiment. Depth 10. |
| `/eduexo/control/state` | `ModeControlState` | Mode orchestrator → experimental clients. | Legacy mode experiment. Depth 10. |

### Recording and fixtures

| Topic | Type | Publisher → representative subscribers | Profile and QoS |
| --- | --- | --- | --- |
| `/eduexo/recording/heartbeat` | `std_msgs/msg/String` | Owning application or gateway → recorder. | When an observation recorder is running. Recorder subscriber depth 10. |
| `/eduexo/recording/status` | `RecordingStatus` | Recorder → clients, bridge, passive checks and recorder itself. | Hardware, mock, replay. Publisher depth 10, recorder subscriber depth 100. |
| `/eduexo/recording/metrics` | `std_msgs/msg/String` | Recorder → gateway. | Recorder output. Reliable depth 10. |
| `/eduexo/recording/markers` | `std_msgs/msg/String` | Recorder → its storage path. | Recorder output. Reliable depth 100. |
| `/eduexo_test/system_state` | `SystemState` | Semantic-state fixture → test subscribers. | Separate fixture. Reliable depth 10. |
| `/eduexo/bench/probe_result` | `std_msgs/msg/String` | Motor-isolated diagnostic owner → bench subscribers. | Separate bench workflow. Reliable, TRANSIENT_LOCAL depth 10. |

The ROS-TCP subscriber defaults to a reliable depth-10 subscription. Use the
explicit Unity relay to bridge the acquisition stream's best-effort policy.
Application-level client queues are separate from DDS QoS. During a live
session, `ros2 topic info <topic> --verbose` reports actual endpoints and their
configured QoS.

## Services

Types below belong to `eduexo_interfaces/srv`. These use default ROS service
QoS. In mixed profiles, confirm the provider and scope before sending a
request.

| Service | Type | Provider and purpose |
| --- | --- | --- |
| `/eduexo/calibration/manage` | `ManageExoCalibration` | Normalized coordinator. Shared reference-limit metadata. |
| `/eduexo/device/select` | `SelectExoDevice` | Bridge. Guarded, revision-checked peer selection. |
| `/eduexo/game/dashboard_command` | `RecordingCommand` | Compatible Game via ROS-TCP. Bounded Game-local requests. |
| `/eduexo/recording/start` | `StartRecording` | Recorder. Request a new session using explicit storage selection. |
| `/eduexo/recording/stop` | `StopRecording` | Recorder. Finalize the matching session. |
| `/eduexo/recording/control` | `RecordingCommand` | Recorder. Pause, resume, inspect or mark a recording. |
| `/eduexo/recording/export` | `ExportRecording` | Exporter. Export a completed bag to CSV or TXT. |
| `/eduexo/recording/library` | `RecordingCommand` | Exporter. Session listing, details and controlled export or library jobs. |
| `/eduexo/control/request_mode` | `RequestMode` | Legacy mode orchestrator in the separate mode experiment. |
| `/eduexo/bench/probe_mode` | `RequestMode` | Isolated motor bench diagnostic. |

## Timing and units

| Setting | Meaning |
| --- | --- |
| Bridge receive poll | 100 Hz with up to 32 packets per poll by default. Actual ROS publication depends on accepted packets. |
| Monitor and observer | Diagnostics at a nominal 1 s period. Monitor watchdog checks at 50 ms. Passive system state at 10 Hz. |
| Relay | Up to 50 Hz by default, with a 0.5 s freshness bound. |
| Typed control | 50 Hz nominal intent/transmission timing, intent lifetime 100 ms. Calibration/control view at 10 Hz and device state at 5 Hz. Operator lease lasts 2 s. |
| Recording | Status at 10 Hz. Nominal owner heartbeat at 2 Hz, owner timeout 2 s. |
| Clocks | ROS stamps record host-side observation time. Device uptime, typed command UTC milliseconds and internal monotonic timers serve different purposes. Hardware `tau_ms` records the valid receive interval. Typed acceptance RTT is derived from a matching `LastID`. |
| Angles | ROS elbow angles and references are in radians. The typed wire profile supplies encoder and reference values in degrees. The legacy profile converts configured counts first, then converts degrees to radians. |
| Force and IMU | `raw_force` retains the device count-domain channel. Legacy conversion constants are configuration values. ROS IMU acceleration is m/s² and angular speed is rad/s. |

A timer rate is a code setting. Timely host callbacks, reliable transport
and device acknowledgments are independent observations. Use the
[operations guide](operation.md) to record actual rates and freshness.

[Parameters and launch defaults](ros_configuration.md) · [Message and service catalog](ros_interfaces.md)
