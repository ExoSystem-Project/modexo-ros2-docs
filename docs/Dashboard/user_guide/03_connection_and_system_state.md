---
english_only: true
dashboard_guide: true
---

# 3. Connection and system state

[Guide index](index.md) · [← Previous: 2. Opening and navigation](02_opening_and_navigation.md) · [Next: 4. The exoskeleton 3D viewer →](04_exoskeleton_3d_viewer.md)

Read the status badge and persistent header before interpreting numbers. **DEMO
MODE** identifies synthetic input. **LIVE** means the configured telemetry path
is currently delivering accepted data; it does not independently confirm physical
motion. **STALE** means the last accepted sample is too old. **DISCONNECTED**
indicates an unavailable transport. **Not available** can describe an individual
field even while other telemetry is fresh.

The header shows the selected source/topic, time since reception and Dashboard
reading rate. Reading rate is a measured telemetry cadence, not a configured
device sampling guarantee. The field labelled **Age of telemetry** displays the
received reading interval in this baseline; use **Time since reception** for
sample freshness. **Exo RTT** is command-to-matching-echo latency when available,
not evidence that the actuator physically moved.

[![Receiving synthetic telemetry with source and rate information in the header](../../assets/dashboard/01_overview.png)](../../assets/dashboard/01_overview.png){ data-dashboard-figure="overview-reception" }

*Actual DEMO reception through the disposable operational fixture; no ROS acquisition. Click the image to open the full-resolution PNG.*

[![Stale telemetry warning and retained values after fixture samples pause](../../assets/dashboard/06_stale_telemetry.png)](../../assets/dashboard/06_stale_telemetry.png){ data-dashboard-figure="stale-telemetry" }

*Existing EMG fixture with sample production paused. Retained values are historical, not current measurements. Click the image to open the full-resolution PNG.*

[![Disconnected transport warning in Overview](../../assets/dashboard/07_disconnected.png)](../../assets/dashboard/07_disconnected.png){ data-dashboard-figure="disconnected-telemetry" }

*Existing EMG fixture with its transport explicitly marked disconnected; no physical EXO was involved. Click the image to open the full-resolution PNG.*

System state separates requested mode, confirmed mode and confirmation authority.
Unconfirmed physical mode must remain unconfirmed. Expand **Original ROS detail**
when present for the upstream explanation; that technical message is evidence
from the source, not a translated promise of execution. If freshness is lost,
restore the appropriate source and confirm new samples before resuming work.

---

[Guide index](index.md) · [← Previous: 2. Opening and navigation](02_opening_and_navigation.md) · [Next: 4. The exoskeleton 3D viewer →](04_exoskeleton_3d_viewer.md)
