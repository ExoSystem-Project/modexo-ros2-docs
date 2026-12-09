---
english_only: true
---

# 6. Calibration

Calibration maps a comfortable input-angle range to the game's available height.
It is a movement mapping, not a validation of physical sensor accuracy or an
instruction to move beyond a comfortable range.

Open **Configure → Calibration** in Game or Debug. Three cards separate the
data source, live reception and saved calibration state.

[![Calibration waiting for packets, with an unavailable angle and disabled captures](../../assets/game/06_calibration_waiting.png)](../../assets/game/06_calibration_waiting.png)

*No input is available. Waiting for packets is different from having
saved limits.*

## Capture both limits

1. Stop any active trial with **Stop trial** before changing calibration.
2. Check that **Live data** says **Receiving** and the source is the intended one.
3. At the comfortable lower position, select **↓** to capture the minimum.
4. At the comfortable upper position, select **↑** to capture the maximum.
5. Check the two displayed limits, the highlighted range and **Calibrated** status.

Either capture can be performed first. The second valid capture applies and
saves the pair through the active calibration owner. In the captured public
runtime, the Orchestrator persists the shared calibration; the standalone local
fallback uses the Game profile directory. Wait for the acknowledged state rather
than treating a button press as confirmation. An inverted range or an insufficient span is rejected;
recapture the appropriate endpoint. Captures require fresh input and are locked
during an active trial.

[![Saved synthetic calibration showing minimum 1.2 degrees and maximum 88.7 degrees](../../assets/game/06_calibration_saved.png)](../../assets/game/06_calibration_saved.png)

*Limits captured through the actual UI from the synthetic source:
approximately 1.2°–88.7°. These are demonstration values, not recommended human limits.*

## Understand the display

The arc spans absolute angles from 0° to 180°. Yellow marks the comfortable
captured range; red marks the exterior. The marker and large value show the
current measurement. The comfortable-range value is the span between endpoints.

Default 0°–90° limits can support a demonstration when no valid saved calibration
exists. **Default limits · not saved** does not mean that a physical participant
has been calibrated. The physical Game path requires its own valid calibration.

Saved limits are associated with their source/device identity. A valid saved calibration and
fresh reception are independent: reconnecting does not turn old data into fresh
data, and changing language does not recalibrate the source.

Keep the Game profile directory and the Orchestrator's persistent configuration
when changing builds. Do not copy demonstration calibration to a physical device.
Shared Dashboard/Game calibration and commanded-reference limits retain their
existing authority and validation rules; this page does not bypass them.

[Previous: Understanding the HUD](05_hud.md) · [Next: Trajectories and exercises](07_trajectories_and_exercises.md)
