---
english_only: true
---

# 10. Exoskeleton behaviors

Profiles can select <strong class="behavior-color--yellow">Idle</strong>, <strong class="behavior-color--blue">Assistive</strong> or <strong class="behavior-color--red">Resistive</strong> for their exercises.
These colors show the behavior requested by the exercise profile. The device mode comes from the exoskeleton's own status feedback.

<strong class="behavior-color--yellow">Idle</strong> is also the exoskeleton's local safety fallback. In the documented EduExo firmware, an onboard watchdog disables control and returns the device to <strong class="behavior-color--yellow">Idle</strong> when the timeout for valid control updates expires. The embedded controller makes this transition locally, independently of the Game, Dashboard, or ROS 2.

| Behavior | Profile color | Intended request |
|---|---|---|
| <strong class="behavior-color--yellow">Idle</strong> | <strong class="behavior-color--yellow">Yellow</strong> | No <strong class="behavior-color--blue">assistive</strong>/<strong class="behavior-color--red">resistive</strong> behavior requested by the exercise. |
| <strong class="behavior-color--blue">Assistive</strong> | <strong class="behavior-color--blue">Blue</strong> | Assistance relative to the selected exercise reference. |
| <strong class="behavior-color--red">Resistive</strong> | <strong class="behavior-color--red">Red</strong> | Resistance relative to the selected exercise reference. |

## Compare the built-in demonstrations

[![Default Idle profile with the original three-series recipe](../../assets/game/10_idle_profile.png)](../../assets/game/10_idle_profile.png)

*Default <strong class="behavior-color--yellow">Idle</strong> recipe. Use profile behaviors is off in this built-in profile.*

[![Default Assistive profile with blue trajectory and profile behaviors enabled](../../assets/game/10_assistive_profile.png)](../../assets/game/10_assistive_profile.png)

*<strong class="behavior-color--blue">Assistive</strong> selected in the recipe. The status card still reports
the synthetic source's <strong class="behavior-color--yellow">Idle</strong> device state.*

[![Default Resistive profile with red trajectory and profile behaviors enabled](../../assets/game/10_resistive_profile.png)](../../assets/game/10_resistive_profile.png)

*<strong class="behavior-color--red">Resistive</strong> selected. Loading the profile has not armed control.*

Enable **Use profile behaviors** to expose the behavior selector for each
exercise. Review every exercise rather than relying only on the profile name.
The three demonstrations use identical trajectory/timing parameters, and all
current normalized-profile coins remain worth one point.

## What the Dashboard controls

The Dashboard's **Use Game profiles and reference** option decides whether Game
supplies the exercise behavior and calibrated continuous reference. The Dashboard
retains Gain intensity and operator authority. Loading or applying a Game profile
does not select that checkbox, authenticate an operator or arm the EXO.

With Game as the requested source, host authority checks still take priority:
operator disablement, explicit <strong class="behavior-color--yellow">Idle</strong> and latched failures are not bypassed by
profile selection. With the option off, Dashboard manual Gain/Reference remain
authoritative. The Game's passive REF display can still describe a theoretical
trajectory independently of that source choice.

## Keep the evidence domains separate

The HUD can show Arduino-reported numeric ControlMode: 0 <strong class="behavior-color--yellow">Idle</strong>, 1 position,
2 force and 3 force-based target. Those codes are not the same enumeration as
the profile's <strong class="behavior-color--yellow">Idle</strong>/<strong class="behavior-color--blue">Assistive</strong>/<strong class="behavior-color--red">Resistive</strong> behavior strings. SIMULATED means the data
come from a test source. A connection indicator, colored coins, mode report and
physical response are distinct observations.

This guide demonstrates profile editing and passive synthetic input. Physical
operation follows the [Orchestrator operation guide](../../orchestrator/operation.md#hardware-idle-acquisition). Firmware and
physical acceptance are not changed by this documentation.

[Previous: Debug mode](09_debug_mode.md) · [Next: Results and evaluation](11_results_and_evaluation.md)
