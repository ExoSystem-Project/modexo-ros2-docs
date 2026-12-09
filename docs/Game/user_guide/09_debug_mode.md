---
english_only: true
---

# 9. Debug mode

Choose **Debug** in the main menu to inspect the input independently of the
ordinary Game flight cycle. Debug uses the same ROS angle source and calibration
tools, with a simpler scene and a static stone platform during free movement.

[![Debug scene with live synthetic angle input above a static stone platform](../../assets/game/09_debug_free.png)](../../assets/game/09_debug_free.png)

*Free Debug movement with SIMULATED telemetry and REC OFF.*

## Check input before an exercise

Confirm connection, source and changing angle. Open the bottom-right menu and
**Configure → Calibration** to inspect saved limits or capture a new pair.
Without saved limits, the demonstration can use the default 0°–90° mapping;
that does not establish physical calibration.

The measured-angle display keeps the actual reading. Movement has a configurable
small tolerance to reduce visible jitter; a still character does not necessarily
mean that the numeric reading is frozen.

## Run a trajectory trial

1. Open **Configure → Trajectories**.
2. Load or edit a profile and inspect the planned route.
3. Confirm recent input and the required calibration.
4. Select **Apply and start**.

[![Debug trajectory trial with coins, telemetry and a current reference angle](../../assets/game/09_debug_trial.png)](../../assets/game/09_debug_trial.png)

*A real Debug trial driven by the synthetic source.*

Debug starts the requested trajectory directly. It lands and continues between
series without Game's three-second rest and repeated launch gesture. Results
still use the selected exercise plan. Opening configuration pauses the trial
while reception can continue.

**Stop trial** finalizes a partial result and restores the free Debug setup.
Use **Results** to inspect the last attempt. A partial result is different from
a completed session. Ordinary Close preserves an existing pause; an explicit
Apply/start or Repeat resumes the requested trial.

The Calibration page also exposes an EXO mode bench in Debug. It is a diagnostic
tool with separate controller availability and acceptance conditions, not a
shortcut to physical actuation. The guide's captures do not use that bench or
validate physical mode control. See [behaviors and authority](10_exoskeleton_behaviors.md).

[Previous: Exercise profiles](08_exercise_profiles.md) · [Next: Exoskeleton behaviors](10_exoskeleton_behaviors.md)
