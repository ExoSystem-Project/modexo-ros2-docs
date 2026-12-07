# Requirements & containers

These requirements apply to the **4 December 2026 Linux source handover**.
The commands and defaults refer to its standalone `compose.yaml` and
`scripts/manage.sh`. Other ModExo packages may use different ports and start
different processes.

## Linux host

| Requirement | What to check |
| --- | --- |
| Linux and CPU architecture | The intended starting point is Ubuntu 22.04 or 24.04 on x86-64. The pinned base provides ARM64, but this handover has no ARM64 acceptance result. Other Linux distributions require local verification. |
| Docker Engine and Compose v2 | `docker info` reaches the selected daemon. `docker compose version` reports Compose v2. An exact minimum Engine version has not been established for the handover. |
| Buildx and BuildKit | `docker buildx version` succeeds. The source handover compiles the workspace during image build. |
| Bash, Python 3.10+, unzip and coreutils | The host scripts use Bash and Python's standard library. The source bundle uses ZIP and SHA-256 verification. |
| User and storage | Run configuration as the regular user. The host data directories require that user's UID/GID and must support file locking, atomic rename and write access. Budget space for image layers, compilation cache, session bags and export scratch space. |
| Build network access | The first build pulls the base image and resolves packages from Docker Hub, Ubuntu and ROS APT repositories, and PyPI. |

