---
english_only: true
dashboard_guide: true
---

# 6. History and charts

[Guide index](index.md) · [← Previous: 5. Real-time telemetry](05_realtime_telemetry.md) · [Next: 7. Analysis during the session →](07_session_analysis.md)

Add or configure a **Telemetry History** card in the editor. Choose a signal and
a **10 s, 30 s, 60 s or 5 min** window. The trace uses accepted samples available
to the browser. Enable extrema to inspect the displayed window, or select
acquisition extrema to inspect the backend's acquisition-wide range. These are
different time scopes.

[![History card configuration with signal, time window and extrema options](../../assets/dashboard/21_history_configuration.png)](../../assets/dashboard/21_history_configuration.png){ data-dashboard-figure="history-controls" }

*Actual DEMO editor dialog; settings affect presentation of synthetic samples. Click the image to open the full-resolution PNG.*

[![Elbow-angle history plot with extrema enabled](../../assets/dashboard/22_history_chart.png)](../../assets/dashboard/22_history_chart.png){ data-dashboard-figure="history-extrema" }

*Actual DEMO history from the operational fixture. The plot is a browser monitoring history, not a recording. Click the image to open the full-resolution PNG.*

Gaps and unavailable samples must not be interpreted as measured interpolation.
Partial windows, reconnects and retained data can explain a short or interrupted
trace. Changing the view does not recover packets that were never delivered.
History is bounded to five minutes / 60,000 points; it is not a lossless recorder.

[![Expanded History diagnostics section in Settings](../../assets/dashboard/08_history_diagnostics.png)](../../assets/dashboard/08_history_diagnostics.png){ data-dashboard-figure="history-diagnostics" }

*Actual DEMO Settings page. Diagnostics describe this browser/backend history and delivery state. Click the image to open the full-resolution PNG.*

Open Settings → **History diagnostics** to inspect source, relay/browser/render
rates, bounds and delivery information. Distinguish the sensor reception cadence
from relay delivery and chart redraw frequency. After a disconnect, confirm that
the source/session and newest samples match the current run. REC has a separate,
unverified Dashboard workflow described in [chapter 14](14_recording_sessions.md).

---

[Guide index](index.md) · [← Previous: 5. Real-time telemetry](05_realtime_telemetry.md) · [Next: 7. Analysis during the session →](07_session_analysis.md)
