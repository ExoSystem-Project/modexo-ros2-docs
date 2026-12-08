---
title: Linux 下载
releases:
  loading: 正在 GitHub 上查询 Linux 安装程序…
  empty: GitHub Releases 尚未发布 Linux 安装程序。
  unavailable: 无法加载发行版本列表。请前往 GitHub Releases 查看。
  prerelease: 预发行版
  download: 下载
  notes: 在 GitHub 上查看发行说明
  checksums: SHA-256 校验值
  browse: 查看 GitHub Releases
installation_tutorial:
  navigation: 安装步骤
  progress: "第 {current} 步，共 {total} 步"
  previous: 上一步
  next: 下一步
---

# Linux 下载 { #linux-downloads }

按引导教程安装 ExoSystem，或[查看全部 Linux 发行版](#linux-releases)。

v0.3.0-rc.1 安装程序用于分发 ExoSystem 应用。该版本在 Ubuntu 应用菜单中沿用原有的 ModExo 应用名称。

## 在一台电脑上安装 ExoSystem v0.3.0-rc.1 { #installation-tutorial }

本教程介绍如何安装 Orchestrator、Dashboard 和 Game，并使用模拟数据首次运行这些应用。安装和首次启动已在 Ubuntu Desktop 22.04.5 上测试。测试电脑已具备 Docker、匹配的镜像和桌面依赖项。最后一步介绍已发布的 rc.1 在退出时报错时的恢复方法。

### 准备电脑 { #install-prepare .installation-step }

请使用 **Ubuntu Desktop 22.04 或 24.04（x86-64）**，并准备网络连接、浏览器、可正常工作的显卡驱动，以及拥有 `sudo` 权限的用户账户。Orchestrator 镜像包含 ROS 2 Jazzy。Game 安装程序包含 Unity 播放器。

如果另一版本的 ModExo 正在运行，请先完成录制和导出，关闭 Game，再通过原启动程序停止 Dashboard 和 Orchestrator。安装会启用此版本，并更新当前用户的快捷方式。

### 下载四个文件 { #install-download .installation-step }

将三个安装程序和校验文件保存在一起。公开下载无需 GitHub 账户。

- [Orchestrator 安装程序 (.run)][rc1-orchestrator]
- [Dashboard 安装程序 (.run)][rc1-dashboard]
- [Game 安装程序 (.run)][rc1-game]
- [SHA256SUMS][rc1-checksums]

Orchestrator 和 Dashboard 在安装期间下载缺少的 Docker 镜像，并复用已验证的匹配镜像。三个镜像归档合计约 **750 MiB**，系统依赖项另计。

### 校验下载文件 { #install-checksums .installation-step }

打开终端，为四个文件创建一个目录。

<!-- include: rc1_download_directory -->

将下载的四个文件移入该目录，然后在同一终端运行校验命令。

<!-- include: rc1_check_downloads -->

请确认三个 `.run` 文件都显示 `OK`。此命令会跳过缺少的文件，因此请在继续前确认三个文件名都出现在输出中。

### 检查安装包内容 { #install-payloads .installation-step }

在下载目录中运行以下命令，检查三个安装包的内容。

<!-- include: rc1_check_payloads -->

确认每个组件均通过验证后再继续。如有失败，请重新下载对应文件并重复检查。

### 安装 Orchestrator { #install-orchestrator .installation-step }

以日常桌面用户身份在下载目录中运行安装程序。安装系统依赖或访问 Docker 需要 `sudo` 时，安装程序会要求输入本机 Ubuntu 密码。

<!-- include: rc1_install_orchestrator -->

等待终端确认 Orchestrator 安装完成。

### 安装 Dashboard { #install-dashboard .installation-step }

在同一目录运行安装程序，安装 Dashboard 及其后处理环境。

<!-- include: rc1_install_dashboard -->

等待终端确认 Dashboard 安装完成。

### 安装 Game { #install-game .installation-step }

在同一目录运行安装程序。安装包已包含原生 Unity 播放器。

<!-- include: rc1_install_game -->

在 Ubuntu 的应用程序菜单中查找 **ModExo Orchestrator**、**ModExo Dashboard** 和 **ModExo Game**。如果 GNOME 要求授权启动桌面快捷方式，请在快捷方式的右键菜单中选择 **允许启动**。

### 使用模拟数据启动 Orchestrator { #install-start-orchestrator .installation-step }

1. 打开 **ModExo Orchestrator**，选择 **`5 Setup`**，再选择 **`1 synthetic JSON mock`**。同一台电脑上的测试无需 SSH，出现提示时输入 **`n`**。
2. 选择 **`2 Start`**，再选择 **`1 Status`**。确认显示 `Orchestrator: RUNNING` 和 `Configured source: udp_mock`。

模拟源提供测试遥测数据。操作实体外骨骼时，请参阅 [GitHub 预发行版][rc1-release]所附的操作指南。

### 打开 Dashboard 并检查遥测数据 { #install-open-dashboard .installation-step }

1. 打开 **ModExo Dashboard**，选择 **`1 on this PC`**，并保持终端开启。浏览器会打开 `http://127.0.0.1:18084`。
2. 检查演示模式、数据源 `udp_mock`、话题 `/eduexo_mock/telemetry`，并确认正在接收最新遥测数据。
3. 如需使用可选的操作员功能，请在设置提示时确认本地配对。在 **Settings → Operator** 中输入 Dashboard 终端所指文件中的私有代码。请将代码保留在本机。

### 打开 Game 并检查模拟输入 { #install-open-game .installation-step }

1. 打开 **ModExo Game** 并选择 **`1 on this PC`**。等待游戏窗口打开。
2. 要检查接收情况，请在主菜单选择 **Debug**。预期显示 **Connected**、**SIMULATED**、变化的角度以及 **REC OFF**。在 Idle 模式下，`ACT NULL` 可以是正常状态。

### 结束测试 { #install-finish .installation-step }

1. 关闭 Game 窗口。
2. 在 Dashboard 终端中按 **Ctrl+C**，停止 Dashboard 和分析服务。
3. 在 Orchestrator 面板选择 **`3 Stop`**，然后选择 **`1 Status`**。预期看到 `Orchestrator: STANDBY`。请通过 **Stop** 操作停止数据采集。

#### 恢复 rc.1 的退出错误 { #install-shutdown-recovery }

如果 Docker 在最后一次检查前移除了容器，已发布的 rc.1 可能会在退出时显示 `container inspect ... returned non-zero exit status 1`。

本次模拟测试中，在确认 **REC OFF** 后，先检查 Orchestrator 状态，再重新执行应用自带的停止命令。

<!-- include: rc1_stop_recovery -->

容器移除后，预期看到 `Stopped only this component's verified containers. Persistent data was preserved.`，并且 Orchestrator 显示 `STANDBY`。如果仍然无法访问 Docker、容器属于其他实例，或者无法确认 REC 状态，请保留错误信息，查明原因后再重试。请保留启动程序的所有权记录和安全检查。

## Linux 发行版 { #linux-releases }

<!-- include: rc1_download_links -->
