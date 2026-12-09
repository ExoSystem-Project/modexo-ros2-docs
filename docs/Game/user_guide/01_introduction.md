---
english_only: true
---

# 1. Getting to know ModExo

ModExo is a landscape 2D flight game. Mac, an inventor with a jetpack and an arm
exoskeleton, stays near a fixed horizontal position while the route moves from
right to left. Raising and lowering the input angle changes his height. Coin
trails make the desired movement visible across a stylized Munich skyline.

[![Mac flying along a coin route above the Munich scenery](../../assets/game/01_game_overview.png)](../../assets/game/01_game_overview.png)

*Actual Game flight with synthetic input. The upper and lower bars
remain visible while the route scrolls.*

## What is available

| Area | Implemented capability |
|---|---|
| Game | Vertical flight, coin routes, blackbird obstacles, assisted landing and rest. |
| Debug | Live input inspection, free movement and configurable trajectory trials. |
| Configuration | Comfortable angle calibration, six exercise types, series and saved profiles. |
| Feedback | Measured angle, target reference, telemetry, coins, impacts and battery display. |
| Evaluation | Session summary, stars, collection, path precision and reference/actual trace. |
| Preferences | Four interface languages, arm appearance and fullscreen/window switching. |

Game and Debug share configuration tools. Use Game for the complete flight and
rest cycle; use Debug to inspect input or work with exercises more directly.

## What the prototype does not promise

The battery is currently always full: it does not estimate fatigue or drain during
flight. Art and progression are still prototype choices. Future World Bible ideas
are not automatically available features. Desktop 60 FPS is a development target,
not a performance measurement from this guide.

The default player receives EXO-style input through ROS. A synthetic source can
drive the same input path for a demonstration. Connecting to a source, choosing a
behavior or seeing a colored indicator does not establish physical actuation.

Laboratory is still present in RC1, but is [deprecated](12_laboratory_deprecated.md).
Session recording is moving to the Dashboard.

[Previous: Index](index.md) · [Next: Menu and navigation](02_menu_and_navigation.md)
