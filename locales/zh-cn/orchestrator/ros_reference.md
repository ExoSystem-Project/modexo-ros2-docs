# ROS 2 图与软件包 { #ros-2-graph-packages }

本页描述指定源码修订对应的 Jazzy 图。话题中的 `<ns>` 用采集命名空间替换：
物理硬件使用 `eduexo`，交付包的 UDP mock 使用 `eduexo_mock`，回放使用
`eduexo_replay`。其余路径为绝对路径，但启动文件允许显式覆盖的项除外。

**软件包**是构建和分发单位。**节点**是 ROS 图中的参与者。**话题**传送消息流，
**服务**接收请求并返回响应。**服务质量（QoS）**规定端点如何交付和保留消息，
发布者和订阅者的策略必须兼容。

## 工作区软件包与节点 { #workspace-packages-and-nodes }

| 软件包 | 源码版本 | 节点、可执行程序或职责 |
| --- | --- | --- |
| `eduexo_bringup` | `0.1.0` | 通过启动文件和 YAML 选择、配置 ROS 图。 |
| `eduexo_hardware_bridge` | `0.1.0` | `hardware_bridge`、`udp_mock` 进程和独立台架程序 `isolated_motor_bridge`。 |
| `eduexo_interfaces` | `0.1.0` | 生成 13 种消息类型和七种服务类型。 |
| `eduexo_monitoring` | `0.1.0` | 用于采集及回放的 `telemetry_monitor`，以及处理合成 JointState 的 `fake_monitor`。 |
| `eduexo_orchestrator` | `0.1.0` | `state_orchestrator`、`session_recorder`、`session_exporter`、`dashboard_gateway`、旧版 `mode_orchestrator` 与模拟 `runtime_supervisor`。也提供管理、网络接入和离线工具。 |
| `eduexo_sim` | `0.1.0` | `testdata_replay`、`fake_exo_state_publisher`、`semantic_state_scenario` 与模拟支持。 |
| `eduexo_unity_bridge` | `0.1.0` | `unity_bridge`，可靠的遥测转发节点。 |
| `ros_tcp_endpoint` | `0.7.0` | 随包交付的第三方 `default_server_endpoint`，主节点为 `UnityEndpoint`。为已连接的 Game 建立 ROS 端点。 |

`session_observation` 将观察、录制和导出节点放在 `/eduexo` 中，即使
输入是 mock 或回放。硬件启动时还会短时运行被动检查器。监控和桥接节点使用
采集命名空间。rosbridge 是 Jazzy 依赖，仅在硬件与 mock 配置下启动。

## 话题 { #topics }

以下自定义类型属于 `eduexo_interfaces/msg`，标准类型使用完整名称。
**传感器数据 QoS** 表示 KEEP_LAST 深度 5、BEST_EFFORT、VOLATILE。
仅标注深度时，默认发布策略为可靠、易失的 KEEP_LAST。订阅队列深度另行标注。
**TRANSIENT_LOCAL** 可以向后来接入的兼容订阅者交付最近保留的值。
[ROS 2 QoS 策略](https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html)

### 采集与状态 { #acquisition-and-state }

