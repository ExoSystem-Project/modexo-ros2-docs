---
english_only: true
---

# 8. Exercise profiles

A profile stores an exercise recipe: series, exercises, timing, game options,
scoring and optional behavior selections. It does not store a Dashboard Gain
magnitude, grant operator authority or arm physical control.

## Load an existing profile

Open **Configure → Trajectories**, choose an ID in the selector and select
**Load profile**. Choosing an item alone does not load it. Review the name,
sequence, behavior option and preview before starting.

[![Profile selector listing default, default_assistive and default_resistive](../../assets/game/08_profile_selector.png)](../../assets/game/08_profile_selector.png)

*Built-in profiles before the guide's extra demonstration profiles
were added to the isolated directory.*

| Built-in ID | Recipe and behavior |
|---|---|
| `default` | Default three-series recipe, Idle; profile behaviors disabled by default. |
| `default_assistive` | The same recipe with Assistive behavior selected. |
| `default_resistive` | The same recipe with Resistive behavior selected. |

The default recipe contains one 5%–95%–5% amplitude cycle with 4 s ascent/descent,
three repetition cycles with 2 s ascent/descent, and a connection to 50% followed
by a 5 s hold. Built-in Game demonstrations enable blackbirds. Debug's initial
default omits them unless a Game demonstration profile is loaded.

## Create and save your own

1. Select **New profile** to create a separate draft.
2. Give it a descriptive name and a valid ID using letters, numbers, `-` or `_`.
3. Edit its series and exercises, then inspect the preview.
4. Select **Save profile** and check **Profile ready** / **Saved locally**.
5. Select **Apply and start** separately if you want to run it now.

[![A new profile draft with a generated ID and Unsaved changes](../../assets/game/08_new_profile.png)](../../assets/game/08_new_profile.png)

*New profile draft. It has not yet been saved.*

[![The guide-demo profile after saving through the actual UI](../../assets/game/08_saved_profile.png)](../../assets/game/08_saved_profile.png)

*A custom profile saved only in the guide's isolated profile directory.*

Loading another profile can ask whether to discard unsaved changes. Cancel to
keep the current draft; explicitly replace it only when that is intended.
**Close / resume** does not apply an edited recipe to an active trial.

## Preserve your configuration

Profiles are stored below the selected `--modexo-profile` directory in
`exercises/profiles/<id>/config.json`. Keep the whole directory when moving
between builds. Existing saved IDs appear alongside built-ins; a saved file with
the same ID takes precedence. Loading a built-in does not overwrite that file.

The guide's `guide_*` presets are capture examples, not additional built-in
features. [Chapter 10](10_exoskeleton_behaviors.md) explains what the behavior
option does and what remains controlled by the Dashboard.

[Previous: Trajectories and exercises](07_trajectories_and_exercises.md) · [Next: Debug mode](09_debug_mode.md)
