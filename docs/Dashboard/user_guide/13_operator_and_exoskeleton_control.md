---
english_only: true
dashboard_guide: true
---

# 13. Operator and exoskeleton control

[Guide index](index.md) · [← Previous: 12. Experimental EMG analysis](12_experimental_emg_analysis.md) · [Next: 14. Recording sessions — REC →](14_recording_sessions.md)

Telemetry viewers can read available data and arrange local profiles. Operational
requests require a local authenticated operator, an approved paired installation
and a current connection with the necessary capabilities. LAN viewer access does
not grant control permission. Open **Settings → Operator**, enter your private
installation code and Authenticate. The field clears after authentication.

[![Settings after successful local operator authentication, with no private code visible](../../assets/dashboard/30_operator_settings.png)](../../assets/dashboard/30_operator_settings.png){ data-dashboard-figure="operator-authenticated" }

*Disposable local operator identity and operational fixture. No production credentials are included. Click the image to open the full-resolution PNG.*

[![Locked Controller card with a requested value, an unconfirmed state and the IDLE button](../../assets/dashboard/31_controller_locked.png)](../../assets/dashboard/31_controller_locked.png){ data-dashboard-figure="controller-locked" }

*Actual Dashboard against the operational fixture; physical actuation is absent. Click the image to open the full-resolution PNG.*

Unlock grants a short editing interval, not permanent authority. The Controller
separates the draft/requested Gain, authoritative value and requested/confirmed
mode. Adjusting the Gain slider stages a value; pointer release requests it,
while keyboard adjustment requires Enter or **Commit value**. Escape cancels a
draft. Landmark buttons select a draft that still needs a commit.

Enter **Reference angle (°)** and use Apply reference or Enter for a manual target.
The request uses radians internally. Selecting a reference alone does not start
an active mode. With **Use Game reference**, the received Game target becomes a
read-only output. On normalized connections, the corresponding Game option also
delegates the permitted behavior/profile relationship; stale, paused or absent
Game input must not be replaced silently by an old manual target.

[![Controller with a manual reference selected and the displayed status inactive and unconfirmed](../../assets/dashboard/31_controller_unlocked.png)](../../assets/dashboard/31_controller_unlocked.png){ data-dashboard-figure="controller-reference" }

*Disposable operational fixture with a synthetic manual reference request. This is a UI example, not acceptance of physical control. Click the image to open the full-resolution PNG.*

**IDLE** is the priority request to return the controller to its inactive state.
Loss of operator presence, freshness or context can revoke authority and require
explicit reconfirmation. Labels such as Assistive/Resistive describe the requested
behavior; firmware ControlMode and actuator position are separate reports.
Follow the [hardware Idle acquisition checklist](../../orchestrator/operation.md#hardware-idle-acquisition)
for a real EXO session. These documentation captures do not perform that protocol.

---

[Guide index](index.md) · [← Previous: 12. Experimental EMG analysis](12_experimental_emg_analysis.md) · [Next: 14. Recording sessions — REC →](14_recording_sessions.md)
