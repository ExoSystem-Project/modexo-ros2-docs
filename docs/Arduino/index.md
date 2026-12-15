---
english_only: true
arduino_reference: true
---

# Arduino Reference

## Chapters

| Page | Focus |
| --- | --- |
| [Architecture & I/O](architecture_and_io.md) | Device boundaries, pin assignments, sensors and units. |
| [Firmware Execution](firmware_execution.md) | Startup, state transitions and cooperative timing. |
| [Communication Protocol](communication_protocol.md) | UDP framing, command fields, telemetry and acknowledgements. |
| [Control](control.md) | Active signal paths, virtual dynamics, servo requests and deactivation. |
| [Evidence & Limits](evidence_and_limits.md) | Provenance, static findings and physical validation boundaries. |

## Source identity

This reference describes the EduExo Arduino source received on **10 December
2026 (Europe/Berlin)**. It is intended for engineers reading or maintaining
the system. The archive establishes the received source identity. The technical
reference uses static source inspection, manufacturer documentation and
analytical calculations. Source links are pinned to the development revision
and require project access.

The [current I/O table](architecture_and_io.md#application-pin-assignments)
includes the 15 December replacement board. It lists EMG1 on A1, EMG2 on A2,
servo command on D3 and position feedback on A3.

The source is [updated_arduino_code_20261210][snapshot], imported from the local
`UpdatedArduinoCode.zip`. Its [manifest][manifest] records 1,464 public source
files and 26 supplied library directories. All 1,567 imported file payloads
were preserved; 103 credential/archive/cache files remain local and ignored.
Their contents, hashes and sizes are excluded from public metadata.

| Source identity | Value |
| --- | --- |
| Sketch | `ArduinoCode/ArduinoCode.ino` |
| Sketch SHA-256 | `81e84131bdb4d27bc195117d8c57c2d1dce64402b47080454d57a31a49a8314f` |
| Device-selection variable | `version = 2`, labelled right arm in the sketch |
| Board family in project history | Arduino Nano 33 IoT; physical board/revision not inspected |
| Previous JSON snapshot | `Arduino/EduExoCode_Demo03122026/`, retained |
| Older snapshot | `Arduino/ArduinoCode_old/`, retained |

Compared with the previous JSON snapshot, 1,460 public source files match and
four differ: the sketch, `EduExo.h`, `AdmittanceController.cpp` and
`ImpedanceController.cpp`. The earlier protocol PDF remains in the previous
snapshot. The November audit and earlier physical results do not establish
acceptance of this source. See the [import report][daily].

### Dependencies and build identity

| Dependency | Supplied evidence | Boundary |
| --- | --- | --- |
| EduExo | Custom library 1.0 | Main sensor, message, motor and controller implementation |
| WiFiNINA | 2.0.1 | Used by the UDP/Wi-Fi path |
| Arduino_LSM6DS3 | 1.0.3 | Supplied IMU implementation inspected below |
| ArduinoBLE | 2.0.1 | Included header and legacy helpers; no active BLE session shown |
| ArduinoJson | Header comment names 6.21.5 | Included but no `ArduinoJson/` library directory supplied; installed selection unverified |
| Servo, SAMD board core, compiler/IDE | Not established by this archive | Pulse timing, Servo copy semantics and actual build selection require the original environment |

The manifest lists all other supplied libraries. Their presence does not mean
they are called. No dependency was installed or updated for this reference.

[snapshot]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/README.md
[manifest]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/source_manifest.json
[daily]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/docs/daily_reports/daily_report_20261210.md
