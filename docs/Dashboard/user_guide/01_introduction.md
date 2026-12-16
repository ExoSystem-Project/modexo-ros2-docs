---
english_only: true
dashboard_guide: true
---

# 1. Getting to know the Dashboard

[Guide index](index.md) · [Next: 2. Opening and navigation →](02_opening_and_navigation.md)

The ModExo Dashboard is a browser workspace for inspecting exoskeleton telemetry,
organizing monitoring cards and analyzing exported sessions. This guide describes
**Dashboard 0.3.0**, built from source revision `dc8d899`. It is independent of the
Unity Game; the [Game guide](../../Game/user_guide/index.md) explains gameplay.

Start on **Overview** for current readings and the 3D viewer. **Sensor Calibration**
contains movement limits and EMG setpoints. **Data postprocessing** opens offline
Default or Advanced Analysis. **Settings** contains local preferences, profile
backups, operator authentication and connection information.

Viewing telemetry and editing a layout are separate from permission to send
operational requests. An operator must authenticate in the local browser; the
paired Orchestrator and current state determine which controls are available.
Read a requested value and its authoritative confirmation separately.

[![Dashboard Overview with sidebar, 3D model, system state and telemetry cards](../../assets/dashboard/01_overview.png)](../../assets/dashboard/01_overview.png){ data-dashboard-figure="overview-introduction" }

*Actual Dashboard in DEMO mode with a disposable operational fixture. The angle is synthetic; unsupported device readings remain unavailable. Click the image to open the full-resolution PNG.*

The screenshots use disposable DEMO/fixture data, or an authored synthetic ZIP
processed by the real analysis service. They do not establish ROS, hardware or
clinical validation. Experimental EMG analysis is covered by the notice in
[chapter 12](12_experimental_emg_analysis.md). The separate simulated
end-to-end recording test and its scope are described in [chapter 14](14_recording_sessions.md).

---

[Guide index](index.md) · [Next: 2. Opening and navigation →](02_opening_and_navigation.md)
