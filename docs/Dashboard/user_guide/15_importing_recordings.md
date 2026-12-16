---
english_only: true
dashboard_guide: true
---

# 15. Importing recordings for analysis

[Guide index](index.md) · [← Previous: 14. Recording sessions — REC](14_recording_sessions.md) · [Next: 16. Default Analysis →](16_default_analysis.md)

Postprocessing reads exported session ZIPs independently of live acquisition.
It requires local operator authentication and the separate analysis service.
Open Default Analysis or Advanced Analysis, then drop a ZIP or use **Select file**.
The current upload limit is 512 MiB; expanded-content and table-memory limits
also apply. Uploaded files are data, not permission to execute bundled code.

Validation checks supported metadata/tables, safe member paths and archive bounds.
Where a recording manifest is present, its indexed sizes and SHA-256 values are
checked. A legacy archive without checksums is explicitly identified; a finalized
marker and valid session identity still matter. A damaged, incomplete or ambiguous
ZIP should be corrected at its source, not renamed to bypass validation.

[![Postprocessing with the synthetic ZIP validated and its session selection available](../../assets/dashboard/33_postprocessing_import.png)](../../assets/dashboard/33_postprocessing_import.png){ data-dashboard-figure="import-validated-zip" }

*Authored checksummed synthetic archive with two sessions, 25 Hz telemetry, Game samples/events and object geometry. No personal recording or Dashboard REC was used. Click the image to open the full-resolution PNG.*

The separate end-to-end recording test also imported a combined Exo and Game
ZIP captured using Dashboard REC and completed both analysis profiles. See
[chapter 14](14_recording_sessions.md) for the tested configuration.

Choose a **Recording session**, then the Default/Advanced profile and **Run
analysis**. The steps show load, validate, preprocess, analysis, visualization
and Game processing where applicable. Open Analysis Overview/Technical details
for integrity, available channels, timing context and errors. Select the other
session to analyze it explicitly; a multi-session ZIP is not one continuous run.

The service computes results in its trusted local analysis workspace. **New
analysis** starts a new dataset workflow; importing another recording replaces
the selected input. Missing channels remain missing. An offline analysis can be
available while the live telemetry source is disconnected.

---

[Guide index](index.md) · [← Previous: 14. Recording sessions — REC](14_recording_sessions.md) · [Next: 16. Default Analysis →](16_default_analysis.md)
