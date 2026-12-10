---
english_only: true
dashboard_guide: true
---

# 10. Movement calibration

[Guide index](index.md) · [← Previous: 9. Profiles and backups](09_profiles_and_backups.md) · [Next: 11. EMG calibration and visualization →](11_emg_calibration_and_visualization.md)

Open **Sensor Calibration** to inspect the shared elbow EFE limits, current
angle, requested/confirmed mode and confirmation authority. In the normalized
connection, these limits are owned by the Orchestrator and shared with the Game;
the Game can remain closed. Older Game-local adapters can instead require the
Game to be at its start state. Follow the block reason shown by your connection.

[![Movement calibration locked before local operator authentication](../../assets/dashboard/23_movement_calibration_locked.png)](../../assets/dashboard/23_movement_calibration_locked.png){ data-dashboard-figure="calibration-locked" }

*Existing normalized-control fixture, extended only in an ignored helper for the capture procedure. No hardware commands or ROS acquisition. Click the image to open the full-resolution PNG.*

The intended workflow is: authenticate locally, keep the required source/session
fresh and the EXO in Idle, then **Unlock**. Capture minimum and maximum from the
current angle at the chosen endpoints. Review both values, then **Apply and
save**. Cancel capture and lock abandons the pending capture. A persisted
confirmation must be displayed before treating the operation as saved.

[![Two captured elbow angle limits with no persisted application confirmed](../../assets/dashboard/24_movement_calibration_saved.png)](../../assets/dashboard/24_movement_calibration_saved.png){ data-dashboard-figure="calibration-endpoints" }

*The normalized-control browser fixture supplied both synthetic endpoints. The screen still reports that persistence has not been confirmed. Click the image to open the full-resolution PNG.*

The allowed range displayed by the server bounds the request; calibration does
not extend the device's command range. The capture lock can close after
inactivity, navigation, lost freshness or lost operator authority. Read the
reason before retrying. Do not copy the example endpoints as a participant's
comfortable limits.

The force sensor remains informational raw counts here; its calibration routine
is unavailable. Visual axis/sign/offset settings in [chapter 4](04_exoskeleton_3d_viewer.md)
do not perform this shared movement calibration.

---

[Guide index](index.md) · [← Previous: 9. Profiles and backups](09_profiles_and_backups.md) · [Next: 11. EMG calibration and visualization →](11_emg_calibration_and_visualization.md)
