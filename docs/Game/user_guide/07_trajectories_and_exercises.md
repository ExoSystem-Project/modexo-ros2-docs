---
english_only: true
---

# 7. Trajectories and exercises

Open **Configure → Trajectories**. The left side edits an ordered sequence of
series and exercises; the right side previews the compiled plan. Editing the
preview does not move an EXO or start a trial.

[![Trajectory editor with a three-series default plan and its full preview](../../assets/game/07_trajectory_editor.png)](../../assets/game/07_trajectory_editor.png)

*The default sequence contains amplitude, repetitions and a hold.*

## The six exercise types

Select an exercise in the sequence, scroll to **Selected exercise**, then choose
its type from the dropdown or illustrated cards. These prints load one-series
demonstration profiles using the normal preset parameters.

### Amplitude

One movement can go **Up and down**, **Up only** or **Down only**. Low/High
define its endpoints; Up/Down define the corresponding movement times.

[![Amplitude preset and a single low-high-low trajectory](../../assets/game/07_amplitude.png)](../../assets/game/07_amplitude.png)

*One amplitude cycle.*

### Repetitions

Repeat full low-high-low cycles. **Full cycles** sets the repetition count;
Up and Down set the duration of each movement direction.

[![Repetitions preset with three low-high-low cycles](../../assets/game/07_repetitions.png)](../../assets/game/07_repetitions.png)

*Three repetition cycles.*

### Repetitions + holds

Add high and low holds between movement phases. Set **High hold** and **Low
hold** independently; a zero intermediate-hold duration omits that hold.

[![Repetitions with holds showing plateaus at the high and low endpoints](../../assets/game/07_repetitions_with_hold.png)](../../assets/game/07_repetitions_with_hold.png)

*Repetition cycles with endpoint holds.*

### Repetitions + final hold

Complete the repetition cycles, connect to the upper endpoint and hold there
for **Hold / final** seconds.

[![Repetitions followed by a final upper hold](../../assets/game/07_repetitions_final_hold.png)](../../assets/game/07_repetitions_final_hold.png)

*Repetitions and a distinct final hold.*

### Hold

Connect to **Hold target [%]**, then keep the target constant for the configured
Hold duration. The connecting movement is separate from the hold itself.

[![Hold preset with a connection followed by a constant target](../../assets/game/07_hold.png)](../../assets/game/07_hold.png)

*Hold at the middle of the comfortable range.*

### Precision

Follow the existing five-level precision sequence with configurable movement
and hold timing. The levels are derived from Low/High; this is not a freehand
curve editor.

[![Precision preset showing a stepped sequence of smooth transitions and holds](../../assets/game/07_precision.png)](../../assets/game/07_precision.png)

*Precision's fixed relative level pattern.*

## Units, timing and sequence editing

[![Exercise parameter fields with movement percentages, timing and game options](../../assets/game/07_exercise_parameters.png)](../../assets/game/07_exercise_parameters.png)

*Parameters depend on the selected exercise. Times are seconds;
targets are percentages, not degrees.*

Percentages refer to the full calibrated range: 50% means its midpoint. The
current exercise envelope uses 5%–95%; Low must remain below High. Full cycles
accepts whole numbers from 1 to 100. Movement durations must be valid positive
values; invalid combinations make the preview unavailable until corrected.

Use **Add/Remove exercise**, **Add/Remove series** and the move buttons to edit
order. Keep at least one exercise per series and one series. **Enemies** controls
blackbird inclusion. **Advanced / scoring** exposes connection time, coin
interval, error tolerance and star thresholds. Saving a profile and starting a
trial are separate actions.

## Inspect before starting

[![Expanded trajectory inspector with series bands, coins, platform markers and time axis](../../assets/game/07_trajectory_inspector.png)](../../assets/game/07_trajectory_inspector.png)

*Expanded inspection of the full default plan.*

Select **Expand trajectory**. Inspect the full session, a selected series or a
selected exercise; use zoom, pan and fit controls. Coin and platform markers can
be shown separately. The preview includes approach/landing and excludes rest.
Close it, review the profile, then choose **Apply and start** when ready.

[Previous: Calibration](06_calibration.md) · [Next: Exercise profiles](08_exercise_profiles.md)
