---
english_only: true
dashboard_guide: true
---

# 4. The exoskeleton 3D viewer

[Guide index](index.md) · [← Previous: 3. Connection and system state](03_connection_and_system_state.md) · [Next: 5. Real-time telemetry →](05_realtime_telemetry.md)

The Overview mannequin visualizes elbow flexion/extension and the selected arm.
Choose **Blue · Y Bot** or **Pink · X Bot**, then Right arm or Left arm. The
model is a visual aid; the numeric angle and availability text remain the primary
reading. A procedural fallback can appear while a rigged asset loads or fails.

Drag to orbit, scroll to zoom and right-drag to pan. Camera buttons provide
Front, Back, Left, Right, Isometric, Top and Reset views. After a manual orbit,
use Reset to restore the preset. The elbow arc can be hidden independently.

[![Pink X Bot model with left arm selected and front camera](../../assets/dashboard/04_viewer_pink_left.png)](../../assets/dashboard/04_viewer_pink_left.png){ data-dashboard-figure="viewer-model-and-arm" }

*Actual DEMO viewer, cropped directly from the rendered application. The angle is synthetic. Click the image to open the full-resolution PNG.*

[![Blue Y Bot in isometric view with numeric elbow angle and viewer controls](../../assets/dashboard/04_viewer_blue_isometric.png)](../../assets/dashboard/04_viewer_blue_isometric.png){ data-dashboard-figure="viewer-camera-and-arc" }

*Actual DEMO viewer, unscaled application crop; no hardware calibration is implied. Click the image to open the full-resolution PNG.*

Settings → **Advanced visualization mapping** changes the local axis, rotation
direction, rest-pose offset and optional displayed-angle clamp. **Apply visual
mapping** affects presentation only. It does not change received telemetry, ROS
calibration, the shared movement limits or hardware control. Use [chapter 10](10_movement_calibration.md)
for movement calibration and [chapter 11](11_emg_calibration_and_visualization.md)
for EMG overlays.

Viewer appearance/camera choices made in an editor draft belong to that draft;
save the profile to retain them with the layout. Global viewer defaults live in
Settings. Avoid interpreting a changed camera or sign mapping as a changed sensor.

---

[Guide index](index.md) · [← Previous: 3. Connection and system state](03_connection_and_system_state.md) · [Next: 5. Real-time telemetry →](05_realtime_telemetry.md)
