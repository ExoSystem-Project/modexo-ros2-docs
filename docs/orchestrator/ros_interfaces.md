# Message & service catalog

The interface package generates ROS types from the workspace definitions.
Messages carry fields on topics. A service has a request and a response,
separated in its definition by `---`. The catalog below lists the declared
fields and constants. To inspect the exact installed definition and its
comments, use `ros2 interface show eduexo_interfaces/msg/ExoTelemetry` or
`ros2 interface show eduexo_interfaces/srv/StartRecording` inside the handover
shell. Endpoint associations are in the [ROS graph](ros_reference.md).

For `ExoTelemetry`, separate the host stamp/sequence from the device uptime.
The legacy `available` array indexes SHFE, EFE, REFSHFE, REFEFE, TORQUE,
EMG1, EMG2, U, TAU, MODE and TIME, in that order. A false flag means the
corresponding numeric slot is unavailable. Raw encoder/force, actuator and
IMU values have their own flags. A valid zero is distinct from an unavailable
reading. `efe_rad` is the converted angle regardless of the raw input unit.

`SystemState` semantic control constants and firmware-reported
`device_control_mode` belong to separate domains. For physical hardware,
a report gives protocol state. Host telemetry and mode fields do not certify
physical movement.

## Messages

### `CommandReceipt`

Legacy bridge receipt with command identity and an acceptance reason. It has no measurement of physical execution.

<!-- shared: commandreceipt -->
```text
std_msgs/Header header
string request_id
uint64 command_sequence
uint64 telemetry_sequence
bool sent
string reason
```
<!-- /shared -->

### `ControlCommand`

Short-lived legacy control command issued for a specific source and session.

<!-- shared: controlcommand -->
```text
std_msgs/Header header
string request_id
uint64 sequence
uint8 mode
float64 value_si
float64 reference_rad
float64 torque_nm
string source
string session_id
uint64 telemetry_sequence
float64 valid_for_s
string issuer
```
<!-- /shared -->

### `ControlReference`

Legacy control reference with requester identity, angle and reference lease.

<!-- shared: controlreference -->
```text
std_msgs/Header header
string request_id
float64 target_rad
bool paused
```
<!-- /shared -->

### `ExoCalibration`

Revisioned shared calibration context and commanded-reference limits in radians.

<!-- shared: exocalibration -->
```text
std_msgs/Header header
string source
float64 minimum_rad
float64 maximum_rad
uint64 revision
bool persisted
bool capturing
bool has_minimum
bool has_maximum
```
<!-- /shared -->

### `ExoDeviceState`

Effective peer and acquisition session, transition status and recorder readiness.

<!-- shared: exodevicestate -->
```text
std_msgs/Header header
string source
string session_id
uint64 revision
string ipv4
uint16 port
string wire_profile
bool telemetry_fresh
bool sequence_ready
uint8 received_group_mask
uint8 available_group_mask
string state
string error
bool recorder_ready
string recorder_status
```
<!-- /shared -->

### `ExoTelemetry`

Typed acquisition with host reception identity, device uptime when present, radians, raw values and availability flags.

<!-- shared: exotelemetry -->
```text
std_msgs/Header header
string source
string session_id
uint64 receive_sequence
bool device_time_available
uint64 device_time_ms
bool[11] available
float64 shfe_rad
float64 efe_rad
float64 ref_shfe_rad
float64 ref_efe_rad
float64 torque_nm
float64 emg1_raw
float64 emg2_raw
float64 u_nm
float64 tau_ms
float64 time_s
int8 mode
int8 device_control_mode
bool raw_encoder_available
float64 raw_encoder
bool raw_force_available
float64 raw_force
bool actuator_position_available
float64 actuator_position_deg
bool imu_available
float64[3] acceleration_m_s2
float64[3] angular_velocity_rad_s
string raw_packet
```
<!-- /shared -->

### `GameEvent`

Discrete Game event with run identity and optional contextual metadata.

<!-- shared: gameevent -->
```text
std_msgs/Header header
uint64 sequence
string event_type
string context_json
eduexo_interfaces/GameSample snapshot
```
<!-- /shared -->

### `GameSample`

Periodic Game observation with run identity, sequence, Game time and optional EXO context.

<!-- shared: gamesample -->
```text
std_msgs/Header header
string game_run_id
uint64 sequence
float64 monotonic_s
float64 game_time_s
string game_state
float32 player_x
float32 player_y
float32 distance
int32 coins
int32 completed_segments
bool paused
bool input_ready
float32 normalized_angle
bool exo_reference_available
string exo_source
string exo_session_id
uint64 exo_sequence
builtin_interfaces/Time exo_stamp
```
<!-- /shared -->

