# 操作与故障排查 { #operation-troubleshooting }

以下示例从已解包并配置、且镜像已构建的 2026 年 12 月 4 日的源码交付包运行。
请先按[要求与容器](requirements.md)核对配置、容器和端点。

## 先运行 UDP mock { #start-with-the-udp-mock }

确认 `.env` 中的 `MODEXO_MODE=udp_mock`。默认设置为 ROS 域 44、TCP
`127.0.0.1:10011` 和回环 UDP 23911/20211。请使用两个独立终端。

**终端 1 — 启动并持续查看日志**

<!-- include: mock_start -->

当前解包目录没有容器时使用 `start`。已有容器在运行时，可直接查看日志。
替换已停止的容器或切换配置时，使用带录制检查的 `recreate`。

**终端 2 — 检查可用性并查看 ROS 图**

<!-- include: mock_status -->

`health` 在录制库服务可达时返回成功。`status` 列出 ROS 图，并在本配置下
报告网关状态。`shell` 加载 Jazzy 和对应的工作区 overlay。请在该 shell 中
执行以下只读 ROS 命令。

<!-- include: mock_inspect -->

默认配置应显示 Jazzy、域 44 和 localhost 发现范围。数据流畅通时，采集样本
和转发样本应显示 `source: udp_mock`，且样本持续更新。测试装置约 15 s 后暂停
约 1 s，再恢复发送。请在日志中观察中断与恢复。限时 `hz` 命令的退出码 124
表示观测窗口结束；对于 `echo --once`，则表示窗口内未收到消息。

此测试仅请求 `ENC` 和 `FOR`，可以在没有物理设备的情况下检验 UDP 解析和
ROS 图。有效的转发样本只能证明 ROS 一侧的转发正常。验证 Game 的输入还需使用
兼容的独立程序。

## 回放与录制库 { #replay-and-library }

结束正在进行的 REC，然后从原解包目录停止运行时。

<!-- include: profile_stop -->

在 `.env` 中将 `MODEXO_MODE` 设为 `replay` 或 `library`，本文采用
`MODEXO_ROS_DOMAIN_ID=42` 和 `MODEXO_TCP_PORT=10000`。使用以下管理命令
启动所选配置。

<!-- include: profile_restart -->

在回放时检查 `/eduexo_replay/telemetry`。交付包数据仅播放一次，文件结束后
停止发布，最后一个样本随后过期。Unity 转发输出仍使用默认话题名。

在录制库配置下，先运行 `bash scripts/manage.sh health`，然后进入
`bash scripts/manage.sh shell` 查询会话列表。

<!-- include: library_list -->

成功响应包含 `sessions` 列表和主机上的录制根目录，列表可能为空。检查或导出
历史录制时，应使用已完成会话的 ID。仅录制库配置只启动导出器和 ROS-TCP，
因此停止时不会触发录制器互锁。

## 硬件 Idle 采集 { #hardware-idle-acquisition }

通过软件检查并确认固件配置、设备 IPv4 和独立本地停止装置后，再使用物理设备。
先结束 REC 并通过原启动程序停止上一配置。若使用另一台 PC，确认源码版本一致，
且使用匹配镜像。已经构建好的镜像或播放器需要单独传输并校验完整性。

设置 `MODEXO_MODE=hardware`、`MODEXO_ROS_DOMAIN_ID=42`、
`MODEXO_TCP_PORT=10000` 和已确认的 `MODEXO_REMOTE_IP`。只有在固件兼容
且独立本地停止机制已经验证时，才使用 `MODEXO_WIRE_PROFILE=eduexo_json_6g_v1`。
两个前提标志用于记录这些验证。旧版设备应采用匹配的 `legacy` 配置和经确认的
编码器换算方式。两种硬件协议都请求六组遥测数据。

**终端 1 — 启动硬件配置并保持日志可见**

<!-- include: hardware_start -->

查找 `Type=0 (Idle)`、`Send=63` 和六个请求数据组。类型化协议使用 Type 0
请求 Idle，`Send=63` 表示采集策略。启动日志可以在采集持续运行时单独报告
硬件是否就绪。

**终端 2 — 运行被动完整采集检查**

<!-- include: hardware_check -->

检查器观察六秒，订阅原始 ROS 遥测、Unity 转发、独立 IMU、桥接诊断和
`SystemState`。对于类型化硬件，还检查发送状态。检查过程只使用 ROS 订阅。

