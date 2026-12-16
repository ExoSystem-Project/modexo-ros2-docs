---
english_only: true
---

# 12. Laboratory — Deprecated

> **Deprecated:** Laboratory remains available in this version and will be
> removed in a future release. Session recording is moving to the Dashboard.
> This chapter describes the legacy RC1 interface so that its remaining buttons
> can be recognized. Deprecation is documented here; the current player does not
> display this notice itself.

The [Dashboard recording chapter](../../Dashboard/user_guide/14_recording_sessions.md)
describes the replacement workflow and its end-to-end test on a local
candidate with simulated exoskeleton input.

## Where it appears

RC1 still has Laboratory in the main menu, the Game pause menu and the shared
configuration rail. Recording-related shortcuts can also appear in results,
and the HUD still shows REC. These controls have not been hidden or edited out
of the guide's screenshots.

[![Legacy Laboratory Acquisition page, Ready to record, with all counters at zero](../../assets/game/12_laboratory.png)](../../assets/game/12_laboratory.png)

*Laboratory as shipped in RC1. No recording has been started.*

## Selection and recording controls

The **Acquisition** page groups the recording profile/mode, optional session
metadata, data channels and action buttons. **Exo data** and **Game data** each
have an enable checkbox, expandable contents, a selected count and **All**.
Selection controls what is stored; it does not disable the input driving Mac.

[![Expanded Exo data selection with Received and Not received availability labels](../../assets/game/12_data_selection.png)](../../assets/game/12_data_selection.png)

*Selected fields and received values are separate. A selected
checkbox is not proof that that measurement is available.*

The legacy actions are **Start recording**, **Pause REC / Resume REC** when
applicable, **Stop recording** and **Add marker**. Recorder status and elapsed,
active, received-message, persisted-record and writer-drop counters describe the
recording, not the Game's flight progression. A stale status is not a confirmed
recording state. Trial pause and recording pause are separate operations.

These controls are described for recognition only. The guide capture session
kept REC off, left the counters at zero and did not verify recording, pause,
resume, export or file integrity. Opening Laboratory never serves as evidence
that a recording has started.

## Moving to Dashboard-only recording

Until the
planned Game removal is implemented, RC1 still contains its legacy controls;
the migration decision does not change those existing binaries.

[Previous: Results and evaluation](11_results_and_evaluation.md) · [Next: Connection and troubleshooting](13_connection_and_troubleshooting.md)
