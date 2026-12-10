---
english_only: true
arduino_reference: true
---

# Communication Protocol

[Arduino reference](index.md)

## Transport, framing and trust

The device listens on UDP **2390** and sends to `remoteIP` at fixed host port
**2020**, rather than replying to the sender's source port. The active
[UDP reader][udp-reader] clears the buffer, rejects datagrams of 512 bytes or
more, requires a complete read and writes a trailing NUL. The nominal
application maximum input is therefore 511 datagram bytes.

`remoteIP` is updated after a bounded datagram read, **before** JSON validation.
No sender allowlist, authentication or session ownership is established by
that reader. Invalid JSON from a different sender can still redirect the reply
address. UDP socket send return values are not checked by the [sender][udp-sender].

The [parser][parser] uses `StaticJsonDocument<512>` and accepts an object with
integer `Type` and unsigned 32-bit `ID`. Optional `Send` must be an integer
from 0 to 63. Validation uses a temporary structure and only assigns the
received-message result on success. These checks do not mean every datagram
below 512 bytes fits the JSON document's memory budget. The project passes a
NUL-terminated `const char*`, consistent with the
[ArduinoJson v6 input contract][json-deserialize].

## Incoming command types

All rows require `Type` and `ID`. Additional unknown JSON keys are not rejected;
`Time` is not used for command-age validation. No packets below are instructions
to operate a connected device.

| `Type` | Additional required fields / checks | Interpretation and sequencing |
| --- | --- | --- |
| -1 | None | Disable streaming only; does not set Idle. Not sequence-filtered |
| 0 | None | Select Idle and streaming; stop remains acceptable with an old/duplicate ID |
| 1 | Finite numeric `Val` in [0, 130] degrees | Position mode; require a new command ID and refresh control receipt |
| 2 | Finite numeric `Val` with absolute value <= 10 N m | Admittance torque reference; require a new command ID and refresh receipt |
| 3 | None | Immediate Wi-Fi status response; no control-mode change or receipt renewal |
| 4 | None | Enter combined mode at measured position and zero gain on a mode transition; new command ID required |
| 5 | Finite numeric `Gain` in [-1, 1], finite numeric `Ref` in [0, 130] degrees | Cyclic reference update, accepted only while mode 3 is active; new command ID required, receipt refreshed |
| 6 | `Send` | Configure/enable streaming; does not renew control receipt and is not sequence-filtered |
| 99 | None | Immediate test response; no receipt renewal or sequence filtering |
| Other | Rejected | No message application |

Numeric `Val`, `Gain` and `Ref` are checked with `is<float>()`. In ArduinoJson v6
that check also accepts integer JSON numbers; this is not a requirement for a
decimal point. See the [official type-check documentation][json-is].

The sketch sequence-filters types 0, 1, 2, 4 and 5 using unsigned subtraction:

```text
delta = uint32(ID - lastCommandID)
new = first_command || (delta != 0 && delta < 2^31)
```

This permits forward wraparound, rejects duplicates, and treats an exact
half-range difference as not new. Old type-0 stops remain effective without
moving the stored sequence backwards. Other command types still require a
valid `ID` field but do not pass through this sequence check. Sequence flags
are not reset by stop, timeout or Wi-Fi reconnection. A restarted host with a
lower counter can consequently have activation/update commands rejected.
No counter-reset protocol is implemented here.

## Telemetry and acknowledgements

| `Send` bit | JSON data | Units / meaning |
| --- | --- | --- |
| 1 | `Enc` | Filtered joint degrees |
| 2 | `Force` | Filtered, offset-corrected ADC counts |
| 4 | `EMG1` | Raw ADC counts |
| 8 | `EMG2` | Raw ADC counts |
| 16 | `IMU` object: `ax`, `ay`, `az`, `wx`, `wy`, `wz` | g and degrees/s; per-vector freshness unavailable |
| 32 | `ControlMode`, `ActuatorVal` | Software mode and last stored position request; actuator value is `null` in Idle |

The full mask is 63. Unselected groups are omitted, not synthesized as zeros.
Reading EMG in mode 3 does not cause it to be published without its mask bit.

[createMessage()][serializer] builds a 768-byte-capacity JSON document, rejects
document overflow and rejects a serialized size of 512 bytes or more before
writing the 512-byte output buffer. This leaves space for the NUL required by
the string sender; [ArduinoJson documents that capacity condition][json-serialize].
Every produced response includes `Type`, device `Time = millis()` and `LastID`.
The timestamp is generation time, not each sensor's acquisition time or a
synchronized host clock. Response types are 0 (error), 1 (selected telemetry),
2 (Wi-Fi status) and 99 (test). These are a separate namespace from command types.

`LastID` records calls to `acceptControlID()`: accepted types **1, 2 and 5**.
It is `null` until such a call occurs. It does not acknowledge every type-0 or
type-4 command, and it remains after deactivation. Packet receipt is not
mechanical execution confirmation. See [message creation][serializer] and
[command acceptance][command-path].

[command-path]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/ArduinoCode/ArduinoCode.ino#L313
[udp-reader]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/communications/UDP/readPackage_UDPoverWiFi.cpp#L3
[udp-sender]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/communications/UDP/sendPackage_UDPoverWiFi.cpp#L3
[parser]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/communications/Messages/getMessageValues.cpp#L7
[serializer]: https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/3fe501feb92112e2e38eb307fee90db169336a79/Arduino/updated_arduino_code_20261210/libraries/EduExo/src/utility/communications/Messages/createMessage.cpp#L6
[json-deserialize]: https://arduinojson.org/v6/api/json/deserializejson/
[json-is]: https://arduinojson.org/v6/api/jsonvariant/is/
[json-serialize]: https://arduinojson.org/v6/api/json/serializejson/
