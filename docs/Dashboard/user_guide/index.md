---
english_only: true
dashboard_guide: true
---

# User Guide

Learn to navigate the ExoSystem Dashboard, monitor telemetry, configure layouts
and analyze exported sessions. This guide covers Dashboard 0.3.0, built from
source revision `dc8d899b183185e4e4363b4573519fa5692edb20`. The 8 December
2026 screenshots show the application in an isolated desktop browser.

> Demonstration data: Overview/calibration/control screens use DEMO and disposable
> fixtures. Offline results use an authored synthetic ZIP processed by the real
> Postprocessing service. These examples do not validate physical EXO operation,
> ROS acquisition, recording through the Dashboard or experimental EMG analysis.

> This guide covers desktop use. The Dashboard has not been tested or optimized
> for phones. In the documented two-computer setup, the Dashboard backend uses
> an SSH tunnel to reach the Orchestrator’s telemetry bridge. Open the Dashboard
> in a browser on the PC where the Dashboard is running.
> See the [operator guides for the Linux release](https://github.com/ExoSystem-Project/modexo-ros2-docs/releases/tag/v0.3.0-rc.1) for setup instructions.

[Chapter 14](14_recording_sessions.md) documents the separate end-to-end
recording test on the corrected local candidate with simulated exoskeleton input.

## Chapters

| Chapter | Focus |
|---|---|
| [1. Getting to know the Dashboard](01_introduction.md) | Purpose, pages and current scope. |
| [2. Opening and navigation](02_opening_and_navigation.md) | Sidebar, languages and themes. |
| [3. Connection and system state](03_connection_and_system_state.md) | Source, rates, freshness and availability. |
| [4. The exoskeleton 3D viewer](04_exoskeleton_3d_viewer.md) | Models, arm, cameras and visual mapping. |
| [5. Real-time telemetry](05_realtime_telemetry.md) | Signals, units and unavailable values. |
| [6. History and charts](06_history_and_charts.md) | Windows, extrema, gaps and diagnostics. |
| [7. Analysis during the session](07_session_analysis.md) | Velocity, acceleration, jerk and window summaries. |
| [8. The Dashboard Editor](08_dashboard_editor.md) | Drafts, card configuration, movement, grouping and saving. |
| [9. Profiles and backups](09_profiles_and_backups.md) | Named layouts and JSON backup/restore. |
| [10. Movement calibration](10_movement_calibration.md) | Shared movement limits and operation locks. |
| [11. EMG calibration and visualization](11_emg_calibration_and_visualization.md) | EMG setpoints, shared chart and region indicators. |
| [12. Experimental EMG analysis](12_experimental_emg_analysis.md) | Development notice only; no functional demonstration. |
| [13. Operator and exoskeleton control](13_operator_and_exoskeleton_control.md) | Local authentication and simulated controller examples. |
| [14. Recording sessions — REC](14_recording_sessions.md) | Starting, stopping, ZIP download and simulated test results. |
| [15. Importing recordings for analysis](15_importing_recordings.md) | ZIP validation, session selection and processing. |
| [16. Default Analysis](16_default_analysis.md) | Computed static plots and statistics. |
| [17. Advanced Analysis and Game replay](17_advanced_analysis_and_game_replay.md) | Channels, intervals, expanded views and recorded geometry. |
| [18. Settings and troubleshooting](18_settings_and_troubleshooting.md) | Preferences, notifications, recovery and shutdown. |

## Reading the images

Every functional chapter has relevant real screenshots. Chapter 12 intentionally
contains only its development notice. Each image has alternative text and a
caption identifying its data origin. In annotated figures, match the letters to
the legend below the image. Select the image to open the original-resolution PNG.
The [image manifest](../../assets/dashboard/capture_manifest.json)
records dimensions, SHA-256, source, version and capture time; image paths in the
manifest are relative to its own directory.

The [capture and validation report](capture_report.md) records procedures, build
provenance, software evidence and untested stages. The [Game guide](../../Game/user_guide/index.md)
explains how to play and interpret Game results.

## Related documentation

- [Linux installation tutorial](../../downloads.md#installation-tutorial).
- [Orchestrator operation and troubleshooting](../../orchestrator/operation.md).
- [Hardware Idle acquisition checklist](../../orchestrator/operation.md#hardware-idle-acquisition).

[Start: 1. Getting to know the Dashboard →](01_introduction.md)
