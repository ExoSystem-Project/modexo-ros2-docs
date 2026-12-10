---
english_only: true
arduino_reference: true
---

# Firmware Execution

[Arduino reference](index.md)

The [sketch][sketch] performs one state-switch branch per `loop()` invocation.
The watchdog check and both debounced buttons run before that branch. It is a
cooperative program, not separate real-time tasks for acquisition and control.

[![The regular cycle runs from receive to transmit. A separate panel shows entry into state 0 and the return to UDP startup after reconnection.](../assets/arduino/firmware_state_machine.svg)](../assets/arduino/firmware_state_machine.svg){ .arduino-diagram aria-describedby="firmware_state_machine-caption" }

*One state branch executes per loop iteration. The watchdog and buttons are checked before dispatch. The separate error path can return to UDP startup after Wi-Fi reconnects.*
{ #firmware_state_machine-caption .arduino-diagram-caption }

| State | Work | Next state / important condition |
| --- | --- | --- |
| Setup | Serial initialization and 1000 ms delay | State 1; control starts Idle and servo unattached |
| 0, error | Blink; reconnect only when `ERROR == 1`, deactivating before reconnect | 2 after successful reconnect; other errors have no dedicated recovery branch here |
| 1, initialization | Reset selected variables, initialize pins/IMU, inspect radio, connect and print status | 2 on Wi-Fi success, 0 with error 1 on failure |
| 2, UDP startup | Call `Udp.begin(2390)` and sample once on success | 3 on success; after 30000 ms nominal elapsed timeout stop UDP, set error 1 and enter 0 |
| 3, receive | Check Wi-Fi; inspect one datagram | 4 on successful bounded read, otherwise 5; Wi-Fi loss deactivates then enters 0 |
| 4, interpret | Parse/validate, check sequencing, update mode/parameters | 5 even when an invalid command is rejected |
| 5, control | Apply the selected mode or detach in Idle | 6 |
| 6, acquisition gate | Wait until unsigned elapsed milliseconds reach `T_s * 1000`; update `t` and acquire | Remain in 6 while waiting, otherwise 7 |
| 7, transmit | Build selected response; send if serialization length is nonzero | 3 |
| 8, backup | Empty branch | Remains in 8 |
| Unknown state | Set error 99 and state 0 | Does not itself call deactivation; see [Embedded safety mechanisms](control.md#embedded-safety-mechanisms) |

`f = 100` configures `T_s = 0.01 s` and a nominal 10 ms acquisition gate. It
does not establish measured control, radio-transmission or host-reception rates.
When work takes longer, the gate advances `t` to the current time without
executing missed samples. Control precedes the next `getData()` call.

| Error value | Observed assignment / handling |
| --- | --- |
| 0 | Initial no-error value; set again after successful state-0 reconnection |
| 1 | Wi-Fi loss/failure and UDP-start timeout; state-0 reconnect path |
| 2 | Described in header comments; no assignment found in the active sketch |
| 3 | IMU initialization failure; caller can subsequently continue to UDP startup |
| 4 | Communication watchdog; sets state 3 after local deactivation |
| 99 | Unknown state; state-0 recovery only handles error 1 |

`ERROR` can remain set after other operations succeed. Normal streaming does
not automatically switch to an error-response packet. Startup connection text
therefore does not prove that the IMU initialized or every fault was cleared.

[sketch]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/ArduinoCode/ArduinoCode.ino#L1
