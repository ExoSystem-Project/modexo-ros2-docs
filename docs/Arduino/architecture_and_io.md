---
english_only: true
arduino_reference: true
---

# Architecture & I/O

[Arduino reference](index.md)

## System architecture

The sketch owns a sequential state machine. `EduExo.h` declares configuration,
shared state and function interfaces; the custom library implements sensors,
filters, messages, controllers and motor helpers. The Arduino generates servo
position requests. The servo's internal behavior and mechanical protections
are outside the inspected source.

[![Host applications exchange UDP data with Arduino firmware, which reads sensors and requests servo position.](../assets/arduino/firmware_architecture.svg)](../assets/arduino/firmware_architecture.svg){ .arduino-diagram aria-describedby="firmware_architecture-caption" }

*The host sends commands and receives telemetry over UDP. The Arduino reads sensors and requests servo position pulses across the physical I/O boundary.*
{ #firmware_architecture-caption .arduino-diagram-caption }

| Layer | Responsibility in this reference |
| --- | --- |
| Sensors and actuator | Supply measurements and act on position pulses; electrical/mechanical characteristics require device evidence |
| Arduino sketch | Startup, state transitions, packet handling, shared data and calls into local control |
| EduExo library | Acquisition, conversion, filtering, serialization, virtual dynamics and servo helpers |
| WiFiNINA and UDP | Exchange datagrams; no application-level sender authentication is shown |
| Host / ROS 2 / applications | External acquisition and high-level coordination; not an embedded controller in this sketch |

ROS 2 is the host communication/orchestration layer. A node is a host software
component; a topic is a named stream exchanged between nodes. The Arduino here
receives JSON over UDP rather than participating directly as a ROS 2 node.
The [ROS 2 glossary][glossary] and [Work Plan][work-plan] describe that boundary.
No ROS interface or runtime behavior is changed by this documentation.

## Input/output reference

### Board identity and electrical envelope

The table below combines **source assignments** with the Nano 33 IoT
[manufacturer pinout][board-pinout]. Arduino labels, MCU port names and physical
EXO connector numbers are different identifiers. No EXO harness, connector
numbering, sensor model, circuit diagram or physical polarity was verified.

For a Nano 33 IoT, the manufacturer specifies 3.3 V I/O without 5 V tolerance.
The [board manual, sections 1 and 3.2][board-manual], also identifies A4/A5 as
the I2C bus with pull-ups. The [pinout][board-pinout] lists 7 mA per pin, 46 mA
maximum source current and 65 mA sink current per pin group. These are board
constraints, not measured EXO loads or authorization to connect a motor supply.
The [official product specification][board-product] lists an ADC supporting
8/10/12-bit operation. This sketch does not call `analogReadResolution()` or
`analogReference()`, so its actual ADC configuration is not established by
the supplied application code.

The board manual/product page contain differing IMU part designations across
their content. This reference therefore documents the **supplied driver's
behavior**, without assigning an uninspected physical IMU revision.

### Application pin assignments

Assignments come from [EduExo.h, lines 30–52][pins]; setup comes from
[initializePins()][init], [button handling][buttons] and [motor helpers][motor].
MCU port aliases in the second column come from the manufacturer pinout.

| Function / symbol | Arduino label / SAMD21 port | Direction and signal | Source setup / initial behavior | Interpretation |
| --- | --- | --- | --- | --- |
| Position feedback, `SERVO_PIN_ANALOG` | A3 / PA10 | Analog input | Read with `analogRead()`; no explicit `pinMode()` or pull-up call for this input | ADC value converted to joint degrees; direct and filtered paths coexist |
| Force, `FORCE_PIN` | A7 / PB03 | Analog input | No explicit pin-mode or pull-up call; software offset is 268 counts | Offset-corrected and filtered counts; converted to force/torque for control |
| EMG channel 1, `EMG1_PIN` | A2 / PA11 | Analog input | Explicit `INPUT` | Raw `analogRead()` counts; channel is not an anatomical muscle label |
| EMG channel 2, `EMG2_PIN` | A1 / PB02 | Analog input | Explicit `INPUT` | Same processing as channel 1 |
| Servo command, `SERVO_PIN` | D5 / PA05 | Digital pulse output through Servo | Not attached by `setup()`; attached by an active mode | Pulse width requested in microseconds; actual period/library limits unverified |
| Status LED, `LED_PIN` | D4 / PA07 | Digital output | Explicit `OUTPUT`; blink calls occur around startup and errors; connection paths write HIGH | Source uses HIGH for a connected indication; physical LED polarity unverified |
| Button 1, `BUTTON1_PIN` | D9 / PA20 | Digital input, software active LOW | `INPUT_PULLUP`; stable LOW generates an event after more than 50 ms debounce | Wi-Fi status and telemetry-transmission toggle |
| Button 2, `BUTTON2_PIN` | D8 / PA18 | Digital input, software active LOW | `INPUT_PULLUP`; same debounce behavior | Calls local control deactivation; details in [Embedded safety mechanisms](control.md#embedded-safety-mechanisms) |
| Motor power switch, `MOSFET_PIN` | D2 / PB10 | Digital output only for `version == 1` | `OUTPUT` only for left-arm selection; no explicit initial LOW write | HIGH requested on attach and LOW on detach, conditionally; not used as a power cutoff for `version == 2` |

An initial level is only claimed when explicitly written. A source declaration
or `pinMode()` call is not a measurement of a powered pin. The missing-Wi-Fi-module
loop uses board-defined `PIN_LED`, rather than the application `LED_PIN`; that
alias must be resolved against the selected board core, not assumed to be D4.

### Internal interfaces and signals outside the application table

| Interface | Code / board evidence | Use and limits |
| --- | --- | --- |
| IMU I2C | Supplied driver creates its normal non-UNO-WiFi-Rev2 instance on `Wire`, address `0x6A` | Nano 33 IoT A4/SDA and A5/SCL are shared board I2C signals; keep their documented bus role distinct from general analog inputs |
| Wi-Fi module | WiFiNINA manages the board radio interface | Application UDP is not a UART pin assignment; internal radio wiring belongs to the board design |
| USB serial | `Serial.begin(115200)` | Diagnostic channel; the sketch does not create a `Serial1` protocol on RX/TX |
| Power/reference/ground | Board +3V3, VIN, VUSB, AREF and GND | Rails are not application GPIO. Board VUSB jumper behavior is documented by the manufacturer; actual EXO power distribution is unknown |
| Legacy BLE helpers | Separate, uncalled library helpers contain other pin usage | Their servo pin and built-in LED are not the active UDP sketch's pin map |

The [official product FAQ][board-product] explains the VUSB jumper and A4/A5
pull-ups. No external connector pin order, wire color, shielding, ground-return
design, sensor supply, level shifter, current driver or servo power rail can be
deduced from these GPIO declarations.

### Left/right configuration and comment discrepancies

`version` indexes the two calibration entries below; most pin constants do not
change with it. `maxAngles = {0, 130}` is a lower/upper bound, **not** a pair of
left/right values.

| Parameter | `version = 1`, left | `version = 2`, right, selected | Units / interpretation |
| --- | --- | --- | --- |
| `Poti15` | 962 | 60 | ADC calibration anchor assigned to 15 degrees |
| `Poti90` | 566 | 370 | ADC calibration anchor assigned to 90 degrees |
| `MicroDeg15` | 0 | 2400 | Requested pulse anchor at 15 degrees, microseconds despite the identifier |
| `MicroDeg90` | 0 | 1850 | Requested pulse anchor at 90 degrees, microseconds |
| `Deg15` / `Deg90` | 15 / 90 | 175 / 100 | Alternate degree-output helper data; not the active microsecond path |
| MOSFET branch | Enabled in helpers | Skipped | Source branch selection, not physical power-path evidence |

The zero left-arm pulse anchors do not constitute a usable left-arm actuation
calibration. Merely changing `version` cannot validate that configuration.

| Location / comment | Executable declaration or behavior | Documentation treatment |
| --- | --- | --- |
| Servo output comment names digital pins 3/6 | `SERVO_PIN = 5` | D5 is the active assignment; old pin comments are not wiring evidence |
| Position/EMG comments mention damaged or earlier pins | Current constants are A3, A2 and A1 respectively | Retain comments as history; do not infer a repaired physical channel |
| `T_s` header comment says milliseconds | Sketch computes 0.01 and gate multiplies by 1000 | Use seconds for dynamics; milliseconds for the gate |
| Admittance comment mentions 0.2 degrees | `angle_bound = 0.4` | Describe the 0.4-degree executable comparison |
| UDP/reconnect comments mention Bluetooth | Calls use WiFiUDP | Describe UDP, retaining the original source untouched |

## Signal acquisition and conditioning

[getData()][acquisition] always updates position and force. EMG reads occur when
their transmission bit is selected **or** `CONTROL_MODE == 3`; this does not mean
EMG drives the controller. IMU reads require its transmission bit. Publication
selection and actual measurement freshness are separate properties.

| Signal | Actual processing | Output / availability |
| --- | --- | --- |
| Position | `servoposDeg()` converts ADC to degrees; exponential filter uses alpha = 0.1 and initializes from the first reading | `Enc` is filtered degrees, not raw ADC counts |
| Force | Subtract 268 counts, exponential filter alpha = 0.3, cast filtered result to `int` | `Force` remains counts after offset/filtering; not Newtons |
| EMG1/2 | Direct ADC reads | Counts, without active RMS, rectification, normalization or moving-average processing |
| Acceleration | Supplied driver reads register values and scales by 4/32768 | `IMU.ax/ay/az` in g, per driver implementation |
| Angular velocity | Supplied driver scales register values by 2000/32768 | `IMU.wx/wy/wz` in degrees/s, per driver implementation |
| Actuator status | Stored `CONTROL_MODE` and last software `ControlVal` | A software command/status report, not independent motor feedback |

The position conversion in [servo_sensor.cpp][position] uses the two
calibration anchors for the selected arm.

```text
// Equation (1)
i = version - 1
q_deg = 15 + 75 * (ADC - Poti15[i]) / (Poti90[i] - Poti15[i])

// Right-arm configuration
q_deg = 15 + 75 * (ADC - 60) / 310
```

$$
\begin{array}{rl}
i &= \mathrm{version} - 1\\
q_{\mathrm{deg}} &= 15 + 75\,\frac{\mathrm{ADC} - \mathrm{Poti15}[i]}{\mathrm{Poti90}[i] - \mathrm{Poti15}[i]}\\
q_{\mathrm{deg}} &= 15 + 75\,\frac{\mathrm{ADC} - 60}{310}\quad\text{(right arm)}
\end{array}
\tag{1}
$$

It extrapolates outside the calibration anchors; it does not clamp the measured
angle. The [encoder filter][encoder-filter] acts on degrees. Direct position
reads for activation/impedance bypass that filter. The [force filter][force-filter]
retains floating-point history but publishes an integer; negative values are
possible after offset removal. Calibration accuracy, sensor polarity, ADC
resolution/reference and physiological EMG meaning remain unmeasured.

The [supplied IMU driver][imu-driver] configures nominal 104 Hz acquisition,
4 g acceleration and 2000 degrees/s gyro ranges. [IMURead()][imu-read] updates
each vector only when the corresponding availability check passes; otherwise
the previous vector remains, initially zero from global initialization. A failed
register read can produce NaN in the driver; the wrapper does not check the
read function's success return. No per-vector acquisition timestamp/validity is
transmitted. This differs from the older November source's zero-substitution
description; historical behavior must not be copied into this reference.

[work-plan]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/docs/Exos/Work_plan.md
[glossary]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/docs/ROS2/ros2_glossary.md
[buttons]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/ArduinoCode/ArduinoCode.ino#L164
[pins]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/EduExo.h#L30
[init]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/helpers/initializePins.cpp#L2
[motor]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/motor/motorfunctions.cpp#L22
[acquisition]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/sensors/getData.cpp#L7
[position]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/sensors/servo_sensor.cpp#L7
[encoder-filter]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/filters/expFilterEncoder.cpp#L3
[force-filter]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/filters/expFilterForce.cpp#L3
[imu-driver]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/Arduino_LSM6DS3/src/LSM6DS3.cpp#L42
[imu-read]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/sensors/IMURead.cpp#L5
[board-manual]: https://docs.arduino.cc/resources/datasheets/ABX00027-datasheet.pdf
[board-pinout]: https://content.arduino.cc/assets/Pinout-NANO33IoT_latest.pdf
[board-product]: https://store.arduino.cc/products/arduino-nano-33-iot
