# Parameters & launch files

A ROS **parameter** configures a node. A **launch argument** configures a
launch file, which can use that value to set one or more node parameters.
Defaults on this page come from the source declarations. The handover
[profile and Compose settings](requirements.md#configuration-and-persistent-data)
take precedence where the launcher passes values explicitly.

Use `ros2 param list <node>` and `ros2 param get <node> <parameter>` inside
`manage.sh shell` to inspect the effective settings. To inspect supported
launch arguments, use `ros2 launch eduexo_bringup <launch-file> --show-args`.
Most Orchestrator parameters configure resources at startup. `use_sim_time`
is a standard ROS parameter, set false where required by these launches.
`NaN` marks an unset legacy bound that must be configured for a legacy
experiment. The typed JSON control loop uses its own 20 ms timer.

## Node parameters

### `hardware_bridge`

Owns UDP peer and bind settings, acquisition rates and units. The final rows configure the separate legacy mode path.

<!-- shared: hardware_bridge -->
| Parameter | Declared default |
| --- | --- |
| `remote_ip` | `""` |
| `remote_port` | `2390` |
| `bind_ip` | `'0.0.0.0'` |
| `local_port` | `2020` |
| `send_mask` | `63` |
| `source` | `'hardware'` |
| `poll_rate_hz` | `100.0` |
| `max_packets_per_poll` | `32` |
| `legacy_rate_hz` | `30.0` |
| `timeout_s` | `0.5` |
| `report_period_s` | `1.0` |
| `reconnect_period_s` | `1.0` |
| `query_network_on_retry` | `false` |
| `joint_name` | `'elbow_joint'` |
| `encoder_input_unit` | `'counts'` |
| `encoder_at_15_deg` | `60.0` |
| `encoder_at_90_deg` | `370.0` |
| `force_map_n_per_count` | `0.1356` |
| `lever_arm_m` | `0.21` |
| `control_wire_protocol` | `'legacy'` |
| `json_firmware_compatible` | `false` |
| `command_sequence_root` | `""` |
| `recording_root` | `""` |
| `control_enabled` | `false` |
| `local_stop_verified` | `false` |
| `mode_feedback_verified` | `false` |
| `control_minimum_rad` | `NaN` |
| `control_maximum_rad` | `NaN` |
| `control_velocity_rad_s` | `NaN` |
| `control_torque_nm` | `NaN` |
| `command_ttl_s` | `0.1` |
| `telemetry_timeout_s` | `0.5` |
| `reference_timeout_s` | `0.5` |
| `control_period_s` | `0.01` |
| `transition_timeout_s` | `2.0` |
<!-- /shared -->

### `isolated_motor_bridge`

Inherits the hardware bridge parameters. Adds two markers for the separate isolated diagnostic.

<!-- shared: isolated_motor_bridge -->
| Parameter | Declared default |
| --- | --- |
| `motor_isolated_probe` | `true` |
| `motor_isolated_probe_version` | `2` |
<!-- /shared -->

### `fake_monitor`

Observes the synthetic joint stream in the standalone demonstration.

<!-- shared: fake_monitor -->
| Parameter | Declared default |
| --- | --- |
| `timeout_s` | `0.5` |
| `report_period_s` | `1.0` |
| `watchdog_period_s` | `0.05` |
| `joint_name` | `'elbow_joint'` |
<!-- /shared -->

### `telemetry_monitor`

Observes typed acquisition or replay data. Each profile overrides the expected source as needed.

<!-- shared: telemetry_monitor -->
| Parameter | Declared default |
| --- | --- |
| `timeout_s` | `0.5` |
| `report_period_s` | `1.0` |
| `watchdog_period_s` | `0.05` |
| `expected_source` | `'replay'` |
<!-- /shared -->

### `mode_orchestrator`

Configures the experimental legacy controller and its required source, limits and timing.

<!-- shared: mode_orchestrator -->
| Parameter | Declared default |
| --- | --- |
| `control_enabled` | `false` |
| `local_stop_verified` | `false` |
| `mode_feedback_verified` | `false` |
| `control_minimum_rad` | `NaN` |
| `control_maximum_rad` | `NaN` |
| `control_velocity_rad_s` | `NaN` |
| `control_torque_nm` | `NaN` |
| `command_ttl_s` | `0.1` |
| `telemetry_timeout_s` | `0.5` |
| `reference_timeout_s` | `0.5` |
| `control_period_s` | `0.01` |
| `transition_timeout_s` | `2.0` |
| `expected_source` | `'udp_mock'` |
| `input_namespace` | `'eduexo_mock'` |
<!-- /shared -->

### `session_exporter`

Reads the selected source's sessions. The host path is included in export metadata when supplied.

<!-- shared: session_exporter -->
| Parameter | Declared default |
| --- | --- |
| `recording_root` | `'/recordings'` |
| `expected_source` | `'hardware'` |
| `host_recording_root` | `""` |
<!-- /shared -->

### `session_recorder`

Selects the input namespace, source and recording location and sets writer queue size and split interval.

<!-- shared: session_recorder -->
| Parameter | Declared default |
| --- | --- |
| `input_namespace` | `'eduexo'` |
| `expected_source` | `'hardware'` |
| `recording_root` | `'/recordings'` |
| `queue_capacity` | `1024` |
| `split_seconds` | `60.0` |
<!-- /shared -->

### `state_orchestrator`

Selects the acquisition source for the passive state summary and its startup rate and timeout.

<!-- shared: state_orchestrator -->
| Parameter | Declared default |
| --- | --- |
| `input_namespace` | `'eduexo'` |
| `expected_source` | `'hardware'` |
| `state_rate_hz` | `10.0` |
| `timeout_s` | `0.5` |
<!-- /shared -->

### `fake_exo_state_publisher`

Generates a synthetic sine wave for the standalone JointState demonstration.

<!-- shared: fake_exo_state_publisher -->
| Parameter | Declared default |
| --- | --- |
| `publish_rate_hz` | `50.0` |
| `center_rad` | `1.1344640137963142` |
| `amplitude_rad` | `0.4363323129985824` |
| `period_s` | `6.0` |
| `joint_name` | `'elbow_joint'` |
<!-- /shared -->

### `semantic_state_scenario`

Publishes fixture state on an isolated topic.

<!-- shared: semantic_state_scenario -->
| Parameter | Declared default |
| --- | --- |
| `output_topic` | `'/eduexo_test/system_state'` |
| `exercise_mode` | `0` |
| `connection_status` | `'OK'` |
| `cycle_period_s` | `0.0` |
<!-- /shared -->

### `testdata_replay`

Schedules playback from the input file, with polling, diagnostic and compatibility-output timing.

<!-- shared: testdata_replay -->
| Parameter | Declared default |
| --- | --- |
| `data_file` | `""` |
| `speed` | `1.0` |
| `poll_rate_hz` | `100.0` |
| `legacy_rate_hz` | `30.0` |
| `report_period_s` | `1.0` |
| `timeout_s` | `0.5` |
| `joint_name` | `'elbow_joint'` |
<!-- /shared -->

### `unity_bridge`

Selects the input/output topics, source and rate for the reliable telemetry relay.

<!-- shared: unity_bridge -->
| Parameter | Declared default |
| --- | --- |
| `input_topic` | `'/eduexo/telemetry'` |
| `output_topic` | `'/eduexo/unity/telemetry'` |
| `expected_source` | `'hardware'` |
| `publish_rate_hz` | `50.0` |
| `timeout_s` | `0.5` |
<!-- /shared -->

### `server`

Vendored TCP server defaults. The handover launch passes the loopback address and the profile's port.

<!-- shared: server -->
| Parameter | Declared default |
| --- | --- |
| `ROS_IP` | `'0.0.0.0'` |
| `ROS_TCP_PORT` | `10000` |
<!-- /shared -->

## Launch arguments

The table under each launch gives its source defaults before handover overrides. `REQUIRED` means that the launch expects a caller-supplied value.

### `hardware_telemetry.launch.py`

Bridge and monitor. Hardware YAML is applied before explicit launch overrides. Typed hardware selects degree input.

<!-- shared: hardware_telemetry_launch -->
| Argument | Launch default |
| --- | --- |
| `remote_ip` | `REQUIRED` |
| `namespace` | `eduexo` |
| `send_mask` | `63` |
| `control_wire_protocol` | `legacy` |
| `command_sequence_root` | `""` |
| `recording_root` | `/recordings` |
| `json_firmware_compatible` | `false` |
| `local_stop_verified` | `false` |
<!-- /shared -->

### `json_control_mock.launch.py`

Separate loopback JSON experiment with optional coordinator. Wire choices are `json_v1` and `eduexo_json_6g_v1`.

<!-- shared: json_control_mock_launch -->
| Argument | Launch default |
| --- | --- |
| `wire_profile` | `json_v1` |
| `calibration_path` | `REQUIRED` |
| `start_coordinator` | `true` |
| `network_helper_root` | `/opt/modexo/deployment/common` |
<!-- /shared -->

### `json_control_test.launch.py`

JSON mock with a Unity relay and TCP link. Wire choices match the mock launch.

<!-- shared: json_control_test_launch -->
| Argument | Launch default |
| --- | --- |
| `wire_profile` | `json_v1` |
| `calibration_path` | `REQUIRED` |
| `network_helper_root` | `/opt/modexo/deployment/common` |
<!-- /shared -->

### `mode_bench.launch.py`

Separate legacy mode mock with fixed loopback configuration and bounded fixture settings.

This launch declares no arguments.

### `record_telemetry.launch.py`

Standalone rosbag2 CLI recording of the chosen sensor namespace.

<!-- shared: record_telemetry_launch -->
| Argument | Launch default |
| --- | --- |
| `namespace` | `eduexo_replay` |
| `bag_directory` | `REQUIRED` |
<!-- /shared -->

### `recording_library.launch.py`

Recording exporter and loopback TCP endpoint without acquisition.

<!-- shared: recording_library_launch -->
| Argument | Launch default |
| --- | --- |
| `recording_root` | `/recordings` |
| `host_recording_root` | `""` |
| `tcp_port` | `10000` |
<!-- /shared -->

### `session_observation.launch.py`

Passive state observer, on-demand recorder and exporter.

<!-- shared: session_observation_launch -->
| Argument | Launch default |
| --- | --- |
| `input_namespace` | `eduexo` |
| `expected_source` | `hardware` |
| `recording_root` | `/recordings` |
| `host_recording_root` | `""` |
| `state_rate_hz` | `10.0` |
| `timeout_s` | `0.5` |
<!-- /shared -->

### `synthetic_demo.launch.py`

Synthetic JointState publisher and monitor.

<!-- shared: synthetic_demo_launch -->
| Argument | Launch default |
| --- | --- |
| `namespace` | `eduexo` |
| `publish_rate_hz` | `50.0` |
<!-- /shared -->

### `telemetry_monitor.launch.py`

Receive-only telemetry monitor. Source options are `replay`, `hardware` and `udp_mock`.

<!-- shared: telemetry_monitor_launch -->
| Argument | Launch default |
| --- | --- |
| `namespace` | `eduexo_replay` |
| `expected_source` | `replay` |
<!-- /shared -->

### `testdata_replay.launch.py`

File playback and telemetry monitor. A file path is required.

<!-- shared: testdata_replay_launch -->
| Argument | Launch default |
| --- | --- |
| `data_file` | `REQUIRED` |
| `namespace` | `eduexo_replay` |
| `speed` | `1.0` |
<!-- /shared -->

### `udp_mock.launch.py`

Local UDP fixture, bridge and monitor. The packaged handover supplies its own UDP port defaults.

<!-- shared: udp_mock_launch -->
| Argument | Launch default |
| --- | --- |
| `namespace` | `eduexo_mock` |
| `remote_port` | `23910` |
| `local_port` | `20210` |
| `pause_after_s` | `15` |
| `pause_duration_s` | `1` |
<!-- /shared -->

### `unity_debug.launch.py`

Validated telemetry relay and TCP endpoint.

<!-- shared: unity_debug_launch -->
| Argument | Launch default |
| --- | --- |
| `input_topic` | `/eduexo/telemetry` |
| `expected_source` | `hardware` |
| `output_topic` | `/eduexo/unity/telemetry` |
| `tcp_ip` | `127.0.0.1` |
| `tcp_port` | `10000` |
| `publish_rate_hz` | `50.0` |
| `timeout_s` | `0.5` |
<!-- /shared -->

### `endpoint.py`

Vendored generic TCP endpoint with fixed `ROS_IP=0.0.0.0` and `ROS_TCP_PORT=10000`; the handover uses its loopback wrappers.

This launch declares no arguments.

## Declared package dependencies

These declarations come from the pinned package manifests. The image's actual APT inventory is recorded by `manage.sh versions`.

<!-- shared: package_dependencies -->
| Package | Build type | Dependencies |
| --- | --- | --- |
| `eduexo_bringup` | `ament_python` | **Build tool** `ament_python`<br>**Runtime** `ament_index_python`, `launch`, `launch_ros`, `eduexo_sim`, `eduexo_hardware_bridge`, `eduexo_interfaces`, `rosbag2`, `eduexo_monitoring`, `eduexo_unity_bridge`, `eduexo_orchestrator`, `ros_tcp_endpoint`<br>**Test** `python3-pytest`, `rclpy` |
| `eduexo_hardware_bridge` | `ament_python` | **Build tool** `ament_python`<br>**Runtime** `rclpy`, `rcl_interfaces`, `eduexo_interfaces`, `std_msgs`, `sensor_msgs`, `diagnostic_msgs`<br>**Test** `python3-pytest` |
| `eduexo_interfaces` | `ament_cmake` | **Build tool** `ament_cmake`, `rosidl_default_generators`<br>**Runtime** `rosidl_default_runtime`<br>**Shared** `std_msgs`, `builtin_interfaces`<br>**Interface group** `rosidl_interface_packages` |
| `eduexo_monitoring` | `ament_python` | **Build tool** `ament_python`<br>**Runtime** `rclpy`, `rcl_interfaces`, `sensor_msgs`, `diagnostic_msgs`, `eduexo_hardware_bridge`, `eduexo_interfaces`<br>**Test** `python3-pytest`, `eduexo_sim` |
| `eduexo_orchestrator` | `ament_python` | **Build tool** `ament_python`<br>**Runtime** `rclpy`, `rcl_interfaces`, `eduexo_interfaces`, `eduexo_hardware_bridge`, `sensor_msgs`, `diagnostic_msgs`, `std_msgs`, `rosbag2_py`, `rosidl_runtime_py`, `rosbag2_storage_sqlite3`<br>**Test** `python3-pytest` |
| `eduexo_sim` | `ament_python` | **Build tool** `ament_python`<br>**Runtime** `rclpy`, `eduexo_orchestrator`, `rcl_interfaces`, `sensor_msgs`, `eduexo_hardware_bridge`, `eduexo_interfaces`<br>**Test** `python3-pytest` |
| `eduexo_unity_bridge` | `ament_python` | **Build tool** `ament_python`<br>**Runtime** `rclpy`, `eduexo_interfaces`, `rcl_interfaces`, `eduexo_hardware_bridge`<br>**Test** `python3-pytest` |
| `ros_tcp_endpoint` | `ament_python` | **Build tool** `ament_python`<br>**Runtime** `rclpy`<br>**Test** `ament_copyright`, `ament_flake8`, `ament_pep257`, `python3-pytest` |
<!-- /shared -->