| 话题 | 类型 | 发布方 → 主要订阅方 | 配置和 QoS |
| --- | --- | --- | --- |
| `/<ns>/telemetry` | `ExoTelemetry` | 桥接或回放 → 监控、观察、录制、转发及已配置网关。 | 硬件、mock、回放。传感器数据 QoS。 |
| `/<ns>/joint_states` | `sensor_msgs/msg/JointState` | 桥接或回放 → 录制器。合成数据装置 → 合成数据监控。 | 采集、回放和独立合成演示。传感器数据 QoS。 |
| `/<ns>/imu` | `sensor_msgs/msg/Imu` | 桥接或回放 → 录制器，以及硬件配置下的检查器。仅发布完整有效的 IMU 样本。 | 采集与回放。传感器数据 QoS。 |
| `/<ns>/legacy_json` | `std_msgs/msg/String` | 桥接或回放 → 兼容层或 CLI bag 订阅者。 | 采集与回放。传感器数据 QoS，默认上限 30 Hz。 |
| `/<ns>/diagnostics` | `diagnostic_msgs/msg/DiagnosticArray` | 桥接/回放和监控 → 观察节点、录制器、硬件检查器。 | 可靠发布深度 10。录制器订阅深度 100。 |
| `/eduexo/unity/telemetry` | `ExoTelemetry` | Unity 转发 → ROS-TCP 客户端和被动检查器。 | 硬件、mock、回放。可靠，深度 1。 |
| `/eduexo/system_state` | `SystemState` | 观察节点 → 客户端与录制器。 | 硬件、mock、回放。可靠，深度 10，录制器深度 100。 |
| `/eduexo/device/state` | `ExoDeviceState` | 桥接 → 已启用的归一化协调器。 | 硬件和 mock 桥接。可靠，TRANSIENT_LOCAL，深度 1。 |

### 控制与 Game 上下文 { #control-and-game-context }

| 话题 | 类型 | 发布方 → 主要订阅方 | 配置和 QoS |
| --- | --- | --- | --- |
| `/eduexo/control/normalized_intent` | `NormalizedControlIntent` | 协调器 → 执行最终校验的桥接节点。 | 类型化控制。BEST_EFFORT，深度 1。 |
| `/eduexo/control/json_tx` | `JsonTransmissionStatus` | 桥接 → 协调器与检查器。 | JSON 桥接。可靠，深度 1。 |
| `/eduexo/control/view` | `std_msgs/msg/String` | 协调器 → 客户端控制视图。 | 类型化控制。可靠，深度 1，JSON `schemaVersion=1`。 |
| `/eduexo/calibration/state` | `ExoCalibration` | 协调器 → 桥接节点与兼容 Game。 | 类型化控制。可靠，TRANSIENT_LOCAL，深度 1。 |
| `/eduexo/game/sample` | `GameSample` | Game 经 ROS-TCP → 录制器。 | 已连接 Game 的观测。录制器深度 100。 |
| `/eduexo/game/events` | `GameEvent` | Game 经 ROS-TCP → 录制器。 | 已连接 Game 的观测。录制器深度 100。 |
| `/eduexo/game/scene` | `std_msgs/msg/String` | Game 场景 JSON → 录制器。 | 可选场景上下文。录制器深度 100。 |
| `/eduexo/game/dashboard_state` | `std_msgs/msg/String` | Game 运行 JSON → 协调器或非归一化网关。 | 兼容的 Game 和网关。网关订阅深度 10。 |
| `/eduexo/control/reference` | `ControlReference` | 旧版参考值来源 → 模式协调器。 | 旧版模式实验。订阅深度 1。 |
| `/eduexo/control/command` | `ControlCommand` | 旧版模式协调器 → 桥接。 | 旧版模式实验。深度 1。 |
| `/eduexo/control/receipt` | `CommandReceipt` | 桥接 → 旧版模式协调器。 | 旧版模式实验。深度 10。 |
| `/eduexo/control/state` | `ModeControlState` | 模式协调器 → 实验客户端。 | 旧版模式实验。深度 10。 |

### 录制和测试装置 { #recording-and-fixtures }

| 话题 | 类型 | 发布方 → 主要订阅方 | 配置和 QoS |
| --- | --- | --- | --- |
| `/eduexo/recording/heartbeat` | `std_msgs/msg/String` | 录制所属应用或网关 → 录制器。 | 观察录制器运行时。录制器订阅深度 10。 |
| `/eduexo/recording/status` | `RecordingStatus` | 录制器 → 客户端、桥接、被动检查器及自身。 | 硬件、mock、回放。发布深度 10，自身订阅深度 100。 |
| `/eduexo/recording/metrics` | `std_msgs/msg/String` | 录制器 → 网关。 | 录制器输出。可靠，深度 10。 |
| `/eduexo/recording/markers` | `std_msgs/msg/String` | 录制器 → 自身存储链路。 | 录制器输出。可靠，深度 100。 |
| `/eduexo_test/system_state` | `SystemState` | 语义测试装置 → 测试订阅者。 | 独立测试装置。可靠，深度 10。 |
| `/eduexo/bench/probe_result` | `std_msgs/msg/String` | 电机隔离诊断 → 台架订阅者。 | 独立台架。可靠，TRANSIENT_LOCAL，深度 10。 |

