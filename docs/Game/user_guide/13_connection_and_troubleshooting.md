---
english_only: true
---

# 13. Connection and troubleshooting

The input path is: **source → ROS acquisition/validation → ROS–TCP relay →
Unity angle input → calibrated movement**. ROS coordinates and transports data;
receiving a message is separate from validating a physical sensor or actuator.
See the [ROS 2 interface reference](../../orchestrator/ros_reference.md) for the relevant nodes and topics.

## Recognize the state

[![Game disconnected, with unavailable angle and NULL sensor values](../../assets/game/13_disconnected.png)](../../assets/game/13_disconnected.png)

*The player can open before acquisition is ready.*

[![Game holding flight after the isolated synthetic source stops producing fresh data](../../assets/game/13_stale.png)](../../assets/game/13_stale.png)

*Missing fresh input holds the trial. Only the documentation mock
was interrupted for this example.*

[![Game receiving fresh synthetic data again after the interruption](../../assets/game/13_recovered.png)](../../assets/game/13_recovered.png)

*Recovery with the same isolated acquisition. This does not demonstrate
physical recovery or a different computer's network connection.*

| Symptom | Check |
|---|---|
| Disconnected / waiting | Confirm that the intended acquisition and relay are running, then inspect their current status. |
| Stale data / flight held | Check fresh telemetry and source identity; old displayed values are not new reception. |
| Connected but no launch | Resume the trial, confirm the calibrated range, then lower and raise again. |
| REF unavailable | Check that a calibrated, active trajectory window exists; pause, landing/rest and completion intentionally remove it. |
| ACT NULL in Idle | Reception and value availability differ; this can be expected for that source/state. |
| Wrong or missing custom profile | Confirm the same profile directory was used when opening the player. |
| Invalid trajectory preview | Correct highlighted fields, timing, bounds and sequence limits before Apply/start. |
| Keyboard has no effect on flight | The standalone defaults to ROS input; keyboard input is a separate Editor configuration. |

The configured input timeout is 0.5 s in this player. Without fresh input, movement,
route, animation and session clocks are held. Valid input can resume the current
flight. If still waiting for takeoff after recovery, make a new lower/raise gesture.
Do not substitute synthetic data on a physical topic to conceal a missing source.

## Diagnose the installed applications

Follow the [installation tutorial](../../downloads.md#installation-tutorial)
for setup, Start, Status and Diagnose actions. Its synthetic route and physical
setup requirements are distinct. These captures used the local public relay on
TCP 10000; legacy developer launchers can use different ports. Match the Game
to the launcher actually in use.

Physical sessions must follow the [hardware Idle acquisition procedure](../../orchestrator/operation.md#hardware-idle-acquisition):
both terminals, Idle/Send=63, six requested/received groups, value availability
and freshness. The screenshots in this guide are not physical acceptance.

## Close in order

Finish any real recording in the application that owns it and confirm its closed
state. Stop/leave the Game trial, then close the player normally. Use the
Orchestrator's guarded **Stop** action when acquisition should also end.
Closing the Game or a `logs -f` terminal does not by itself stop acquisition.

Published RC1 can report a container-inspection error during automatic removal
even after a stop succeeds. Follow the installation tutorial's documented
status/stop recovery; do not delete ownership files or force-remove unrelated
containers. The repository launcher fix is separate from the frozen RC1 assets.

[Previous: Laboratory — Deprecated](12_laboratory_deprecated.md)
