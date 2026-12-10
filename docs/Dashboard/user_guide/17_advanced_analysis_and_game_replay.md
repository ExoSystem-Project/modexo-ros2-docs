---
english_only: true
dashboard_guide: true
---

# 17. Advanced Analysis and Game replay

[Guide index](index.md) · [← Previous: 16. Default Analysis](16_default_analysis.md) · [Next: 18. Settings and troubleshooting →](18_settings_and_troubleshooting.md)

Choose **Advanced Analysis**, then Run analysis for the selected session. Expand
Exoskeleton data or Recorded Game data to choose channels. Clear a checkbox to
hide a trace; only recorded, available channels can be selected. Adjust the
interval controls to focus on a time range. Plot toolbar controls provide pan,
zoom-to-rectangle and restoration of the view; their effect is local to the
analysis view.

[![Advanced Analysis with interactive plots and Game Replay disabled](../../assets/dashboard/36_advanced_analysis.png)](../../assets/dashboard/36_advanced_analysis.png){ data-dashboard-figure="advanced-analysis-interval" }

*Real analysis service and authored synthetic ZIP. Signal charts use the full analysis area while replay is disabled. Click the image to open the full-resolution PNG.*

Enable **Game Replay** to show the recorded Game view beside the signals.
Playback uses the session's object geometry, sprites, camera data and timeline;
it is a review of supplied data, not a new Unity simulation or live Game input.
Choose a run when the archive contains several. Use Play/Pause, speed and seek
controls to inspect a point while keeping the plots in context. Disabling replay
returns the width to the charts.

[![Advanced Analysis with Game Replay enabled beside the signal plots](../../assets/dashboard/37_advanced_game_replay.png)](../../assets/dashboard/37_advanced_game_replay.png){ data-dashboard-figure="advanced-game-replay" }

*Real service rendering authored synthetic object poses using the existing Game sprites. The archive contains illustrative geometry, not a captured player session. Click the image to open the full-resolution PNG.*

If Game samples or required geometry are absent, the service displays that
limitation and continues signal analysis. It must not synthesize missing Game
geometry and present it as recorded evidence.

[![Independent expanded Advanced Analysis view opened from the Dashboard](../../assets/dashboard/38_expanded_analysis.png)](../../assets/dashboard/38_expanded_analysis.png)

*Real service; separate view over the same synthetic dataset. The expanded window has its own interactive selection. Click the image to open the full-resolution PNG.*

**Open analysis** creates an independent expanded view; changing its channel
selection need not change another view. **Download analysis (.zip)** exports the
analysis package for the selected view. The capture session checked channel
selection, interval/zoom controls, replay on/off, Play/Pause, expanded viewing
and analysis export. These checks do not validate recording through REC.

---

[Guide index](index.md) · [← Previous: 16. Default Analysis](16_default_analysis.md) · [Next: 18. Settings and troubleshooting →](18_settings_and_troubleshooting.md)
