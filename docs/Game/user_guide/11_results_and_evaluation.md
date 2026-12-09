---
english_only: true
---

# 11. Results and evaluation

> **Scoring is provisional in this version.** The current metrics can give an unfair picture of player performance. Treat scores, stars, and precision as provisional results. The evaluation will be revised in a future version.

At the end of a flight, the summary distinguishes collected coins, impacts,
final coin balance, path precision, score and stars. They answer different
questions; a completed flight does not imply perfect tracking.

[![Completed synthetic flight summary with stars, coin balance and score metrics](../../assets/game/11_completed_results.png)](../../assets/game/11_completed_results.png)

*Result computed by the player from an actual synthetic run. These
values are an example, not a target or physical performance assessment.*

## Read the metrics

| Metric | Interpretation |
|---|---|
| Collection | Collected / available coins, also expressed as a percentage. |
| Path precision | Tracking score derived from the time-weighted normalized height error and the configured error tolerance. |
| Score / 100 | Equal-weight average of path precision and collection percentage. |
| Impacts | Accepted blackbird hits used in the coin penalty. |
| Final balance | Collected reward minus the impact discount, capped so the balance cannot be negative. |
| Stars | Completed-run score classification against the profile's thresholds. |

With the current normalized profiles, each coin contributes one point. The
default penalty is three coins per accepted impact. The default star thresholds
are 60 for two stars and 85 for three; a completed attempt below the two-star
threshold gets one star. Profiles can configure the thresholds in
**Advanced / scoring**.

Path precision uses normalized game-height error, not a clinical metric. An
additional arm error, when available, uses radians and is reported separately.
Approach and landing are not ordinary scored trajectory windows. The detailed
Results page displays unavailable precision as a dash when there is no valid
tracking time; a summary value without tracking time is not a meaningful measurement.

## Review the trace

[![Results page with measured metrics and the actual trajectory trace](../../assets/game/11_results_graph.png)](../../assets/game/11_results_graph.png)

*Results page for the captured completed flight. The trace is from
that attempt, not a replacement drawn for the documentation.*

Open **Configure → Results** for the most recent attempt. Compare the planned
trajectory with the actual trace, then inspect per-series details by scrolling
the metrics. The source and run ID identify the attempt. The result belongs to
the plan that was run, even if a different profile is being edited afterward.

Choose **Repeat** for a fresh attempt, **Configure** to review the recipe or
**Main menu** to leave. Existing recording-related buttons are
[deprecated](12_laboratory_deprecated.md).

## Interrupted attempts

[![Results after Stop trial, with a shortened actual trace and no star award](../../assets/game/11_partial_results.png)](../../assets/game/11_partial_results.png)

*Results after Stop trial: a shortened trace and no completed-run
star award. RC1's detailed page does not include an explicit partial-result heading.*

**Stop trial** preserves a partial result. Partial attempts have no completed-run
star award. Check how the attempt ended and its valid tracking duration when
interpreting their metrics. Trial result snapshots are distinct from an explicitly
started ROS recording: a saved result does not imply REC was active.

[Previous: Exoskeleton behaviors](10_exoskeleton_behaviors.md) · [Next: Laboratory — Deprecated](12_laboratory_deprecated.md)
