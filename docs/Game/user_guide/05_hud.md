---
english_only: true
---

# 5. HUD

The HUD has two bars. The upper bar describes input and telemetry; the lower bar
describes the session. A connected source can still contain unavailable values.

[![Upper HUD with connection, measured angle, REF, mode and sensor table](../../assets/game/05_hud_top.png)](../../assets/game/05_hud_top.png)

*Unscaled crop of an actual synthetic flight. Open it for full detail.*

## Upper HUD

| Element | Meaning |
|---|---|
| Connection | Whether the Game has usable, recent telemetry. Green reception does not establish physical control. |
| Game: ON/OFF/— | Dashboard selection of Game profiles/reference, or unavailable selection state. It is not an actuator-confirmation indicator. |
| Main angle | Measured elbow angle displayed in degrees. |
| REF | Calibrated theoretical coin-trajectory target at the current flight progress. It is not a command acknowledgement. |
| Arm and mode | Device-reported ControlMode when available; simulated sources remain identified as SIMULATED. |
| FOR | Raw force reading in ADC units, not a calibrated force in newtons. |
| TQ | Reported/calculated torque in N·m according to the active telemetry path. |
| EMG1 / EMG2 | Raw EMG channel values in ADC units. |
| ACC X/Y/Z | Acceleration displayed in g. |
| GYR X/Y/Z | Angular velocity displayed in degrees per second. |
| ACT | Actuator value in degrees when the source provides it. |

`NULL` means unavailable or no longer fresh; it is not zero. ACT may be received
without an available value in Idle. The measured encoder angle remains in the
gauge rather than being repeated in the table.

`REF: —°` is expected without an active usable target, including preflight,
pause, landing, rest, completion, missing calibration or stale input. It can
disappear even when a measured angle is still displayed.

## Lower HUD

[![Lower HUD with coin and impact counters, battery, instructions, REC OFF and menu](../../assets/game/05_hud_bottom.png)](../../assets/game/05_hud_bottom.png)

*Unscaled crop of the lower bar from the same flight.*

Read the coin counter, accepted-impact counter, battery, central instruction and
series indicator together. The central instruction changes for launch, flight,
rest and missing input. The battery currently does not drain.

The menu button opens the mode's navigation. The **REC** indicator still exists
in RC1. It is separate from trial pause and is part of the
[deprecated recording workflow](12_laboratory_deprecated.md). `REC OFF` in this
guide is intentional: no recording was started for the captures.

[Previous: Session cycle](04_session_cycle.md) · [Next: Calibration](06_calibration.md)