比较报告中的 **ROS** 和 **UNITY** 部分。UNITY 指向为 Game 提供数据的
ROS 转发链路。对每一组记录是否收到、值是否可用、样本数量和观测频率，并保留
数据时效、来源和会话信息。

| `Send=63` 请求的数据组 | 掩码位 | 检查内容 |
| --- | ---: | --- |
| `ENC` | 1 | 收到有效的肘关节编码器样本。 |
| `FOR` | 2 | 收到有效的力通道样本。 |
| `EMG1` | 4 | 收到第 1 路 EMG，且数值可用。 |
| `EMG2` | 8 | 收到第 2 路 EMG，且数值可用。 |
| `IMU` | 16 | 收到该组且值可用，同时有近期独立 `/eduexo/imu` 样本。 |
| `ACT` | 32 | 收到该组。Idle 下数值可以不可用。 |

预期看到 **6/6 组**、`missing=none`、有效且最新的采集及转发样本、
近期 `SystemState` 为 `OK` 并请求 Idle，最后显示 `PASS`。关键数据样本
的时效上限为 0.5 s。类型化硬件的 Idle 基线还要求最近的设备模式为 0，且有
匹配的 Type 0 发送状态。EMG 或 IMU 为空或缺失时，无法通过严格检查。
检查失败时请保留掩码，并定位实际失败的环节。

开始完整采集时 REC 保持关闭。主动录制前，请检查存储字段、IMU 和原始数据包选项，
并保留明确选定的自定义项。录制结束后等待收尾，再用 `bash scripts/manage.sh stop`
停止。在跟踪日志时按 Ctrl+C 只关闭日志视图，容器会继续运行。

## 故障排查 { #troubleshooting }

| 现象 | 下一步检查 |
| --- | --- |
| Docker 不可用或权限不足 | 用 `docker info` 检查守护进程，确认 Compose v2 和 Buildx，并记录实际错误和主机版本。 |
| 端口占用或项目归其他解包目录所有 | 找到当前所有者，结束 REC 后用它的启动程序停止。主机网络模式使用主机实际端口。 |
| 缺少节点或话题 | 在 `manage.sh shell` 中检查 `ROS_DISTRO`、`ROS_DOMAIN_ID`、发现范围、命名空间和 overlay，并与[配置表](requirements.md#runtime-profiles)对照。 |
| 有话题但 `echo` 无数据 | 用 `ros2 topic info <topic> --verbose` 检查发布者、订阅者与 QoS。采集话题使用 best effort，并检查样本时效、有效性和来源。 |
| 遥测有效但转发缺失 | 检查 `unity_bridge`、输入命名空间、预期来源和时效性。先检查转发话题，再排查客户端。 |
| 健康检查通过但完整采集失败 | 查看两个终端的诊断和数据组。核实硬件配置、固件、单位、IPv4 和两个数据流是否都有近期值。 |
| 无法停止或重建 | 找到录制所属客户端，等待收尾并收到最新 `IDLE` 或 `COMPLETED`。状态缺失或过期也会阻止切换。 |

## 验证记录 { #verification-record }

每次运行应记录日期、操作员、主机与架构、Docker 和 Compose 版本、镜像 ID、
源码修订、运行配置、实测频率和输出。基本冒烟测试、ROS mock、回放、硬件采集
和客户端测试应分别记录。公开证据应省略实际设备地址、凭据和录制数据。

| 阶段 | 本版证据 |
| --- | --- |
| 源码与交付包 | 12 月 4 日的打包记录列出归档完整性、清单和 Compose 配置的检查结果。相关源码审查执行了离线测试。这些均为历史结果。 |
| 原生 Jazzy、mock 与回放 | 本版未获得该交付包的新运行记录。操作员可在目标 Linux 主机用 `bash scripts/manage.sh test` 启动隔离测试，并附上输出及实际 mock 和回放观察。 |
| 物理采集 | 本版尚未验证。操作员应在匹配的安装环境中运行并记录双终端 Idle 检查。 |
| Game 或远程 Dashboard | 本版尚未验证。ROS 转发与服务只覆盖 Orchestrator 一侧，实际客户端验收需要匹配的应用程序。 |

在本文所述版本中，被动观察节点的 Idle 请求与类型化控制视图属于独立状态。
网关部分观测的时效性及来源检查仍不完整。请按正在评估的环节采集实时证据。
