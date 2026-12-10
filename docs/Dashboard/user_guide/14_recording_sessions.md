---
english_only: true
dashboard_guide: true
---

# 14. Recording sessions — REC

[Guide index](index.md) · [← Previous: 13. Operator and exoskeleton control](13_operator_and_exoskeleton_control.md) · [Next: 15. Importing recordings for analysis →](15_importing_recordings.md)

> Recording sessions through the Dashboard has not yet been tested and may not work on the current version.

The **Recording Options** card exposes the intended session recording controls.
Add it from Edit Dashboard if it is absent from the saved profile. Its data
selection distinguishes exoskeleton data and Game data; inspect the selection
before any future recording test. A partial selection is not complete acquisition.

[![Inactive Recording card with data selection and REC control](../../assets/dashboard/32_recording_inactive.png)](../../assets/dashboard/32_recording_inactive.png){ data-dashboard-figure="recording-inactive" }

*Disposable operational fixture with recording status IDLE. REC was not clicked and no recording was created. Click the image to open the full-resolution PNG.*

The current interface provides **REC**, an intended recording timer/status and
**STOP** for an active session. According to the implementation, an accepted
start is meant to create a recording owned by the operator; stopping is meant
to finalize it and prepare an export/download job. Pending, completion and failure
messages are intended to distinguish the steps. These descriptions document the
existing controls and intended behavior; this guide does not establish that the
Dashboard recording or download path works in this version.

Opening the Dashboard, selecting fields, starting full acquisition or preparing
this documentation does not implicitly start REC. Recording acceptance remains
a separate future test. The next chapters use a ZIP authored directly from
synthetic tables; it was not recorded through these controls.

---

[Guide index](index.md) · [← Previous: 13. Operator and exoskeleton control](13_operator_and_exoskeleton_control.md) · [Next: 15. Importing recordings for analysis →](15_importing_recordings.md)
