# 要求与容器 { #requirements-containers }

本页适用于 **2026 年 12 月 4 日的 Linux 源码交付包**，命令和默认值来自
交付包的独立 `compose.yaml` 和 `scripts/manage.sh`。其他 ModExo 软件包
可能使用不同端口并启动不同进程。

## Linux 主机 { #linux-host }

| 要求 | 检查方法 |
| --- | --- |
| Linux 与 CPU 架构 | 建议从 x86-64 上的 Ubuntu 22.04 或 24.04 开始。基础镜像提供 ARM64 变体，但该交付包尚无 ARM64 验收结果。其他发行版需现场验证。 |
| Docker Engine 和 Compose v2 | `docker info` 应能连接所选守护进程。`docker compose version` 应显示 Compose v2。当前尚未确定本交付包要求的最低 Engine 版本。 |
| Buildx 和 BuildKit | 确认 `docker buildx version` 成功。源码交付包在构建镜像时编译工作区。 |
| Bash、Python 3.10+、unzip 和 coreutils | 主机脚本使用 Bash 和 Python 标准库。源码包使用 ZIP 与 SHA-256 校验。 |
| 用户和存储 | 使用普通用户进行配置。主机数据目录必须由该用户的 UID/GID 所有，并支持写入、文件锁和原子重命名。为镜像层、构建缓存、会话 bag 和临时导出文件预留空间。 |
| 构建时的网络连接 | 首次构建会从 Docker Hub 下载基础镜像，并从 Ubuntu、ROS 的 APT 仓库以及 PyPI 获取依赖。 |