ROS-TCP 订阅者默认使用可靠且深度为 10 的订阅。Unity 转发节点负责衔接
best effort 采集数据流。客户端的应用队列与 DDS 的 QoS 相互独立。
会话期间可通过 `ros2 topic info <topic> --verbose` 查看实际端点及其 QoS。

## 服务 { #services }

以下类型属于 `eduexo_interfaces/srv`，使用 ROS 服务的默认 QoS。
发送请求前请核对服务提供方及功能范围。

| 服务 | 类型 | 提供方与用途 |
| --- | --- | --- |
| `/eduexo/calibration/manage` | `ManageExoCalibration` | 归一化协调器。管理共享的参考值限值元数据。 |
| `/eduexo/device/select` | `SelectExoDevice` | 桥接。经互锁和修订检查的对端选择。 |
| `/eduexo/game/dashboard_command` | `RecordingCommand` | 兼容 Game，经 ROS-TCP 执行限定的游戏内操作。 |
| `/eduexo/recording/start` | `StartRecording` | 录制器。按明确的存储选项请求新会话。 |
| `/eduexo/recording/stop` | `StopRecording` | 录制器。结束对应会话。 |
| `/eduexo/recording/control` | `RecordingCommand` | 录制器。暂停、恢复、检查或添加标记。 |
| `/eduexo/recording/export` | `ExportRecording` | 导出器。将已完成的 bag 导出为 CSV 或 TXT。 |
| `/eduexo/recording/library` | `RecordingCommand` | 导出器。列出会话、查询详细信息和管理导出或录制库作业。 |
| `/eduexo/control/request_mode` | `RequestMode` | 独立旧版模式实验中的模式协调器。 |
| `/eduexo/bench/probe_mode` | `RequestMode` | 电机隔离台架诊断。 |

## 时序与单位 { #timing-and-units }

| 设置 | 含义 |
| --- | --- |
| 桥接接收轮询 | 默认 100 Hz，每次最多 32 个包。实际发布取决于通过检查的包。 |
| 监控与观察 | 诊断的标称周期为 1 s。监控看门狗每 50 ms 检查一次，被动系统状态为 10 Hz。 |
| 转发 | 默认最高 50 Hz，时效阈值为 0.5 s。 |
| 类型化控制 | 意图和发送的标称频率为 50 Hz，意图有效期 100 ms。标定与控制视图为 10 Hz，设备状态为 5 Hz。操作员授权期限为 2 s。 |
| 录制 | 状态 10 Hz，所属客户端心跳标称 2 Hz，超时 2 s。 |
| 时钟 | ROS 时间戳记录主机观察时间。设备运行时间、类型化命令使用的 UTC 毫秒以及内部单调计时器具有不同用途。硬件的 `tau_ms` 表示有效接收之间的间隔。确认往返时延（RTT）通过匹配的 `LastID` 计算。 |
| 角度 | ROS 中的肘部角度和参考值以弧度表示。类型化协议的编码器和参考值使用度。旧版协议先按配置将计数换算为度，再换算为弧度。 |
| 力与 IMU | `raw_force` 保留设备计数值。旧版换算常数来自配置。ROS IMU 使用 m/s² 和 rad/s。 |

定时器频率是软件设置。主机回调时序、消息传输与设备确认需要分别观测。
请参阅[操作指南](operation.md)记录实际频率和时效性。

[参数与启动文件](ros_configuration.md) · [消息与服务](ros_interfaces.md)
