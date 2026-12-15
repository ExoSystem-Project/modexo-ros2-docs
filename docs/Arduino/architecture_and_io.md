---
english_only: true
arduino_reference: true
arduino_pinout: true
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

The right-arm Nano 33 IoT (`version = 2`) was last replaced on
**15 December 2026**. The table shows the replacement board's wiring and
matching PlatformIO build. Arduino pin labels and SAMD21 port names
identify the same signals on the board.
[Arduino pinout][board-pinout]

| Arduino pin / SAMD21 | Firmware function | Configuration and evidence |
| --- | --- | --- |
| <span class="pin-label pin-label--analog">A1</span> `PB02` | EMG1 · analog input (`EMG1_PIN`) | Explicit `INPUT`, raw ADC counts. |
| <span class="pin-label pin-label--analog">A2</span> `PA11` <span class="pin-label pin-label--pwm">PWM</span> | EMG2 · analog input (`EMG2_PIN`) | Explicit `INPUT`, raw ADC counts. The EMG channel numbers identify inputs. Muscle assignment requires separate confirmation. |
| <span class="pin-label pin-label--analog">A3</span> `PA10` <span class="pin-label pin-label--pwm">PWM</span> | Servo position feedback · analog input (`SERVO_PIN_ANALOG`) | The firmware converts ADC readings to joint degrees. It uses direct and filtered paths with no explicit `pinMode()`. |
| <span class="pin-label pin-label--i2c">A4 / SDA</span> `PB08` | Onboard IMU · I²C data | Shared board bus carrying accelerometer and gyroscope data. |
| <span class="pin-label pin-label--i2c">A5 / SCL</span> `PB09` <span class="pin-label pin-label--pwm">PWM</span> | Onboard IMU · I²C clock | Clock for the same shared bus. |
| <span class="pin-label pin-label--analog">A7</span> `PB03` | Force sensor · analog input (`FORCE_PIN`) | The firmware subtracts a 268-count offset, filters the reading and converts it to force or torque for control. It reads the pin with no explicit `pinMode()`. |
| <span class="pin-label pin-label--digital">D2</span> `PB10` <span class="pin-label pin-label--pwm">PWM</span> | Motor power switch · left arm only (`MOSFET_PIN`) | Configured as `OUTPUT` only in `version = 1`. The helpers conditionally request HIGH on attach and LOW on detach. There is no explicit initial LOW write. |
| <span class="pin-label pin-label--digital">D3</span> `PB11` <span class="pin-label pin-label--pwm">PWM</span> | Servo command · digital pulse output (`SERVO_PIN`) | An active mode attaches the servo. The firmware requests pulse widths in microseconds through `Servo.writeMicroseconds()`. |
| <span class="pin-label pin-label--digital">D4</span> `PA07` | Status LED · digital output (`LED_PIN`) | Explicit `OUTPUT`. Blinks during startup and errors, and the connection path requests HIGH. Physical LED polarity remains unverified. |
| <span class="pin-label pin-label--digital">D5</span> `PA05` <span class="pin-label pin-label--pwm">PWM</span> | Unassigned in the replacement build | Servo command in the 10 December source snapshot. |
| <span class="pin-label pin-label--digital">D8</span> `PA18` | Button 2 · digital input (`BUTTON2_PIN`) | `INPUT_PULLUP`. A stable LOW triggers local control deactivation after more than 50 ms. See [Embedded safety mechanisms](control.md#embedded-safety-mechanisms). |
| <span class="pin-label pin-label--digital">D9</span> `PA20` <span class="pin-label pin-label--pwm">PWM</span> | Button 1 · digital input (`BUTTON1_PIN`) | `INPUT_PULLUP`. A stable LOW after more than 50 ms checks Wi-Fi status and toggles telemetry transmission. |
| <span class="pin-label pin-label--digital">D13</span> `PA17` | Onboard LED · Wi-Fi fault (`PIN_LED`) | The missing-module loop attempts to blink the onboard LED. The installed Nano 33 IoT core resolves `PIN_LED` to D13. The replacement application setup explicitly configures the D4 status LED as output. |

<ul class="pin-legend" role="list" aria-label="Pin color legend" tabindex="0">
  <li><span class="pin-label pin-label--analog">Analog input</span></li>
  <li><span class="pin-label pin-label--digital">Digital I/O</span></li>
  <li><span class="pin-label pin-label--pwm">PWM capable (~)</span></li>
  <li><span class="pin-label pin-label--i2c">I²C bus</span></li>
</ul>

The pin color identifies the signal category. The separate **PWM** label
matches Arduino's `~` notation for supported PWM outputs. A pin can support
PWM and serve as an analog input, digital input or I²C line in this firmware.
[Arduino PWM reference][board-pwm]

The operator reported the replacement wiring and
provided serial output showing Wi-Fi connection and UDP listener startup.
A PlatformIO build completed with these assignments. Sensor reception and
physical servo response remain unverified.

### Arduino Nano 33 IoT pinout

![Top view of the Arduino Nano 33 IoT with the USB connector on the left and 15 contacts along each edge.](../assets/arduino/nano_33_iot_top.png){ #arduino-pinout-render width="1600" height="1000" loading="lazy" }

Top-view render adapted from **Arduino Nano 33 IoT** by AppliedSBC, under
[CC BY-SA 4.0][render-license]. [Model credits and changes][render-credits] ·
[Original top-view render](../assets/arduino/nano_33_iot_top.png) ·
[Arduino pinout][board-pinout] · [Board datasheet][board-manual] ·
[SAMD21 datasheet][chip-datasheet]
{ .arduino-pinout-sources }

### Earlier assignments

The 10 December source snapshot assigns EMG1 to A2, EMG2 to A1 and servo
command to D5. The 1 December snapshot assigns position feedback to A0,
EMG1 to A3, EMG2 to A2 and servo command to D6.
[10 December pin definitions][pins] · [1 December pin definitions][previous-pins] ·
[Pin initialization][init] · [Button handling][buttons] · [Motor helpers][motor]

The Project connections map follows the local
`Arduino/eduexo_right_firmware` PlatformIO source for `version = 2`,
including `getData()`, `initializePins()` and `checkWiFiModule()`.
The installed [Arduino SAMD board variant (1.8.14)][board-variant] resolves the I²C and onboard LED
aliases. The operator confirmed that the right-arm Arduino receives power
through VIN. The supply voltage and exact GND header contact are unverified.

### Internal interfaces and signals outside the application table

| Interface | Code / board evidence | Use and limits |
| --- | --- | --- |
| IMU I2C | Supplied driver creates its normal non-UNO-WiFi-Rev2 instance on `Wire`, address `0x6A` | Nano 33 IoT A4/SDA and A5/SCL are shared board I2C signals; keep their documented bus role distinct from general analog inputs |
| Wi-Fi module | WiFiNINA manages the onboard NINA-W102 through the board's internal SPI1 interface | The external SPI header contacts have no project radio assignment |
| USB serial | `Serial.begin(115200)` | Diagnostic channel; the sketch does not create a `Serial1` protocol on RX/TX |
| Power/reference/ground | The operator confirmed VIN as the right-arm Arduino supply input | Both GND contacts are board ground. The physical return contact and supply voltage are unverified. +3V3, VUSB and AREF are board references. |
| Legacy BLE helpers | Separate, uncalled library helpers contain other pin usage | Their servo pin and built-in LED are not the active UDP sketch's pin map |

### Left/right configuration and comment discrepancies

The operator reports occasional pin failures during prior use. The underlying
cause remains unidentified. Comments about damaged pins refer to the removed
board.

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
| Servo output comment names digital pins 3/6 | The 10 December snapshot declares `SERVO_PIN = 5`. The replacement build declares `SERVO_PIN = 3`. | Use D3 for the replacement right-arm board. |
| Position/EMG comments name earlier assignments and reported faults | The replacement build uses A3 for position feedback, A1 for EMG1 and A2 for EMG2. | See [Application pin assignments](#application-pin-assignments). |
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
[previous-pins]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/EduExoCode_Demo03122026/libraries/EduExo/src/EduExo.h#L28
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
[board-pwm]: https://support.arduino.cc/hc/en-us/articles/9350537961500-Use-PWM-output-with-Arduino
[board-product]: https://store.arduino.cc/products/arduino-nano-33-iot
[chip-datasheet]: https://ww1.microchip.com/downloads/aemDocuments/documents/MCU32/ProductDocuments/DataSheets/SAM-D21-DA1-Family-Data-Sheet-DS40001882.pdf
[board-variant]: https://github.com/arduino/ArduinoCore-samd/blob/1.8.14/variants/nano_33_iot/variant.h
[render-license]: https://creativecommons.org/licenses/by-sa/4.0/
[render-credits]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/81c1b58/docs/Arduino/assets/arduino_nano_33_iot/ATTRIBUTION.md
