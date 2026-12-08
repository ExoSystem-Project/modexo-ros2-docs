---
title: Overview
---

# ExoSystem { #modexo-orchestrator }

ExoSystem is a 6G-life connectivity project building a software ecosystem for upper- and lower-limb exoskeletons. This documentation covers the ExoSystem architecture, with a technical reference for the ROS 2 Orchestrator and guidance for the clinician Dashboard and rehabilitation Game.

Development and testing used EduExo hardware and ModExo prototypes. ModExo hardware is still in development. The interfaces and test results on this site refer to the hardware and software configurations described on each page.

The Orchestrator runs on a Linux host. It receives telemetry from the EduExo
exoskeleton, publishes it in ROS 2, exposes state to compatible clients and
coordinates session recording and export. The hardware bridge owns the
device's UDP connection. The embedded controller retains local control.

[Download for Linux](downloads.md){ .md-button .md-button--primary }
[Understand the components](orchestrator/components.md){ .md-button }
[Verify a session](orchestrator/operation.md){ .md-button }
[Find a ROS interface](orchestrator/ros_reference.md){ .md-button }

## How data flows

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

A ROS **node** has a specific job. Nodes publish and subscribe on named
**topics** to exchange streams of messages. Several nodes read telemetry
directly from the graph. The state observer publishes a summary that other
nodes can use alongside the original telemetry.

The [component guide](orchestrator/components.md#client-and-control-paths)
explains the separate operator HTTPS route and the checks between a control
request and the device. Available endpoints depend on the
[profile](orchestrator/requirements.md#runtime-profiles).

## Documentation baseline

This edition covers the **4 December 2026 Linux source handover**, with ROS
source revision `9d5831f1fed668ce5f83269ae59fa08532021a35`. Its container runs
**ROS 2 Jazzy on Ubuntu 24.04 Noble**. Start with
[host and container requirements](orchestrator/requirements.md).
The [verification record](orchestrator/operation.md#verification-record)
describes which results apply to this snapshot.

See [Downloads](downloads.md) for Linux installers. The operational examples
in this edition use a configured source handover.
