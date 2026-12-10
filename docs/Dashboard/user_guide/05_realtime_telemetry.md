---
english_only: true
dashboard_guide: true
---

# 5. Real-time telemetry

[Guide index](index.md) · [← Previous: 4. The exoskeleton 3D viewer](04_exoskeleton_3d_viewer.md) · [Next: 6. History and charts →](06_history_and_charts.md)

**Real Time Telemetry** cards display one or more readings. Each reading has a
label, unit and quality/availability indication. Use Edit Dashboard → Configure
box to choose supported fields. A profile can retain a field that the current
source does not supply; this preserves the layout without inventing a value.

[![Real Time Telemetry card with synthetic elbow angle and unavailable force, ControlMode and ActuatorVal](../../assets/dashboard/05_telemetry_details.png)](../../assets/dashboard/05_telemetry_details.png){ data-dashboard-figure="telemetry-availability" }

*Actual DEMO card crop. The fixture supplies the angle but does not supply these device fields. Click the image to open the full-resolution PNG.*

| Reading | Interpretation |
|---|---|
| Elbow angle | EFE angle; received radians are presented in degrees. |
| Force sensor (raw) | ADC counts; not calibrated newtons. |
| Reported cuff torque | Upstream reported/derived N·m when supplied; not an actuator command. |
| EMG1 / EMG2 | Received raw counts; see the independent setpoint workflow. |
| ControlMode | Device-reported controller code. Code 3 does not by itself identify Assistive versus Resistive behavior or prove execution. |
| ActuatorVal | Last servo position commanded by the device, in degrees. It is not encoder feedback or the requested Reference. It can be unavailable in Idle. |
| IMU acceleration / angular velocity | Available axes use m/s² and rad/s; absent axes remain unavailable. |

**Synthetic**, **Estimated** and **Not available** qualify the value. Missing
information is not zero. The same applies to a flat or empty plot: inspect its
availability and source before treating it as a measurement. Move a reading to a
separate card or group several readings through the [editor](08_dashboard_editor.md).

---

[Guide index](index.md) · [← Previous: 4. The exoskeleton 3D viewer](04_exoskeleton_3d_viewer.md) · [Next: 6. History and charts →](06_history_and_charts.md)
