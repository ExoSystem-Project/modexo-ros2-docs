# 参数与启动文件 { #parameters-launch-files }

ROS **参数**用于配置节点。**启动参数**用于配置启动文件，启动文件可据此
设置一个或多个节点参数。本页给出源码声明的默认值。启动时如果传入显式值，
以[运行配置和 Compose 设置](requirements.md#configuration-and-persistent-data)为准。

在 `manage.sh shell` 内使用 `ros2 param list <node>` 和
`ros2 param get <node> <parameter>` 查看实际设置。使用
`ros2 launch eduexo_bringup <launch-file> --show-args` 查看可用启动参数。
大部分 Orchestrator 参数用于启动时配置资源。`use_sim_time` 是 ROS 标准参数，
在相应启动文件中设为 `false`。`NaN` 表示尚未设定的旧版限值。类型化 JSON
控制循环使用独立的 20 ms 定时器。

## 节点参数 { #node-parameters }

### `hardware_bridge`

设置 UDP 对端与绑定地址、采集速率和单位。最后几项用于独立的旧版模式路径。

| 参数 | 声明的默认值 |
| --- | --- |
<!-- include: hardware_bridge -->

### `isolated_motor_bridge`

继承硬件桥接参数，并添加两个标记，用于独立隔离诊断。

| 参数 | 声明的默认值 |
| --- | --- |
<!-- include: isolated_motor_bridge -->

### `fake_monitor`

观察独立演示中的合成关节数据流。

| 参数 | 声明的默认值 |
| --- | --- |
<!-- include: fake_monitor -->

### `telemetry_monitor`

观察类型化采集或回放数据。各配置可覆盖预期来源。

| 参数 | 声明的默认值 |
| --- | --- |
<!-- include: telemetry_monitor -->

### `mode_orchestrator`

配置实验性旧版控制器的来源、限值和时序。

| 参数 | 声明的默认值 |
| --- | --- |
<!-- include: mode_orchestrator -->

### `session_exporter`

读取指定来源的会话。若提供主机路径，则将其写入导出元数据。

| 参数 | 声明的默认值 |
| --- | --- |
<!-- include: session_exporter -->

### `session_recorder`

设置输入命名空间、来源、录制路径、写入队列和分段间隔。

| 参数 | 声明的默认值 |
| --- | --- |
<!-- include: session_recorder -->

### `state_orchestrator`

设置被动状态摘要的数据来源、启动频率和超时。

| 参数 | 声明的默认值 |
| --- | --- |
<!-- include: state_orchestrator -->

### `fake_exo_state_publisher`

为独立的 JointState 演示生成合成正弦波。

| 参数 | 声明的默认值 |
| --- | --- |
<!-- include: fake_exo_state_publisher -->

### `semantic_state_scenario`

在隔离话题上发布测试状态。

| 参数 | 声明的默认值 |
| --- | --- |
<!-- include: semantic_state_scenario -->

### `testdata_replay`

从输入文件调度回放，设置轮询、诊断和兼容输出的时序。

| 参数 | 声明的默认值 |
| --- | --- |
<!-- include: testdata_replay -->

### `unity_bridge`

设置可靠遥测转发的输入/输出话题、数据来源和发布频率。

| 参数 | 声明的默认值 |
| --- | --- |
<!-- include: unity_bridge -->

### `server`

随包分发的 TCP 服务器默认值。交付包的启动文件明确传入回环地址和配置端口。

| 参数 | 声明的默认值 |
| --- | --- |
<!-- include: server -->

## 启动参数 { #launch-arguments }

下表给出交付包覆盖之前的启动默认值。`REQUIRED` 表示调用方必须提供该值。

### `hardware_telemetry.launch.py`

启动桥接与监控。先应用硬件 YAML，再应用显式参数。类型化硬件使用度作为输入单位。

| 启动参数 | 启动默认值 |
| --- | --- |
<!-- include: hardware_telemetry_launch -->

### `json_control_mock.launch.py`

独立的回环 JSON 实验，可选择启动协调器。可用协议为 `json_v1` 和 `eduexo_json_6g_v1`。

| 启动参数 | 启动默认值 |
| --- | --- |
<!-- include: json_control_mock_launch -->

### `json_control_test.launch.py`

JSON 模拟、Unity 转发与 TCP 连接。协议选项与 JSON mock 相同。

| 启动参数 | 启动默认值 |
| --- | --- |
<!-- include: json_control_test_launch -->

### `mode_bench.launch.py`

独立的旧版模式 mock，采用固定回环配置和有限的测试设置。

该启动文件未声明参数。

### `record_telemetry.launch.py`

使用 rosbag2 命令行单独录制指定传感器命名空间。

| 启动参数 | 启动默认值 |
| --- | --- |
<!-- include: record_telemetry_launch -->

### `recording_library.launch.py`

仅启动录制导出器和回环 TCP 端点，不启动采集。

| 启动参数 | 启动默认值 |
| --- | --- |
<!-- include: recording_library_launch -->

### `session_observation.launch.py`

启动被动状态观察节点、按需录制器和导出器。

| 启动参数 | 启动默认值 |
| --- | --- |
<!-- include: session_observation_launch -->

### `synthetic_demo.launch.py`

启动合成 JointState 发布者与监控节点。

| 启动参数 | 启动默认值 |
| --- | --- |
<!-- include: synthetic_demo_launch -->

### `telemetry_monitor.launch.py`

只读遥测监控节点。可选来源 `replay`、`hardware`、`udp_mock`。

| 启动参数 | 启动默认值 |
| --- | --- |
<!-- include: telemetry_monitor_launch -->

### `testdata_replay.launch.py`

启动文件回放与遥测监控。必须提供数据文件路径。

| 启动参数 | 启动默认值 |
| --- | --- |
<!-- include: testdata_replay_launch -->

### `udp_mock.launch.py`

本地 UDP 测试装置、桥接与监控；交付包提供自己的 UDP 端口默认值。

| 启动参数 | 启动默认值 |
| --- | --- |
<!-- include: udp_mock_launch -->

### `unity_debug.launch.py`

启动经过验证的遥测转发节点与 TCP 端点。

| 启动参数 | 启动默认值 |
| --- | --- |
<!-- include: unity_debug_launch -->

### `endpoint.py`

随包分发的通用 TCP 端点，固定为 `ROS_IP=0.0.0.0` 和 `ROS_TCP_PORT=10000`。交付包通过自己的启动文件使用回环地址。

该启动文件未声明参数。

## 已声明的软件包依赖 { #declared-package-dependencies }

这些声明来自固定修订的软件包清单。运行 `manage.sh versions` 查看镜像实际安装的 APT 软件包。

| 软件包 | 构建类型 | 依赖 |
| --- | --- | --- |
<!-- include: package_dependencies -->
