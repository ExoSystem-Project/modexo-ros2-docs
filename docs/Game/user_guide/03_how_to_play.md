---
english_only: true
---

# 3. How to play

Game uses the connected angle source by default. Before starting an exercise,
check that input is recent and review the [calibration](06_calibration.md).
The connected examples below use a synthetic source, without a physical EXO.

## Launch

1. Select **Game** from the main menu.
2. The Trajectories workshop opens first. Review the selected recipe or load a
   custom profile, then choose **Apply and start**. **Close / resume** simply
   reveals the game field without applying an edited draft.
3. Lower the input near the bottom of its calibrated range.
4. Raise it again to launch.

[![Mac waiting on the starting platform with a lower-arm instruction](../../assets/game/03_ready.png)](../../assets/game/03_ready.png)

*A waiting state in Game. The instruction tells the player when to
prepare the launch gesture.*

The launch gesture has two thresholds: lowering to approximately the bottom 10%
arms it, and raising to approximately 20% triggers it. These percentages refer to
the calibrated range, not universal elbow angles. For a 0°–90° demonstration,
they correspond to approximately 9° and 18°.

## Control height

Raise the input to climb and lower it to descend. The character's X position stays
fixed while coins, platforms and obstacles approach from the right. Follow the
coin trail rather than trying to move left or right.

[![Mac in flight with a measured angle and a different REF target angle](../../assets/game/03_flight.png)](../../assets/game/03_flight.png)

*Flight driven by synthetic angle telemetry. Measured angle and REF
describe different quantities.*

Game assists the landing when the route reaches a platform. Wait through rest,
then make a **new lower-and-raise gesture**. Movements during rest are not queued
for a later launch. See [the complete cycle](04_session_cycle.md).

## Keyboard input is an Editor configuration

There is no keyboard-input switch in the current standalone menu. For development
in Unity, select the SessionController in the Prototype scene and disable **Use
Exo Input** before Play. Space launches; holding Space raises the simulated angle,
and releasing it lowers the angle. This is a separate input configuration, not
physical EXO validation. Preserve authored scene settings when experimenting.

If data become unavailable, follow the lower-HUD message and
[connection troubleshooting](13_connection_and_troubleshooting.md); repeatedly
pressing Space will not replace the standalone player's configured ROS input.

[Previous: Menu and navigation](02_menu_and_navigation.md) · [Next: Session cycle](04_session_cycle.md)
