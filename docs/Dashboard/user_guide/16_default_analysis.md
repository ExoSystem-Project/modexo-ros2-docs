---
english_only: true
dashboard_guide: true
---

# 16. Default Analysis

[Guide index](index.md) · [← Previous: 15. Importing recordings for analysis](15_importing_recordings.md) · [Next: 17. Advanced Analysis and Game replay →](17_advanced_analysis_and_game_replay.md)

After selecting the session, choose **Default Analysis** and Run analysis. The
service loads the accepted tables and calculates static figures, recorded-signal
statistics and timing quality. Scroll within the analysis area/page to see the
remaining figures and recorded Game data. This guide's results were calculated
by that real service from an authored synthetic ZIP.

[![Default Analysis static plots computed from the synthetic session](../../assets/dashboard/34_default_analysis.png)](../../assets/dashboard/34_default_analysis.png)

*Actual trusted analysis service, synthetic-guide session: 1501 telemetry samples spanning 60 s at 25 Hz. No measured participant data. Click the image to open the full-resolution PNG.*

[![Recorded-signal and timing-quality statistics calculated by Default Analysis](../../assets/dashboard/35_default_statistics.png)](../../assets/dashboard/35_default_statistics.png){ data-dashboard-figure="default-analysis-statistics" }

*Actual service output for the synthetic ZIP. Reported values describe the generated table, not a physical sensor or a clinical outcome. Click the image to open the full-resolution PNG.*

Statistics include valid/missing counts, availability percentage, minimum,
maximum, range, mean, median, sample standard deviation and RMS. Read their
units and valid coverage together. Timing quality includes duration, observed
rate, intervals, duplicate times and detected gaps. An empty field or NaN is
not a zero result.

The offline timeline uses PC recorder reception time. Independent device clocks
are not assumed synchronized. Game/EXO association requires the relevant packet
identity/reference metadata; shared placement on a host-time plot alone does
not establish hardware synchronization. Raw force remains counts unless an
upstream calibrated quantity is actually present.

Use **Open analysis** for a larger independent view. **Download analysis (.zip)**
exports the available computed analysis package; it does not export a new live
recording. The archive download was exercised with the synthetic dataset.
For interactive channel/interval inspection and Game replay, continue below.

---

[Guide index](index.md) · [← Previous: 15. Importing recordings for analysis](15_importing_recordings.md) · [Next: 17. Advanced Analysis and Game replay →](17_advanced_analysis_and_game_replay.md)
