---
title: 概览
---

# ExoSystem { #modexo-orchestrator }

ExoSystem 是 6G-life 框架下的连接项目，旨在为上肢和下肢外骨骼构建软件生态系统。本文档介绍 ExoSystem 架构，并提供 ROS 2 Orchestrator 的技术参考、临床 Dashboard 和康复 Game 的使用指南。

开发和测试使用了 EduExo 硬件和 ModExo 原型。ModExo 硬件仍在开发中。接口和测试结果适用于各页面所述的软硬件配置。

Orchestrator 运行在 Linux 主机上。它接收 EduExo 外骨骼的遥测数据，
将数据发布到 ROS 2，向兼容客户端提供状态，并协调会话的录制和导出。
硬件桥接节点负责与设备建立 UDP 通信。嵌入式控制器继续负责本地控制。

[下载 Linux 版](downloads.md){ .md-button .md-button--primary }
[了解各组件](orchestrator/components.md){ .md-button }
[检查会话](orchestrator/operation.md){ .md-button }
[查阅 ROS 接口](orchestrator/ros_reference.md){ .md-button }

## 数据流 { #how-data-flows }

```mermaid
flowchart TB
    EXO["EduExo"]
    ORCH["Orchestrator · ROS 2 Jazzy"]
    GAME["Game"]
    DASH["Dashboard"]
    EXO <-->|"UDP"| ORCH
    ORCH -->|"ROS-TCP"| GAME
    ORCH -->|"rosbridge WebSocket"| DASH
```

ROS **节点**各自承担特定任务。节点通过发布和订阅具名**话题**来交换
消息流。多个节点直接从 ROS 图读取遥测数据，状态观察节点另外发布
状态摘要，供其他节点与原始遥测数据一起使用。

[组件指南](orchestrator/components.md#client-and-control-paths)说明了操作员的独立
HTTPS 通道，以及控制请求发送到设备前的各项检查。可用端点取决于
[运行配置](orchestrator/requirements.md#runtime-profiles)。

## 文档对应版本 { #documentation-baseline }

本版介绍 **2026 年 12 月 4 日的 Linux 源码交付包**，对应 ROS 源码修订
`9d5831f1fed668ce5f83269ae59fa08532021a35`。容器在 **Ubuntu 24.04 Noble**
中运行 **ROS 2 Jazzy**。请先查阅[主机和容器要求](orchestrator/requirements.md)。
[验证记录](orchestrator/operation.md#verification-record)列出了适用于该版本的结果。

Linux 安装程序见[下载](downloads.md)。本版操作示例以已配置的源码交付包
为起点。
