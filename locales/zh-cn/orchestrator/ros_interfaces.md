# 消息与服务目录 { #message-service-catalog }

接口包根据工作区中的定义生成 ROS 类型。消息通过话题传递字段，服务定义中用
`---` 分隔请求和响应。本目录列出字段与常量。可以在交付包的 shell 内通过
`ros2 interface show eduexo_interfaces/msg/ExoTelemetry` 或
`ros2 interface show eduexo_interfaces/srv/StartRecording` 查看实际安装的
定义及注释。端点对应关系见 [ROS 图](ros_reference.md)。

在 `ExoTelemetry` 中，主机时间戳、序号与设备运行时间是不同信息。旧版
`available` 数组依次对应 SHFE、EFE、REFSHFE、REFEFE、TORQUE、EMG1、EMG2、
U、TAU、MODE 和 TIME。`false` 表示该数值不可用。编码器和力原始值、执行器、
IMU 都有各自独立的可用标志。零也可能是有效读数。无论原始单位为何，`efe_rad`
表示转换后的弧度值。

`SystemState` 的语义模式常量与固件报告的 `device_control_mode`
属于不同取值域。设备报告给出协议状态，实际物理运动需要独立验证。

## 消息 { #messages }

### `CommandReceipt`

旧版桥接回执，包含命令标识与接受原因。物理执行需要单独测量。

<!-- include: commandreceipt -->

### `ControlCommand`

针对指定来源和会话的短时旧版控制命令。

<!-- include: controlcommand -->

### `ControlReference`

旧版控制参考值，包含请求方身份、角度和参考值的有效期。

<!-- include: controlreference -->

### `ExoCalibration`

带修订标识的共享标定上下文，以及以弧度表示的命令参考值限值。

<!-- include: exocalibration -->

### `ExoDeviceState`

实际对端、采集会话、切换状态和录制器就绪状态。

<!-- include: exodevicestate -->

### `ExoTelemetry`

类型化采集数据，含主机接收标识、可用时的设备运行时间、弧度值、原始值和可用性标志。

<!-- include: exotelemetry -->

### `GameEvent`

离散 Game 事件，包含运行标识和可选的上下文元数据。

<!-- include: gameevent -->

### `GameSample`

周期性 Game 观测，包含运行标识、序号、游戏时间和可选 EXO 上下文。

<!-- include: gamesample -->

### `JsonTransmissionStatus`

桥接发送阶段、负载、被阻止的控制代次以及接收确认与往返时延观测。

<!-- include: jsontransmissionstatus -->

### `ModeControlState`

旧版模式控制器状态、参考值和切换原因。

<!-- include: modecontrolstate -->

### `NormalizedControlIntent`

有时效的归一化控制意图，包含授权、来源/会话、标定上下文、参考值和 Gain。

<!-- include: normalizedcontrolintent -->

### `RecordingStatus`

写入状态，包含录制器/会话标识、序号和存储状态。

<!-- include: recordingstatus -->

### `SystemState`

对数据源连接、会话及请求或报告模式的被动观察。

<!-- include: systemstate -->

## 服务 { #services }

### `ExportRecording`

请求将已关闭会话导出为 CSV 或 TXT，并返回相对输出路径。

<!-- include: exportrecording -->

### `ManageExoCalibration`

请求对共享标定元数据执行限定操作，并返回状态或响应。

<!-- include: manageexocalibration -->

### `RecordingCommand`

通过 JSON 负载发起指定的元数据或录制操作。支持的操作取决于服务提供方。

<!-- include: recordingcommand -->

### `RequestMode`

在旧版实验中请求模式。调用结果指示该服务是否接受请求。

<!-- include: requestmode -->

### `SelectExoDevice`

基于当前来源、会话和预期修订选择一个已确认的 IPv4 地址。

<!-- include: selectexodevice -->

### `StartRecording`

按所选数据组和配置请求录制。录制器的最新状态确认写入器已启动。

<!-- include: startrecording -->

### `StopRecording`

请求结束指定录制会话。

<!-- include: stoprecording -->
