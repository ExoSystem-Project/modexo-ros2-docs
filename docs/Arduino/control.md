---
english_only: true
arduino_reference: true
---

# Control

[Arduino reference](index.md)

## Architecture and signal flow

The active chain in mode 3 maps angular error to a desired torque, adds measured
interaction torque in the virtual admittance, and requests a servo position.
There is no current-control or direct motor-torque output in this sketch.

[![Three mode paths carry distinct inputs and converge at the shared position update gate.](../assets/arduino/control_modes_block_diagram.svg)](../assets/arduino/control_modes_block_diagram.svg){ .arduino-diagram aria-describedby="control_modes_block_diagram-caption" }

*The mode selects the position request sent to the shared output gate. ActuatorVal reports the last stored software request. Select any diagram to open the full-size SVG.*
{ #control_modes_block_diagram-caption .arduino-diagram-caption }

| Quantity / code name | Units and role |
| --- | --- |
| `target_pos`, `Ref`, `posIs` | Joint degrees; reference and direct measured position |
| `assistanceGain` | Dimensionless G in [-1, 1] |
| `torqueDesired` | Desired virtual torque, N m; from mode-2 `Val` or impedance |
| `torqueCurrent` | Force-derived interaction torque, N m; sign follows source calibration |
| `posADMC`, `velADMC`, `accADMC` | Virtual q, v, a in rad, rad/s and rad/s^2 |
| `pos_desired`, `last_pos_desired` | Degrees; calculated request and last request admitted by the output gate |
| `ExoData.ControlVal` | Last stored software position request in degrees |

The measured interaction torque used in modes 2/3 is:

```text
// Equation (1)
F_N = 0.1356 * Force_counts
tau_m = 0.21 * F_N = 0.028476 * Force_counts   [N m]
```

$$
\begin{array}{rl}
F_{\mathrm{N}} &= (0.1356\,\mathrm{N/count})\,F_{\mathrm{counts}}\\
\tau_m &= (0.21\,\mathrm{m})\,F_{\mathrm{N}}\\
       &= (0.028476\,\mathrm{N\,m/count})\,F_{\mathrm{counts}}
\end{array}
\tag{1}
$$

`Force_counts` already contains offset removal and filtering; do not subtract
268 again in this equation. The position argument passed to
[forcemapping()][force-map] is unused because gravity compensation is commented
out. [computeTorque()][torque-map] applies a fixed 0.21 m lever arm. No measured
force/torque saturation is applied here. The virtual parameter `maxTorque = 10`
does not establish the servo's physical torque rating or limit the summed
desired-plus-measured torque to 10 N m.

## Modes and transitions

| `CONTROL_MODE` | Selection | Behavior |
| --- | --- | --- |
| 0, Idle | Startup, type 0 or deactivation helper | State 5 detaches an attached servo; no position controller is run |
| 1, position | Type 1 | Use `Val` as desired degrees, subject to the output-update gate |
| 2, admittance | Type 2 | Use `Val` as desired virtual torque and measured interaction torque to evolve q/v/a |
| 3, combined | Type 4, followed by type-5 updates | Impedance produces desired torque, then the active admittance produces position |

[Entering modes 2/3][mode-entry] resets virtual position from a direct sensor
read and sets velocity/acceleration to zero. State 4 initializes part of this
state; state 5 calls `initializeAdmittance()` again while the old/new mode
comparison still differs, also aligning stored output references. This is the
source's two-stage initialization, not two measured control samples.

A type-4 **mode transition** initializes the target from measured position,
zeroes gain/desired torque and starts the receipt timer. Repeated type-4
commands while already in mode 3 do not repeat that initialization or renew
the timer. Type 5 updates target/gain without reinitializing q/v/a. Type 5
cannot activate from Idle. Zero gain means zero impedance contribution, while
the measured interaction torque still enters the admittance; it does not mean
the motor is detached.

Local/watchdog/Wi-Fi deactivation calls the helper that clears gain, desired
torque, `control_val`, v and a, then requests detach. Type 0 only selects mode 0
through the interpreter; it does not call that full reset helper. Neither path
resets command counters, and neither is a persistent lock against later valid
activation. Details and limits are consolidated in [Embedded safety mechanisms](control.md#embedded-safety-mechanisms).

## Impedance controller

An impedance mapping converts position error into a desired virtual torque.
Here it is a static, nonlinear mapping, without a measured-velocity damping
term. Define e = reference minus directly measured position, in degrees, and
u = clamp(e/130, -1, 1). The [active function][impedance] first rejects
non-finite reference, measurement or gain, then clamps G into [-1, 1].

[![A signed summing junction subtracts the direct joint angle from the reference, then angular error and gain enter the torque mapping.](../assets/arduino/impedance_control.svg)](../assets/arduino/impedance_control.svg){ .arduino-diagram aria-describedby="impedance_control-caption" }

*The angular error, its normalized value and the clamped gain enter the nonlinear map in [Equation (2)](#equation-2). The active admittance consumes the desired virtual torque.*
{ #impedance_control-caption .arduino-diagram-caption }

```text
// Equation (2)
if abs(G) < 0.05:
    tau_d = 0
else if G > 0:
    tau_d = 0                         if abs(e) <= 3 degrees
    tau_d = G * 10 * u                otherwise
else:
    tau_d = G * 10 * tanh(e/10) * (1 - abs(u))
```

$$
\begin{array}{rl}
M &= 10\,\mathrm{N\,m}\\
\tau_d &=
\begin{cases}
0, & |G|<0.05,\\
0, & G\ge 0.05,\ |e|\le 3^\circ,\\
GMu, & G\ge 0.05,\ |e|>3^\circ,\\
GM\tanh(e/10^\circ)(1-|u|), & G\le -0.05.
\end{cases}
\end{array}
\tag{2}
$$

| Feature | Source behavior / interpretation |
| --- | --- |
| Positive gain | Assistive mapping with a 3-degree error deadzone |
| Negative gain | Torque sign opposes position error; smooth direction transition of width 10 degrees |
| Small gain | Strict `abs(G) < 0.05` gives zero; exactly +/-0.05 is outside that deadzone |
| Large error | u saturates at +/-1; the resistive magnitude becomes zero at absolute error >= 130 degrees |
| Output scale | Desired virtual torque bounded in magnitude by 10 N m for validated finite inputs |
| Invalid input | Return NaN; no automatic detach is performed by this function |

For example, e = +65 degrees and G = +0.5 gives +2.5 N m. With G = -0.5 the
formula gives approximately -2.49999 N m. These are analytical values, not
measured motor torques. Negative gain opposes **target error**, not necessarily
actual motion; dissipation, passivity and physical resistance are not proven.

## Active admittance controller

An admittance controller turns applied/desired torque into virtual motion.
The continuous model suggested by the implementation is:

```text
// Equation (3)
J * q_ddot + b * q_dot + k * q = tau_d + tau_m
```

$$
J\ddot q+b\dot q+kq=\tau_d+\tau_m
\tag{3}
$$

These are virtual dynamics, not an identified mechanical model of the EXO.

[![A signed summing junction adds desired and measured torque and subtracts combined virtual damping and stiffness. The bounded state feeds the next velocity and position updates.](../assets/arduino/admittance_control.svg)](../assets/arduino/admittance_control.svg){ .arduino-diagram aria-describedby="admittance_control-caption" }

*The z⁻¹ block supplies the bounded virtual position and velocity to the next invocation. The angle limits clear outward velocity and acceleration. The controller applies the 0.4° deadband internally and returns the bounded position in degrees. The sketch applies the > 2° output gate separately.*
{ #admittance_control-caption .arduino-diagram-caption }

[AdmittanceController(), lines 3–112][admittance] implements:

| Parameter | Active value | Meaning |
| --- | --- | --- |
| J, `inertia` | 0.00124 N m s^2/rad | Virtual inertia |
| b, `damping` | 0.2389 N m s/rad | Virtual damping |
| k, `stiffness` | 0 N m/rad | No virtual spring term |
| T, `T_s` | 0.01 s nominal | Fixed configured step parameter |
| `angle_bound` | 0.4 degrees | Per-invocation position-increment deadband |
| q limits | 0 to 130 degrees | Virtual state and output range |

The actual discrete operations, in their source order, are:

```text
// Equation (4)
a_k = (tau_d + tau_m - b*v_k - k*q_k) / J
v_next = v_k + a_k * T/2
q_trial = q_k + v_next * T/2
q_hold = q_k if abs(q_trial-q_k) <= 0.4*pi/180, else q_trial
q_next = clamp(q_hold, q_min, q_max)
// At either limit, clear outward virtual velocity and acceleration.
return q_next * 180/pi
```

$$
\begin{array}{rl}
a_k &= \frac{\tau_d+\tau_m-bv_k-kq_k}{J}\\
v' &= v_k+a_k\frac{T}{2}\\
q_{\mathrm{trial}} &= q_k+v'\frac{T}{2}\\
q_{\mathrm{hold}} &=
\begin{cases}
q_k, & |q_{\mathrm{trial}}-q_k|\le 0.4\pi/180,\\
q_{\mathrm{trial}}, & \text{otherwise}
\end{cases}\\
q_{k+1} &= \operatorname{clip}(q_{\mathrm{hold}},q_{\min},q_{\max})\\
q_{\mathrm{deg}} &= q_{k+1}\frac{180}{\pi}
\end{array}
\tag{4}
$$

Both integration increments use **T/2**. This must not be described as a
standard full-step Euler update or a complete trapezoidal integration. The
computed `smoothedVel` is not assigned back to the velocity or used to update
position in the active statements. Its existence is not active velocity smoothing.

At the lower bound q is set to zero; negative v/a are cleared. At the upper
bound q is set to 130 degrees in radians; positive v/a are cleared. States
pointing back into the allowed interval are retained. This is directional
state cancellation at the limits, not a general velocity, acceleration, jerk
or measured-torque limiter. The active function has no finite-input/state
validation and no 30-degree/s speed cap. Those features must not be borrowed
from the uncalled alternative in [Active and alternative implementations](control.md#active-and-alternative-implementations).

## Servo actuation and output updates

In each active mode, a new position is sent only if its absolute difference
from `last_pos_desired` is **strictly greater than 2 degrees**. The comparison
is with the previous software request, not the measured position. This output
gate is distinct from the admittance's 0.4-degree per-step deadband. Stored
`ControlVal` is updated after calling `MoveTo()` without checking physical
execution or a success return.

[MoveTo()][motor] returns if `MOTORSTATE` is false or the requested position is
non-finite, clamps degrees to [0, 130], converts them and calls
`writeMicroseconds()`. For the selected right-arm constants:

```text
// Equation (5)
pulse_us_float = 2400 + (q_deg - 15) * (1850 - 2400) / 75
pulse_us_requested = int(pulse_us_float)  // truncation toward zero
```

$$
\begin{array}{rl}
p_{\mathrm{float}} &= 2400
  + (q_{\mathrm{deg}}-15)\frac{1850-2400}{75}\\
p_{\mathrm{request}} &= \operatorname{trunc}(p_{\mathrm{float}})
   \quad [\mu\mathrm{s}]
\end{array}
\tag{5}
$$

| Joint request | Calculated pulse request |
| --- | --- |
| 0 degrees | 2510 microseconds |
| 15 degrees | 2400 microseconds |
| 90 degrees | 1850 microseconds |
| 130 degrees | About 1556.67, converted to integer 1556 microseconds |

The joint range extrapolates beyond the 15/90-degree anchors. These are helper
requests; the missing Servo/core implementation prevents a claim about actual
pulse widths, refresh rate, library clipping or mechanical travel.

Attach enables the left-only MOSFET branch if applicable, delays 100 ms,
sets `MOTORSTATE`, reads position, calls `MoveTo()` and then
`servo.attach(SERVO_PIN)`. The replacement right-arm build assigns
`SERVO_PIN` to D3. [Current pin assignments](architecture_and_io.md#application-pin-assignments)
This order attempts to preload the current position; it does not prove a
jump-free first pulse. Detach stops Servo output when attached and drives the
MOSFET LOW only for `version == 1`. For the selected right-arm path, detach
does not perform an explicit power-rail cutoff. Helpers take `Servo` by value;
the actual sharing/copy behavior requires the exact selected Servo library.

## Embedded safety mechanisms

The table records executable mechanisms, **not physical acceptance**. The
Arduino boundary remains responsible for local behavior if the host fails;
host coordination cannot replace it.

[![Button, receipt timeout and Wi-Fi loss converge on local reset, while remote Type 0 reaches detach through Idle in state 5.](../assets/arduino/control_deactivation.svg)](../assets/arduino/control_deactivation.svg){ .arduino-diagram aria-describedby="control_deactivation-caption" }

*These software paths can request detachment if the Servo is attached. The receipt timeout is checked at loop entry. Physical shutdown and right-arm power isolation remain unverified.*
{ #control_deactivation-caption .arduino-diagram-caption }

| Mechanism / trigger | Software action | Coverage | Limitation / evidence |
| --- | --- | --- | --- |
| Startup | Idle, zero gain and no explicit servo attachment | Ordinary startup path | Electrical reset behavior and power isolation unverified; [sketch globals][sketch] |
| Invalid/oversized UDP read | Reject or drain datagram and skip message application | Reader capacity and complete-read checks | Does not authenticate sender; [UDP reader][udp-reader] |
| Invalid JSON, types, ranges or non-finite fields | Parser returns false before committing its temporary message | Command fields listed in [Communication Protocol](communication_protocol.md#incoming-command-types) | Existing active control continues until later valid action/timeout; no explicit error response; [parser][parser] |
| Old/duplicate control ID | Reject active command; permit type-0 stop without counter rollback | Types 0/1/2/4/5, modulo-32-bit ordering | No host authentication/session epoch; other types bypass sequencing; [acceptance path][command-path] |
| Type 5 outside mode 3 | Reject cyclic update | Prevents that command from activating Idle | Valid types 1/2/4 can still activate; [acceptance path][command-path] |
| Control receipt age >= 500 ms while active | Full local reset/detach request, error 4, state 3, return from loop | Types 1/2/5 renew receipt; entering mode 3 via type 4 starts the timer | Cooperative check at loop entry, not an interrupt or independent hardware watchdog; [watchdog][watchdog] |
| Local button 2 event | Call `deactivateControl()` | Mode, gain, desired torque, control value, v/a and attached output | Debounced/polled; no latched inhibit. A pending valid activation in state 4 can be processed after the button in the same loop; [buttons][buttons] |
| Remote type 0 | Set mode 0, then state 5 detaches | Valid stop accepted even with an old ID | Full helper reset is not called, and stop is not latched; [interpreter][interpreter] |
| Detected Wi-Fi loss | Full deactivation before reconnect/error path | State 3 and button-1 loss path; state-0 retry also deactivates | Detection is polled; no independent cutoff during a blocked call; [sketch][sketch] |
| Enter modes 2/3 | Initialize virtual q from measurement; zero v/a | Mode transitions, with additional type-4 zero-gain startup | No sensor-finiteness check before initialization or attachment; [mode entry][mode-entry] |
| Desired torque/gain/reference bounds | Reject invalid commands; impedance also clamps gain/normalized error | Network setpoints and desired impedance torque | Not a bound on measured interaction torque, physical torque or contact force; [parser][parser], [impedance][impedance] |
| Virtual angle reaches a bound | Clamp q and clear outward v/a | Active admittance | No active speed/jerk cap or finite-state fault reset; [admittance][admittance] |
| Output degrees invalid/out of range | Ignore non-finite request; clamp finite request before pulse conversion | Calls routed through `MoveTo()` | Ignoring an update can leave the prior servo request; no detach/fault latch; [motor helper][motor] |
| IMU startup failure | Set error 3 and state 0 inside initialization helper | Detection of `IMU.begin()` failure | Caller continues initialization and can overwrite state with 2; no dependable global interlock shown; [initialization][init], [startup][startup] |
| Unknown state | Set state 0/error 99 | Detect unexpected state value | Branch does not immediately deactivate; state-0 recovery only handles error 1; watchdog may act on a later loop; [state machine][sketch] |
| Missing Wi-Fi module | Enter an endless LED-blink loop during initialization | Startup radio absence | Loop never returns to cooperative guards; no independently enabled hardware watchdog identified; [module check][module-check] |

`deactivateControl()` does not reset q, the stored target, `LastID`, sequence
flags or every diagnostic value. Its defined resets must not be described as
clearing all state. Error 4 also does not create a reactivation lock: a later
new activation command can be accepted.

Neither the source nor this document establishes a hardwired emergency stop,
motor-power cutoff for the selected right arm, sensor plausibility interlock,
measured force/current limit, thermal protection, mechanical stop or servo
internal safety rating. A copied SleepyDog library is not evidence that an MCU
hardware watchdog is enabled. These missing evidence items are not a claim
that the corresponding physical hardware is absent.

## Timing and numerical behavior

| Timing element | Configured/source value | Interpretation |
| --- | --- | --- |
| Acquisition gate | 10 ms nominal | Minimum elapsed gate in a cooperative state machine, not a measured deadline |
| Active integration increments | `T_s/2 = 5 ms` | Applied once per controller call; not measured elapsed time |
| Control timeout | 500 ms | Age threshold when the loop-entry check actually executes |
| Button debounce | Stable transition longer than 50 ms | Additional polling/blocking delay can occur |
| Attach delay | 100 ms | Blocks the loop and postpones watchdog/button execution |
| Wi-Fi connect helper | Nominal retry condition up to 5000 ms | Individual `WiFi.begin()` calls can extend wall-clock delay |
| UDP startup failure | Unsigned elapsed test >= 30000 ms | Different from both control timeout and connection retry |
| IMU driver rate | 104 Hz nominal | Separate from sketch cadence and host reception |

The controller reads stored force/filtered position from the previous
acquisition, while impedance and attachment use additional direct position
reads. Those signals are not guaranteed to have the same age. Mode 3 prints
the calculated position on every pass; serial and Wi-Fi work can add delay.
Unsigned elapsed subtraction handles ordinary 32-bit millisecond wrap for the
main gate/watchdog. LED/Wi-Fi helpers still use signed `int` timing variables;
this is not evidence that all long-running timing paths are rollover-safe.

Two analytical observations help interpret the code without claiming a
measured response:

- With k = 0 and no saturation/deadband, the homogeneous velocity recurrence
  has multiplier `1 - b*T/(2*J) = 0.0366935484` at the supplied parameters.
  This scalar calculation is not a stability/passivity proof for the complete
  sampled, saturated, networked and mechanical system.
- The active position-increment deadband holds q when `abs(v_next*T/2)` is at
  most 0.4 degrees. At nominal T this corresponds to 80 degrees/s of virtual
  velocity. This is a threshold calculation, not a speed limit or measured
  joint speed. Holding q does not clear an accumulating virtual velocity.

If impedance returns NaN, the active admittance does not reject it. Non-finite
states can propagate; a `fabs(NaN) > 2` output comparison is false under the
ordinary floating-point semantics assumed by this source. The update can be
skipped without detachment while valid cyclic packets continue renewing the
watchdog. This is a static failure-path concern, not an observed device event.
Recovery, compiler behavior and actual servo response require separate evidence.

## Active and alternative implementations

`AdmittanceController_new()` is defined in the same file but is **not called
by the sketch and has no declaration in the inspected public header**. It is
not a mode that can be selected by JSON. A build may compile the source file,
but that does not make this function the active controller.

| Property | Active `AdmittanceController()` | Uncalled `AdmittanceController_new()` |
| --- | --- | --- |
| Virtual J / b | 0.00124 / 0.2389 | Same |
| Torque preprocessing | Sum desired and measured torque | Adaptive deadzone on measured torque; desired torque added separately |
| Deadzone | 0.4-degree per-step q change | 0.1 N m when still; 0.02 N m when moving |
| Motion detection | No equivalent active mechanism | 5-degree/s onset; 2-degree/s return condition with measured torque <= 0.1 N m for 0.15 s |
| Deadzone transition | Not implemented | Exponential transition, time constant 0.05 s |
| Velocity update | Increment using T/2 | Exponential update for constant torque over nominal T |
| Position update | Updated velocity times T/2 | Trapezoidal velocity integration over T |
| Velocity cap | None | 30 degrees/s on calculated next velocity |
| Numerical validation | None in the function | Finite inputs/states and positive finite T; returns NaN on failure |
| Angle bounds | Clamp q and clear outward v/a | Same type of directional cancellation |

For the alternative, let d be its smoothed torque deadzone and use
`tau_eff = sign(tau_m) * max(abs(tau_m)-d, 0)`. With total torque
`tau = tau_d + tau_eff`, its update through the velocity cap is:

```text
// Equation (6)
tau_eff = sign(tau_m) * max(abs(tau_m) - d, 0)
tau = tau_d + tau_eff
time_constant = J/b
alpha = exp(-T/time_constant)
v_inf = tau/b
v_next = alpha*v + (1-alpha)*v_inf
v_next = clamp(v_next, -30*pi/180, +30*pi/180)
q_next = q + 0.5*(v+v_next)*T
a_next = (v_next-v)/T
```

$$
\begin{array}{rl}
\tau_{\mathrm{eff}} &= \operatorname{sgn}(\tau_m)
                   \max(|\tau_m|-d,0)\\
\tau &= \tau_d+\tau_{\mathrm{eff}}\\
t_c &= J/b,\quad \alpha = \exp(-T/t_c)\\
v_\infty &= \tau/b,\quad v' = \alpha v+(1-\alpha)v_\infty\\
v_{k+1} &= \operatorname{clip}(v',-\pi/6,\pi/6)\\
q_{k+1} &= q_k+\tfrac12(v+v_{k+1})T\\
a_{k+1} &= (v_{k+1}-v)/T
\end{array}
\tag{6}
$$

The exponential velocity step is exact only for the linear constant-input
subproblem before nonlinear limits/deadzone; the complete controller is not
an exact continuous-system solution. The declared `beta` is unused. Static
motion/deadzone state has no exposed reset path. The q step uses the previous
v as well as capped `v_next`, so the velocity cap alone is not a global bound
on displacement for an arbitrary externally supplied old state. No property
of this alternative is attributed to the active path.

Other inactive material includes `isNewControlID()` (the live sequence guard
uses `isNewCommandID()`), legacy BLE helpers, alternate degree-output code,
moving-average helpers and commented controller branches. Preserving them
does not establish runtime use or validation.

[sketch]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/ArduinoCode/ArduinoCode.ino#L1
[watchdog]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/ArduinoCode/ArduinoCode.ino#L148
[buttons]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/ArduinoCode/ArduinoCode.ino#L164
[startup]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/ArduinoCode/ArduinoCode.ino#L239
[command-path]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/ArduinoCode/ArduinoCode.ino#L313
[mode-entry]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/ArduinoCode/ArduinoCode.ino#L365
[init]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/helpers/initializePins.cpp#L2
[motor]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/motor/motorfunctions.cpp#L22
[force-map]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/sensors/forcemapping.cpp#L4
[torque-map]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/sensors/computeTorque.cpp#L3
[udp-reader]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/communications/UDP/readPackage_UDPoverWiFi.cpp#L3
[parser]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/communications/Messages/getMessageValues.cpp#L7
[interpreter]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/communications/Messages/interpretMessage.cpp#L4
[admittance]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/control/AdmittanceController.cpp#L3
[impedance]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/control/ImpedanceController.cpp#L6
[module-check]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/communications/WIFI/checkWiFiModule.cpp#L2
