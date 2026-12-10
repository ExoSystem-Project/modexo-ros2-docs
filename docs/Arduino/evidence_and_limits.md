---
english_only: true
arduino_reference: true
---

# Evidence & Limits

[Arduino reference](index.md)

## Source evidence and review priorities

Evidence in this reference is labelled by origin: executable source facts,
manufacturer board constraints, analytical consequences or unverified physical
behavior. Priorities below express potential deployment impact and a future
review order. They do not authorize a firmware change or report an incident.

| ID / priority | Evidence and potential impact | Confidence / future recommendation |
| --- | --- | --- |
| R1 / High | Numeric-fault handling can skip output without detaching while valid packets renew receipt; [admittance](control.md#active-admittance-controller) and [timing](control.md#timing-and-numerical-behavior) | Confirmed missing active finite-state response; physical consequence unverified. Specify fault propagation, output behavior and reset policy before a separate implementation |
| R2 / High | Local/remote stops do not latch; a pending new activation can follow local deactivation; [Embedded safety mechanisms](control.md#embedded-safety-mechanisms) | Confirmed execution order. Define required re-arm/authority behavior and test it offline before actuation |
| R3 / High | Cooperative timeout and direct/stored signal mixture do not establish a bounded response time or common sample age; [Timing and numerical behavior](control.md#timing-and-numerical-behavior) | Confirmed structure, latency unmeasured. Establish timing, freshness and blocking-call budgets with the original build/device |
| R4 / High | IMU failure can be overwritten by later startup state; radio absence loops forever; [execution](firmware_execution.md) and [deactivation](control.md#embedded-safety-mechanisms) | Confirmed source branches. Define startup interlocks and recovery independently of successful connection text |
| R5 / High | UDP sender changes reply routing before JSON validation; no peer identity/session reset; [Communication Protocol](communication_protocol.md#incoming-command-types) | Confirmed source trust boundary. Specify sender ownership, counter resynchronization and network assumptions |
| R6 / High | Pulse extrapolation, zero left anchors, hardware stop/power/current limits and actual wiring are not validated; [I/O](architecture_and_io.md#inputoutput-reference) and [servo actuation](control.md#servo-actuation-and-output-updates) | Confirmed source constants and missing physical evidence. Obtain wiring, actuator and exact Servo/core context before any build/actuation acceptance |
| R7 / Medium | Fixed half-step dynamics, position deadband, output gate and uncalled alternative can be mistaken for different behavior; [control implementation](control.md#active-admittance-controller) | Confirmed source equations. Validate intended discrete dynamics and mode-change behavior without silently enabling the alternative |
| R8 / Medium | IMU availability/failure can retain stale values or propagate NaN without per-vector age; [Signal acquisition and conditioning](architecture_and_io.md#signal-acquisition-and-conditioning) | Confirmed driver/wrapper behavior. Define validity/freshness semantics separately from group presence |

## Documentation checks and preservation

The [documentation verification record](../assets/arduino/firmware_documentation_verification_20261210.json)
records checks performed for this increment: source hashes and ZIP payload
equality, previous references, unrelated user changes, I/O/constant references,
equation calculations, source line anchors, indexes and figure rendering.
That record describes the original documentation increment. The figures
are derived from its source inspection. The impedance and admittance SVGs
were rendered from editable JSON with Control Blocks 1.0.0
(`academic-control-v1`). The architecture, state machine, mode routing and
deactivation SVGs were rendered from editable JSON with Pipeline Atlas 1.0.0
(`pipeline-atlas-v1`).

No C++ behavior test, original-toolchain build, flashed-image readback, ROS
session, Dashboard/Unity session, acquisition, recording, calibration or
actuation was run. No host protocol compatibility or physical/clinical safety
acceptance is inferred from those checks.

## Scenarios for a separate authorized validation increment

These are coverage requirements, not commands to execute against the EXO.

| Area | Scenarios to establish later | Required evidence |
| --- | --- | --- |
| Build identity | Exact board/revision, core, Servo, ArduinoJson, compiler flags and selected libraries | Reproducible environment and compiled-image identity |
| Protocol | Invalid JSON/types/ranges, 511/512-byte boundaries, partial packets, duplicate/old/wrapped IDs, host restart and sender change | Offline parser/transport evidence before any device injection |
| Stops and freshness | Button/remote stop, pending activation, silence, invalid-only traffic, repeated type 4, Wi-Fi loss and blocked calls | Explicit re-arm policy and measured response times; distinguish request from actual output |
| Dynamics | Mode changes, sign/units, exact deadzone boundaries, gain +/-0.05, assistance/resistance, saturation and non-finite states | Offline numerical/source-level validation with the selected active function |
| I/O and sensors | Board/harness identity, rails, sensor polarity/scale, ADC settings, IMU absent/stale/read failure | Schematic and qualified electrical/sensor measurements |
| Actuator | Requested versus generated pulses, first attach, detach, both arm configurations, physical limits/power isolation | Staged hardware acceptance after preceding prerequisites, separately authorized |
| Host integration | Current JSON consumer contracts, full six-group availability/freshness and source identity | New session evidence; historical reception is not reused as current acceptance |

Any later hardware guidance must follow the [full acquisition protocol][full-acquisition],
with both terminals, Idle/Send=63, all requested/received groups, unavailable
values, freshness and dedicated IMU evidence. REC is a separate explicit action.
No hardware commands are supplied or initiated by this document.

## Reference sources

Development-repository links are pinned to the reference commit. Line anchors
identify the inspected source snapshot. Manufacturer
and ArduinoJson references were consulted on 10 December 2026; they describe
board/API constraints, not the installed build.

- [Imported source and provenance][snapshot]; [public source manifest][manifest].
- [Architecture and embedded-safety Work Plan][work-plan]; [ROS 2 glossary][glossary].
- [Arduino Nano 33 IoT board manual][board-manual], especially sections 1, 3.2 and 5.2.
- [Arduino Nano 33 IoT pinout][board-pinout], page 1; [official product specification and FAQ][board-product].
- [ArduinoJson v6 deserialization][json-deserialize], [type checks][json-is] and [serialization][json-serialize].

[snapshot]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/README.md
[manifest]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/source_manifest.json
[work-plan]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/docs/Exos/Work_plan.md
[glossary]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/docs/ROS2/ros2_glossary.md
[full-acquisition]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/docs/ROS2/full_acquisition_protocol.md
[board-manual]: https://docs.arduino.cc/resources/datasheets/ABX00027-datasheet.pdf
[board-pinout]: https://content.arduino.cc/assets/Pinout-NANO33IoT_latest.pdf
[board-product]: https://store.arduino.cc/products/arduino-nano-33-iot
[json-deserialize]: https://arduinojson.org/v6/api/json/deserializejson/
[json-is]: https://arduinojson.org/v6/api/jsonvariant/is/
[json-serialize]: https://arduinojson.org/v6/api/json/serializejson/
