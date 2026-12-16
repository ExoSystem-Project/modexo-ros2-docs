---
english_only: true
dashboard_guide: true
---

# 14. Recording sessions — REC

[Guide index](index.md) · [← Previous: 13. Operator and exoskeleton control](13_operator_and_exoskeleton_control.md) · [Next: 15. Importing recordings for analysis →](15_importing_recordings.md)

Dashboard recording passed end-to-end testing on the corrected local candidate
on 14 December 2026. The test ran on one PC with simulated exoskeleton packets
and the real ROS 2 Jazzy, Dashboard, recorder and Unity Game components.
Physical exoskeleton, two-PC and installed-release acceptance remain pending.

Add the **Recording** card from **Edit Dashboard** if it is absent from your
profile. Sign in as a local operator and check that the source is available.
Under **Recording sources**, select **Exo data**, **Game data**, or both.
This selection controls what the session stores. Starting acquisition and
selecting data leave REC idle until you explicitly start it.

[![Inactive Recording card with data selection and REC control](../../assets/dashboard/32_recording_inactive.png)](../../assets/dashboard/32_recording_inactive.png){ data-dashboard-figure="recording-inactive" }

*Recording card at IDLE in the guide's illustrative fixture. Click the image to open the full-resolution PNG.*

## Record and download a session

1. Select **REC** and wait for the **Recording** status. If prompted to restart
   the Game, choose **Restart and record** or **Record partial session** to
   continue from the current point.
2. Select **STOP** in the Dashboard. A Dashboard-owned recording can span
   multiple Game trials. Wait for **Recording finalized** and keep the
   Orchestrator–Dashboard connection open while the ZIP is prepared and transferred.
3. Check that the ZIP appears in the browser's downloads. If you cancel the
   download, use **Download ZIP** to retrieve the same export.
4. Open the ZIP in [Default or Advanced Analysis](15_importing_recordings.md)
   and confirm the session and selected channels.

If the Dashboard backend loses ownership of an active session, the recorder
finalizes it as incomplete. The Dashboard shows **Incomplete recording** and the
session is ineligible for ZIP export.

## What the test verified

The test verified Exo-only, Game-only and combined sessions, including
finalization, matching ZIP exports and import of a recorded combined ZIP in
both analysis profiles. The analysis used a 512 MiB table budget and writable
Jupyter runtime directories. Across 13 complete recordings, the recorder
reported zero internal queue drops. Two runs had 37 missing input sequence IDs
in total. Mean Game frame rates with REC were 59.87 FPS at 720p and 59.86 FPS
at 1080p in the measured runs. See the [end-to-end test report (project access required)](https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/ebcffce5458bf50bd2edb5e3f149626576e953ac/docs/ROS2/simulated_recording_e2e_test_report_20261214.md)
for the candidate configuration, integrity checks and recovery scenarios.

---

[Guide index](index.md) · [← Previous: 13. Operator and exoskeleton control](13_operator_and_exoskeleton_control.md) · [Next: 15. Importing recordings for analysis →](15_importing_recordings.md)
