---
english_only: true
---

# User Guide { #exosystem-game-user-guide }

The ExoSystem Game was developed with **Unity**. Learn how to navigate the Game, configure exercises, play a flight session and read
the results. The guide covers the implemented Linux prototype, including Game
and Debug. The title screen still uses the name **EDUEXO**.

**Documented player:** v0.3.0-rc.1, Linux x86_64, Unity 6000.6.5f1.
**Capture date:** 8 December 2026, Europe/Berlin. Interface and guide: English.

> **Demonstration data:** connected screens in this guide use an isolated
> synthetic UDP/ROS source. The player renders the actual interface and computes
> the displayed results. These examples do not establish physical EXO operation,
> clinical benefit or gameplay performance. No recording was started.

> **Deprecated:** Laboratory remains available in this version and will be
> removed in a future release. Session recording is moving to the Dashboard.
> Chapter 12 documents the legacy interface while it is still visible. See the
> [Dashboard recording chapter](../../Dashboard/user_guide/14_recording_sessions.md)
> for the current workflow and the scope of its simulated acceptance test.

The annotated menu, HUD and results screenshots include lettered callouts. Select an image to open its original capture.

## Chapters

| Chapter | What you will learn |
|---|---|
| [1. Getting to know ModExo](01_introduction.md) | The flight experience and the current prototype's limits. |
| [2. Menu and navigation](02_menu_and_navigation.md) | Game, Debug, language, appearance, pause and fullscreen. |
| [3. How to play](03_how_to_play.md) | Launch, vertical movement and input options. |
| [4. The session cycle](04_session_cycle.md) | Coins, obstacles, landing, rest and relaunch. |
| [5. HUD](05_hud.md) | Connection, measured angle, REF, telemetry and counters. |
| [6. Calibration](06_calibration.md) | Capture and save comfortable movement limits. |
| [7. Trajectories and exercises](07_trajectories_and_exercises.md) | The six exercise types and their parameters. |
| [8. Exercise profiles](08_exercise_profiles.md) | Load, edit, save and reuse a sequence. |
| [9. Debug mode](09_debug_mode.md) | Inspect input and try a trajectory outside the Game cycle. |
| [10. Exoskeleton behaviors](10_exoskeleton_behaviors.md) | Idle, Assistive, Resistive and Dashboard authority. |
| [11. Results and evaluation](11_results_and_evaluation.md) | Score, stars, balance, precision and the trace graph. |
| [12. Laboratory — Deprecated](12_laboratory_deprecated.md) | Recognize the legacy acquisition and REC controls. |
| [13. Connection and troubleshooting](13_connection_and_troubleshooting.md) | Missing data, recovery and orderly shutdown. |

Start with chapters 1–5 for an introduction to playing. Read chapters 6–10 before
preparing a custom exercise. Chapter 11 explains what the results mean.

## Reading the illustrations

Click any screenshot to open its full-resolution PNG. Figures show this version's
actual labels, including deprecated controls. Captions describe the state visible
in the image; unavailable values have not been filled in. Screenshots of exercise
presets use dedicated demonstration profiles, rather than personal profiles.

## Installation and further reading

- [Linux installation tutorial](../../downloads.md#installation-tutorial).
- [Orchestrator components and data flow](../../orchestrator/components.md).
- [Orchestrator operation and troubleshooting](../../orchestrator/operation.md).

Continue: [1. Getting to know ModExo](01_introduction.md).