ROS 2、编译器和 Python 运行依赖均位于容器内。Orchestrator 服务无需图形界面。
本版本尚未测定 CPU、内存或磁盘的最低要求。
[安装 Docker Engine](https://docs.docker.com/engine/install/)

## 容器属性 { #container-attributes }

| 属性 | 交付包配置 |
| --- | --- |
| Compose 项目和服务 | `modexo_orchestrator_handover` / `orchestrator` |
| 基础镜像 | `docker.io/library/ros:jazzy-ros-base-noble` |
| OCI 索引摘要 | `sha256:c7f97b40c5f31c00622bad14535a1fda6cc4d650f3c4c1b21e898cb68e68f75c` |
| 发行版和平台 | Ubuntu 24.04 Noble 上的 ROS 2 Jazzy。OCI 索引包含 `linux/amd64` 和 `linux/arm64/v8`，根据主机架构选择。 |
| 应用镜像 | 本地标签为 `modexo-orchestrator:handover-<revision>-<manifest>`，两项标识各 12 个字符。启动时使用 `pull_policy: never`。镜像元数据记录完整修订 SHA 和清单 SHA-256。 |
| 构建与 overlay | 使用 `colcon build --merge-install`，构建应用时禁用测试目标。启动时加载 `/opt/ros/jazzy/setup.bash` 和预编译的 `/opt/eduexo_ws/install/setup.bash`。 |
| 入口点和用户 | `/opt/handover/scripts/container_entrypoint.sh` 选择运行配置后移交给 `runtime_session.sh`。容器使用配置的主机 UID/GID 运行。 |
| 网络 | 使用 `network_mode: host`，无需 Compose 端口映射。`ROS_AUTOMATIC_DISCOVERY_RANGE=LOCALHOST`。交付包未设置自定义 RMW 配置或 DDS 安全配置。 |
| 进程生命周期 | `init: true`、`SIGINT` 停止信号、30 s 宽限期、`restart: "no"`。管理脚本会在停止或替换采集容器之前检查录制状态。 |
| 健康检查 | 检查 `/eduexo/recording/library` 是否可达。间隔 15 s、超时 10 s、启动期 30 s、重试四次。传感器就绪状态见[完整采集检查](operation.md#hardware-idle-acquisition)。 |

### 镜像依赖 { #image-dependencies }

- **编译和辅助工具** — `build-essential`、`cmake`、`python3-colcon-common-extensions`、
  `python3-pytest`、`python3-venv`、`openssl`、`ca-certificates`。
- **ROS 启动与类型** — `ros-jazzy-launch-ros`、`ros-jazzy-rosidl-default-generators`、
  `ros-jazzy-rosidl-default-runtime`、`ros-jazzy-diagnostic-msgs`、`ros-jazzy-sensor-msgs`。
- **录制和 WebSocket** — `ros-jazzy-rosbag2`、`ros-jazzy-rosbag2-py`、
  `ros-jazzy-rosbag2-storage-sqlite3`、`ros-jazzy-rosbridge-server`。
- **Python 3.12 辅助环境** — `zeroconf==0.154.0`、`ifaddr==0.2.0`、
  `tornado==6.5.10` 和 `websocket-client==1.9.2`。最后一项用于隔离的
  传输测试。辅助环境可以访问系统的 ROS Python 软件包。

基础索引和直接 Python 依赖的版本固定。APT 版本和 Python 间接依赖在构建时
解析。构建后运行 `bash scripts/manage.sh versions`，记录镜像 ID、架构、
Docker 工具以及已安装的 APT、Python 和 ROS 软件包。

## 运行配置 { #runtime-profiles }

| 配置 | 采集与命名空间 | ROS 域 | 回环 ROS-TCP |
| --- | --- | --- | --- |
| `udp_mock` | 本地 UDP 测试装置，`/eduexo_mock`。使用 `Send=3` 请求编码器与力信号。 | 44 | `127.0.0.1:10011` |
| `replay` | 以 1× 速度回放随包提供的 `TestData.txt`，直至文件结束，`/eduexo_replay`。 | 42 | `127.0.0.1:10000` |
| `hardware` | 指定的物理设备，`/eduexo`。从 Idle 开始，依据 `full-acquisition-v1` 请求全部六组。 | 42 | `127.0.0.1:10000` |
| `library` | 导出器、录制库和 ROS-TCP，实时采集与录制器保持停用。 | 42 | `127.0.0.1:10000` |

这些是 `configure.py` 写入的默认值。修改现有 `.env` 中的配置时，也应检查
ROS 域和 TCP 端口。部分话题及服务使用跨配置的绝对名称，并行会话需要结合
ROS 域和命名空间进行隔离。

| 传输 | 地址或端口 | 适用配置 |
| --- | --- | --- |
| EXO UDP | 主机在 UDP `2020` 接收，设备在所配置 IPv4 的 UDP `2390` 接收请求。 | 硬件 |
| Mock UDP | 回环地址，主机接收端口 `20211`，测试装置接收端口 `23911`。 | UDP mock |
| ROS-TCP | 使用配置表中的回环端口。 | 全部四种 |
| rosbridge WebSocket | 默认为 `ws://127.0.0.1:9091`。 | 硬件、UDP mock |
| 操作员 HTTPS | 默认为 `https://127.0.0.1:9444`，可显式设置主机 LAN 地址。 | 硬件、UDP mock，功能范围依配置而定 |
| ROS 发现 | 所选 ROS 域内的 localhost。 | 全部四种 |

## 配置与持久数据 { #configuration-and-persistent-data }

管理脚本读取解包目录中的 `.env`，并清除自身进程继承的 `MODEXO_*` 变量。
Compose 将有效配置传入容器，启动参数和 YAML 再设置各节点的 ROS 参数。
构建或启动前，可运行 `bash scripts/manage.sh config` 检查解析后的配置。

| 主机变量 | 用途 |
| --- | --- |
| `MODEXO_MODE`、`MODEXO_ROS_DOMAIN_ID`、`MODEXO_TCP_PORT` | 运行配置、ROS 发现和客户端连接。 |
| `MODEXO_MOCK_REMOTE_PORT`、`MODEXO_MOCK_LOCAL_PORT` | UDP 测试装置和主机的接收端口。 |
| `MODEXO_REMOTE_IP`、`MODEXO_WIRE_PROFILE` | 物理设备对端以及 `legacy` 或 `eduexo_json_6g_v1` 协议。 |
| `MODEXO_FIRMWARE_COMPATIBLE`、`MODEXO_LOCAL_STOP_VERIFIED` | 类型化硬件的前提条件，确认前均为 `false`。 |
| `MODEXO_GATEWAY_ADDRESS`、`MODEXO_GATEWAY_PORT`、`MODEXO_ROSBRIDGE_PORT` | 操作员网关的绑定地址及端口，以及 rosbridge 的回环端口。 |
| `MODEXO_IMAGE`、`MODEXO_SOURCE_REVISION`、`MODEXO_PACKAGE_SHA256`、`MODEXO_PLATFORM` | 本地镜像标识、源码和交付包来源及目标架构。 |
| `MODEXO_DATA_ROOT`、`MODEXO_UID`、`MODEXO_GID` | 主机私有数据目录、所属用户和组。 |

默认数据目录为 `~/.local/share/modexo/orchestrator_handover_20261204`。
Compose 绑定挂载前，主机源目录必须已存在。

| `MODEXO_DATA_ROOT` 下的子目录 | 容器路径 | 内容 |
| --- | --- | --- |
| `identity` | `/config/network` | 本地网关身份与已配对客户端的信任记录。 |
| `control` | `/control-config` | 共享控制限值、设备目录以及类型化命令序列历史。 |
| `recordings` | `/recordings` | 会话 bag、清单、录制库和导出数据。 |

更换容器时这三个目录会保留。更新时应保留相应目录，在复制或备份当前会话前
应先结束 REC。隔离测试宜使用单独的数据目录。身份密钥、设备配置及真实采集
记录均应作为私有数据处理。
