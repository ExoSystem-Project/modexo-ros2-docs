---
english_only: true
---

# 4. The session cycle

A session follows a visible sequence: wait for input, launch, follow the route,
land, rest and launch again. The selected profile determines the exercises and
series; the default demonstration contains three series.

## Coins and obstacles

Coins describe the desired trajectory in height and time. Each collected coin
in the current normalized profiles is worth **one point**, including Idle,
Assistive and Resistive profiles. Blackbirds appear when **Enemies** is enabled
in the profile's game options.

[![Coin trail and an approaching blackbird during a Game flight](../../assets/game/04_coins_and_obstacles.png)](../../assets/game/04_coins_and_obstacles.png)

*The route makes upcoming movement visible. This is a synthetic session.*

An accepted impact pushes Mac down, then recovers the displacement. The prototype
uses about 0.6 s for recovery and 1 s of protection against repeated hits. The
impact counter records accepted hits, including when there are no collected
coins to deduct immediately.

For exercise profiles, the summary applies a three-coin penalty per accepted
impact, capped at the collected reward. The final balance cannot become negative.
The collection counter during play and the final balance are therefore different
values. [Results](11_results_and_evaluation.md) explains the calculation.

## Landing, battery and rest

[![Mac resting on an intermediate platform with a rest countdown](../../assets/game/04_rest.png)](../../assets/game/04_rest.png)

*Assisted landing leads into a rest interval before the next series.*

At a platform, Game assists the landing and collects the battery pickup. Rest
currently lasts **three seconds**. After rest, lower and raise the input again.
The route does not treat motion during rest as a queued launch.

The battery icon remains full in this prototype. It is not a measurement of
muscle fatigue, physical device charge or clinical readiness. The displayed
trajectory duration includes approach and landing but excludes rest and waiting
for a launch, so wall-clock session time is longer.

## Pause, completion and repetition

Pause stops progression while the input connection can continue receiving. Lost
input also holds the session; it does not count as a successful completed flight.
After the final series, the game opens a result summary. **Repeat** starts a new
attempt; **Configure** returns to the workshop. Stopping early keeps a partial
result rather than presenting a completed-session award.

Debug differs here: trajectory trials continue between series without the Game
rest/gesture cycle. See [Debug mode](09_debug_mode.md).

[Previous: How to play](03_how_to_play.md) · [Next: Understanding the HUD](05_hud.md)