### `JsonTransmissionStatus`

Bridge transmission phase, payload, blocked control generation and acceptance/RTT observations.

<!-- shared: jsontransmissionstatus -->
```text
std_msgs/Header header
string source
string session_id
string payload
string destination
uint64 sent_count
float64 rate_hz
bool operator_active
string reference_source
string safety_reason
string blocked_generation
bool has_rx_interval
float64 rx_interval_ms
float64 host_rx_age_ms
bool has_rx
int8 reported_device_mode
bool has_rtt
float64 rtt_ms
string error
string wire_profile
string control_phase
uint64 receive_sequence
bool sequence_ready
bool has_last_id
uint32 last_id
bool has_last_id_progress
float64 last_id_age_ms
```
<!-- /shared -->

### `ModeControlState`

Legacy mode controller state, reference and transition reason.

<!-- shared: modecontrolstate -->
```text
std_msgs/Header header
string observer_id
uint64 sequence
string request_id
string source
string session_id
string status
string reason
uint8 requested_mode
int8 reported_mode
bool experimental_enabled
bool physical_confirmed
float64 reference_rad
float64 position_rad
float64 torque_nm
float64 output_si
uint8 command_type
uint64 control_ticks
uint64 late_ticks
float64 observed_rate_hz
```
<!-- /shared -->

### `NormalizedControlIntent`

Expiring normalized intent with authority, source/session, calibration context, reference and Gain.

<!-- shared: normalizedcontrolintent -->
```text
std_msgs/Header header
string issuer
string generation
uint64 sequence
string source
string session_id
uint64 calibration_revision
float64 minimum_rad
float64 maximum_rad
float64 gain
bool has_reference
float64 reference_rad
bool operator_active
string reference_source
string reason
float64 valid_for_s
bool armed
```
<!-- /shared -->

### `RecordingStatus`

Writer state with recorder/session identity, sequence and storage status.

<!-- shared: recordingstatus -->
```text
std_msgs/Header header
string recorder_id
uint64 sequence
string session_id
string status
string[] groups
uint64 received
uint64 persisted
uint64 dropped
bool complete
string message
```
<!-- /shared -->

### `SystemState`

Passive observation of source connectivity, session and requested/reported mode context.

<!-- shared: systemstate -->
```text
int8 UNKNOWN=-1
int8 IDLE=0
int8 TRANSPARENT=1
int8 ASSISTIVE=2
int8 RESISTIVE=3
std_msgs/Header header
string observer_id
uint64 sequence
string source
string exo_session_id
uint64 last_exo_sequence
string connection_status
int8 requested_mode
int8 confirmed_mode
string confirmation_source
int8 legacy_host_mode
uint64 received
uint64 rejected
string reason
```
<!-- /shared -->

## Services

### `ExportRecording`

Request a CSV or TXT export from a closed session and receive its relative output path.

<!-- shared: exportrecording -->
```text
string session_id
string format
---
bool success
string output_directory
string message
```
<!-- /shared -->

### `ManageExoCalibration`

Request a bounded shared-calibration metadata operation and receive its status or response.

<!-- shared: manageexocalibration -->
```text
string operation
string owner
string request_json
---
bool success
string message
string response_json
```
<!-- /shared -->

### `RecordingCommand`

Dispatch a named metadata or recording operation with a JSON payload. Supported operations depend on the service provider.

<!-- shared: recordingcommand -->
```text
string operation
string request_json
---
bool success
string response_json
string message
```
<!-- /shared -->

### `RequestMode`

Request a mode in the legacy experiment. The response indicates service acceptance.

<!-- shared: requestmode -->
```text
std_msgs/Header header
string request_id
string requester
uint8 mode
float64 target_rad
float64 ramp_rate_rad_s
---
bool accepted
string request_id
string reason
```
<!-- /shared -->

### `SelectExoDevice`

Choose a confirmed IPv4 using the current source/session and expected revision.

<!-- shared: selectexodevice -->
```text
string request_id
string source
string expected_session_id
uint64 expected_revision
string ipv4
---
bool success
string message
string session_id
uint64 revision
string ipv4
```
<!-- /shared -->

### `StartRecording`

Request a recording with selected groups and configuration. Fresh recorder status confirms writer startup.

<!-- shared: startrecording -->
```text
string[] groups
string configuration_json
---
bool success
string session_id
string message
```
<!-- /shared -->

### `StopRecording`

Request finalization for a specific recording session.

<!-- shared: stoprecording -->
```text
string session_id
---
bool success
string message
```
<!-- /shared -->
