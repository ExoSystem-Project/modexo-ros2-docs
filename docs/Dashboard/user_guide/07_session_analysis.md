---
english_only: true
dashboard_guide: true
---

# 7. Analysis during the session

[Guide index](index.md) · [← Previous: 6. History and charts](06_history_and_charts.md) · [Next: 8. The Dashboard Editor →](08_dashboard_editor.md)

An **Analysis** card derives or summarizes available signals. Configure its
measure, time window and, where offered, causal filter time constant. Estimates
need valid input and a warm-up interval. A shorter filter follows changes sooner
but is more sensitive to noise; it does not improve the underlying sensor.

[![Overview with velocity, acceleration, jerk and range-of-motion analysis cards](../../assets/dashboard/09_session_analysis.png)](../../assets/dashboard/09_session_analysis.png){ data-dashboard-figure="session-analysis-cards" }

*Actual DEMO angle from the operational fixture, processed by the Dashboard. These are computed examples, not physical measurements. Click the image to open the full-resolution PNG.*

| Measure | Meaning and limit |
|---|---|
| Angular velocity | First finite difference of elbow angle, displayed in °/s. |
| Angular acceleration | Derivative of velocity, displayed in °/s². |
| Angular jerk | Derivative of acceleration, displayed in °/s³; especially sensitive to noise/timing. |
| Range of motion | Maximum minus minimum angle in the selected window, in degrees. |
| Jerk RMS | Root mean square jerk over the selected valid window. |
| Hold variability | Angle standard deviation; requires the explicit constant-hold declaration. |
| Tracking error / RMS | Measured angle minus available reference, or its windowed RMS, in degrees. |
| Reported cuff torque | Upstream reported torque in N·m, when supplied. |
| Shoulder angle | Available upstream shoulder reading, displayed in degrees. |

Derivatives use reception timestamps and a causal low-pass filter (default
80 ms). Missing input or a long gap resets the derivative chain. Window summaries
can be partial while history fills. Hold variability is meaningful only during
the declared task; it is not an automatic classification of the participant.
These indicators are descriptive engineering values, not validated clinical scores.
For saved-session calculations use [Postprocessing](15_importing_recordings.md).

---

[Guide index](index.md) · [← Previous: 6. History and charts](06_history_and_charts.md) · [Next: 8. The Dashboard Editor →](08_dashboard_editor.md)