ROS 2, the compiler and Python runtime dependencies are inside the container.
The Orchestrator service is headless. Measured CPU, RAM and disk minima are
unavailable for this snapshot. [Docker Engine installation](https://docs.docker.com/engine/install/)

## Container attributes

| Attribute | Handover setting |
| --- | --- |
| Compose project and service | `modexo_orchestrator_handover` / `orchestrator` |
| Base image | `docker.io/library/ros:jazzy-ros-base-noble` |
| Base index digest | `sha256:c7f97b40c5f31c00622bad14535a1fda6cc4d650f3c4c1b21e898cb68e68f75c` |
| Distribution and platform | ROS 2 Jazzy on Ubuntu 24.04 Noble. OCI index variants are `linux/amd64` and `linux/arm64/v8`. The host architecture selects the platform. |
| Application image | Local tag `modexo-orchestrator:handover-<revision>-<manifest>` with 12-character IDs. Startup uses `pull_policy: never`. Image labels include the full source SHA and package manifest SHA-256. |
| Build and overlay | `colcon build --merge-install`, with test targets disabled for the application build. Startup sources `/opt/ros/jazzy/setup.bash` and the precompiled `/opt/eduexo_ws/install/setup.bash`. |
| Entrypoint and user | Bash wrapper `/opt/handover/scripts/container_entrypoint.sh` selects the profile and hands over to `runtime_session.sh`. The image runs as the configured host UID/GID. |
| Networking | `network_mode: host` with no Compose port mappings. `ROS_AUTOMATIC_DISCOVERY_RANGE=LOCALHOST`. The handover supplies no custom RMW profile or DDS security configuration. |
| Process lifecycle | `init: true`, `SIGINT` stop signal, 30 s grace period, `restart: "no"`. Use the management script so it can check recorder status before stopping or replacing an acquisition container. |
| Healthcheck | Checks availability of `/eduexo/recording/library`. Interval 15 s, timeout 10 s, startup period 30 s, four retries. For sensor readiness, use the [full acquisition check](operation.md#hardware-idle-acquisition). |

### Image dependencies

- **Build and helpers** — `build-essential`, `cmake`, `python3-colcon-common-extensions`,
  `python3-pytest`, `python3-venv`, `openssl` and `ca-certificates`.
- **ROS launch and types** — `ros-jazzy-launch-ros`,
  `ros-jazzy-rosidl-default-generators`, `ros-jazzy-rosidl-default-runtime`,
  `ros-jazzy-diagnostic-msgs` and `ros-jazzy-sensor-msgs`.
- **Recording and WebSocket** — `ros-jazzy-rosbag2`, `ros-jazzy-rosbag2-py`,
  `ros-jazzy-rosbag2-storage-sqlite3` and `ros-jazzy-rosbridge-server`.
- **Python 3.12 helper environment** — `zeroconf==0.154.0`, `ifaddr==0.2.0`,
  `tornado==6.5.10` and `websocket-client==1.9.2`. The last package is used
  for isolated transport fixtures. The helper environment can access the system
  ROS Python packages.

The base index and direct Python helper versions are pinned. APT package
versions and transitive Python dependencies are resolved at build time.
Run `bash scripts/manage.sh versions` after building to capture the final image
ID, architecture, Docker tooling, and installed APT, Python and ROS packages.

## Runtime profiles

| Profile | Acquisition and namespace | ROS domain | ROS-TCP loopback |
| --- | --- | --- | --- |
| `udp_mock` | Local UDP fixture, `/eduexo_mock`. Requests encoder and force with `Send=3`. Orchestrator and fixture are on the same host. | 44 | `127.0.0.1:10011` |
| `replay` | Timed playback of packaged `TestData.txt` at 1× speed, `/eduexo_replay`. Playback publishes until EOF. | 42 | `127.0.0.1:10000` |
| `hardware` | Configured device peer, `/eduexo`. Starts in Idle and requests all six acquisition groups under `full-acquisition-v1`. | 42 | `127.0.0.1:10000` |
| `library` | Exporter, recording library and ROS-TCP. No acquisition namespace or live recorder. | 42 | `127.0.0.1:10000` |

These are the defaults written by `configure.py`. If you change the mode in
an existing `.env`, review the domain and TCP port in that file too. Some topics
and services use fixed absolute names across profiles, so a namespace alone
does not isolate concurrent sessions.

| Transport | Address or port | Applies to |
| --- | --- | --- |
| EXO UDP | Host receives on UDP `2020`. Device receives requests on UDP `2390` at the configured IPv4. | Hardware |
| Mock UDP | Host receive `20211`, fixture receive `23911`, on loopback. | UDP mock |
| ROS-TCP | Loopback using the port in the profile table. | All four profiles |
| rosbridge WebSocket | `ws://127.0.0.1:9091` by default. | Hardware and UDP mock |
| Operator HTTPS | `https://127.0.0.1:9444` by default. An explicit host LAN address is configurable. | Hardware and UDP mock, with profile-dependent capabilities |
| ROS discovery | Localhost within the selected ROS domain. | All four profiles |

## Configuration and persistent data

The management script reads the extraction's `.env` and clears inherited
`MODEXO_*` variables in its process. Compose passes the effective values to
the container. Launch arguments and YAML then supply individual ROS node
parameters. Review resolved settings with `bash scripts/manage.sh config`
before a new build or start.

| Host setting | Purpose |
| --- | --- |
| `MODEXO_MODE`, `MODEXO_ROS_DOMAIN_ID`, `MODEXO_TCP_PORT` | Select profile and align ROS discovery and client connection. |
| `MODEXO_MOCK_REMOTE_PORT`, `MODEXO_MOCK_LOCAL_PORT` | Mock fixture and host receive ports. |
| `MODEXO_REMOTE_IP`, `MODEXO_WIRE_PROFILE` | Hardware peer and actual wire contract. Types are `legacy` and `eduexo_json_6g_v1`. |
| `MODEXO_FIRMWARE_COMPATIBLE`, `MODEXO_LOCAL_STOP_VERIFIED` | Typed hardware prerequisites, both false until established for that installation. |
| `MODEXO_GATEWAY_ADDRESS`, `MODEXO_GATEWAY_PORT`, `MODEXO_ROSBRIDGE_PORT` | Operator gateway bind address and port, plus the loopback rosbridge port. |
| `MODEXO_IMAGE`, `MODEXO_SOURCE_REVISION`, `MODEXO_PACKAGE_SHA256`, `MODEXO_PLATFORM` | Local image identity, source/package provenance and target architecture. |
| `MODEXO_DATA_ROOT`, `MODEXO_UID`, `MODEXO_GID` | Private host data directory and user/group ownership. |

The default data directory is `~/.local/share/modexo/orchestrator_handover_20261204`.
Compose requires the bind source directories to exist.

| Subdirectory under `MODEXO_DATA_ROOT` | Container target | Contents |
| --- | --- | --- |
| `identity` | `/config/network` | Local gateway identity and paired-client trust records. |
| `control` | `/control-config` | Shared control limits, device catalog and typed command sequence history. |
| `recordings` | `/recordings` | Session bags, manifests and export/library data. |

The three directories persist when the service container is replaced. Preserve
them during an update, and finish REC before copying or backing up the current
session. Prefer separate data roots for isolated tests. Treat identity keys,
device configuration and any real session captures as private.
