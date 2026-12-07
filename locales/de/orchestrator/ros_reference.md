# ROS-2-Graph und Pakete { #ros-2-graph-packages }

Diese Referenz beschreibt den Jazzy-Graphen des dokumentierten Quellstands.
Ersetzen Sie `<ns>` durch `eduexo` für Hardware, `eduexo_mock` für den
UDP-Mock oder `eduexo_replay` für die Wiedergabe. Die übrigen Pfade sind
absolut, sofern der Launch keine explizite Änderung erlaubt.

Ein **Paket** ist eine Build- und Verteilungseinheit. Ein **Knoten** ist ein
Teilnehmer im ROS-Graphen. Ein **Topic** transportiert Nachrichten, ein
**Dienst** beantwortet Anfragen. **Quality of Service (QoS)** legt Zustellung
und Vorhaltung von Nachrichten fest. Publisher und Abonnenten benötigen
kompatible Richtlinien.

## Workspace-Pakete und Knoten { #workspace-packages-and-nodes }

| Paket | Quellversion | Knoten, Programme oder Aufgabe |
| --- | --- | --- |
| `eduexo_bringup` | `0.1.0` | Launch-Dateien und YAML zur Auswahl und Konfiguration des Graphen. |
| `eduexo_hardware_bridge` | `0.1.0` | `hardware_bridge`, Prozess `udp_mock` und separates Prüfstandsprogramm `isolated_motor_bridge`. |
| `eduexo_interfaces` | `0.1.0` | Generiert 13 Nachrichtentypen und sieben Diensttypen. |
| `eduexo_monitoring` | `0.1.0` | `telemetry_monitor` für Erfassung und Replay, `fake_monitor` für synthetische Gelenkdaten. |
| `eduexo_orchestrator` | `0.1.0` | `state_orchestrator`, `session_recorder`, `session_exporter`, `dashboard_gateway`, Legacy-`mode_orchestrator` und simulierter `runtime_supervisor`. Außerdem Verwaltung, Netzwerkzugang und Offline-Werkzeuge. |
| `eduexo_sim` | `0.1.0` | `testdata_replay`, `fake_exo_state_publisher`, `semantic_state_scenario` und Simulationshilfen. |
| `eduexo_unity_bridge` | `0.1.0` | `unity_bridge`, das zuverlässige Telemetrie-Relay. |
| `ros_tcp_endpoint` | `0.7.0` | Fremdprogramm `default_server_endpoint` mit Hauptknoten `UnityEndpoint`. Erstellt ROS-Endpunkte für ein verbundenes Game. |

`session_observation` verwendet `/eduexo` für Beobachter, Recorder und
Exporter auch bei Mock und Replay. Beim Hardwarestart läuft kurz eine passive
Prüfung. Monitor und Bridge verwenden den Erfassungsnamensraum. rosbridge
ist eine Jazzy-Abhängigkeit, die nur in Hardware und Mock gestartet wird.

## Topics { #topics }

Eigene Nachrichtentypen stammen aus `eduexo_interfaces/msg`. Standardtypen
sind vollständig qualifiziert. **Sensordaten-QoS** steht für KEEP_LAST mit
Tiefe 5, BEST_EFFORT und VOLATILE. Eine einzelne Tiefenangabe bezeichnet
standardmäßig zuverlässiges, volatiles KEEP_LAST beim Publisher. Tiefen der
Abonnenten werden gesondert genannt. **TRANSIENT_LOCAL** kann neuen,
kompatiblen Abonnenten den letzten vorgehaltenen Sample zustellen.
[ROS-2-QoS-Richtlinien](https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html)

### Erfassung und Zustand { #acquisition-and-state }

| Topic | Typ | Publisher → wichtige Abonnenten | Profil und QoS |
| --- | --- | --- | --- |
| `/<ns>/telemetry` | `ExoTelemetry` | Bridge oder Replay → Monitor, Beobachter, Recorder, Relay und konfiguriertes Gateway. | Hardware, Mock, Replay. Sensordaten-QoS. |
| `/<ns>/joint_states` | `sensor_msgs/msg/JointState` | Bridge oder Replay → Recorder. Synthetische Quelle → synthetischer Monitor. | Erfassung, Wiedergabe und separate synthetische Demo. Sensordaten-QoS. |
| `/<ns>/imu` | `sensor_msgs/msg/Imu` | Bridge oder Replay → Recorder und ggf. Hardwareprüfer. Vollständige, gültige IMU-Messungen. | Erfassung/Replay. Sensordaten-QoS. |
| `/<ns>/legacy_json` | `std_msgs/msg/String` | Bridge oder Replay → Kompatibilitäts- oder CLI-Bag-Abonnenten. | Erfassung/Replay. Sensordaten-QoS, regulär auf 30 Hz begrenzt. |
| `/<ns>/diagnostics` | `diagnostic_msgs/msg/DiagnosticArray` | Bridge/Replay und Monitor → Beobachter, Recorder und Hardwareprüfer. | Zuverlässig, Tiefe 10. Recorder-Abonnent mit 100. |
| `/eduexo/unity/telemetry` | `ExoTelemetry` | Unity-Relay → ROS-TCP-Clients und passiver Prüfer. | Hardware, Mock, Replay. Zuverlässig, Tiefe 1. |
| `/eduexo/system_state` | `SystemState` | Beobachter → Clients und Recorder. | Hardware, Mock, Replay. Zuverlässig, Tiefe 10. Recorder mit 100. |
| `/eduexo/device/state` | `ExoDeviceState` | Bridge → normalisierter Koordinator, falls aktiv. | Hardware- und Mock-Bridge. Zuverlässig, TRANSIENT_LOCAL, Tiefe 1. |

### Steuerung und Game-Kontext { #control-and-game-context }

| Topic | Typ | Publisher → wichtige Abonnenten | Profil und QoS |
| --- | --- | --- | --- |
| `/eduexo/control/normalized_intent` | `NormalizedControlIntent` | Koordinator → abschließende Bridge. | Typisierte Steuerung. BEST_EFFORT, Tiefe 1. |
| `/eduexo/control/json_tx` | `JsonTransmissionStatus` | Bridge → Koordinator und Prüfer. | JSON-Bridge. Zuverlässig, Tiefe 1. |
| `/eduexo/control/view` | `std_msgs/msg/String` | Koordinator → Steuerungsansicht des Clients. | Typisierte Steuerung. Zuverlässig, Tiefe 1, JSON `schemaVersion=1`. |
| `/eduexo/calibration/state` | `ExoCalibration` | Koordinator → Bridge und kompatibles Game. | Typisierte Steuerung. Zuverlässig, TRANSIENT_LOCAL, Tiefe 1. |
| `/eduexo/game/sample` | `GameSample` | Game über ROS-TCP → Recorder. | Game-Beobachtung. Recorder-Tiefe 100. |
| `/eduexo/game/events` | `GameEvent` | Game über ROS-TCP → Recorder. | Game-Beobachtung. Recorder-Tiefe 100. |
| `/eduexo/game/scene` | `std_msgs/msg/String` | Game-Szenen-JSON → Recorder. | Optionaler Kontext. Recorder-Tiefe 100. |
| `/eduexo/game/dashboard_state` | `std_msgs/msg/String` | Game-Betriebs-JSON → Koordinator oder nicht normalisiertes Gateway. | Kompatibles Game und Gateway. Gateway-Abonnent mit Tiefe 10. |
| `/eduexo/control/reference` | `ControlReference` | Legacy-Referenzquelle → Modus-Orchestrator. | Legacy-Experiment. Abonnent mit Tiefe 1. |
| `/eduexo/control/command` | `ControlCommand` | Legacy-Modus-Orchestrator → Bridge. | Legacy-Experiment. Tiefe 1. |
| `/eduexo/control/receipt` | `CommandReceipt` | Bridge → Legacy-Modus-Orchestrator. | Legacy-Experiment. Tiefe 10. |
| `/eduexo/control/state` | `ModeControlState` | Modus-Orchestrator → experimentelle Clients. | Legacy-Experiment. Tiefe 10. |

### Aufzeichnung und Testquellen { #recording-and-fixtures }

| Topic | Typ | Publisher → wichtige Abonnenten | Profil und QoS |
| --- | --- | --- | --- |
| `/eduexo/recording/heartbeat` | `std_msgs/msg/String` | Zuständige Anwendung oder Gateway → Recorder. | Bei aktivem Beobachtungsrecorder. Abonnent mit Tiefe 10. |
| `/eduexo/recording/status` | `RecordingStatus` | Recorder → Clients, Bridge, passive Prüfer und eigener Recorder. | Hardware, Mock, Replay. Publisher-Tiefe 10, Recorder-Abonnent mit 100. |
| `/eduexo/recording/metrics` | `std_msgs/msg/String` | Recorder → Gateway. | Recorder-Ausgabe. Zuverlässig, Tiefe 10. |
| `/eduexo/recording/markers` | `std_msgs/msg/String` | Recorder → eigener Speicherpfad. | Recorder-Ausgabe. Zuverlässig, Tiefe 100. |
| `/eduexo_test/system_state` | `SystemState` | Semantische Testquelle → Testabonnenten. | Separate Testquelle. Zuverlässig, Tiefe 10. |
| `/eduexo/bench/probe_result` | `std_msgs/msg/String` | Diagnose mit isoliertem Motor → Prüfstandsabonnenten. | Separater Prüfstand. Zuverlässig, TRANSIENT_LOCAL, Tiefe 10. |

Der ROS-TCP-Abonnent nutzt standardmäßig ein zuverlässiges Profil mit Tiefe
10. Das Unity-Relay verbindet ihn mit der Best-Effort-Erfassung.
Client-Queues sind unabhängig vom DDS-QoS. Prüfen Sie effektive Endpunkte
und Richtlinien mit `ros2 topic info <topic> --verbose`.

## Dienste { #services }

Die Typen stammen aus `eduexo_interfaces/srv`. Sie verwenden das
Standard-QoS der ROS-Dienste. Prüfen Sie Anbieter und Geltungsbereich vor
einer Anfrage.

| Dienst | Typ | Anbieter und Zweck |
| --- | --- | --- |
| `/eduexo/calibration/manage` | `ManageExoCalibration` | Normalisierter Koordinator. Metadaten gemeinsamer Referenzgrenzen. |
| `/eduexo/device/select` | `SelectExoDevice` | Bridge. Abgesicherte Geräteauswahl mit Revisionsprüfung. |
| `/eduexo/game/dashboard_command` | `RecordingCommand` | Kompatibles Game über ROS-TCP. Begrenzte lokale Game-Operationen. |
| `/eduexo/recording/start` | `StartRecording` | Recorder. Neue Sitzung mit expliziter Speicherauswahl anfordern. |
| `/eduexo/recording/stop` | `StopRecording` | Recorder. Passende Sitzung abschließen. |
| `/eduexo/recording/control` | `RecordingCommand` | Recorder. Pausieren, fortsetzen, prüfen oder Marker setzen. |
| `/eduexo/recording/export` | `ExportRecording` | Exporter. Fertigen Bag als CSV oder TXT exportieren. |
| `/eduexo/recording/library` | `RecordingCommand` | Exporter. Sitzungen, Details sowie kontrollierte Export- und Bibliotheksoperationen. |
| `/eduexo/control/request_mode` | `RequestMode` | Legacy-Modus-Orchestrator im separaten Modusexperiment. |
| `/eduexo/bench/probe_mode` | `RequestMode` | Diagnose am Prüfstand mit isoliertem Motor. |

## Zeitverhalten und Einheiten { #timing-and-units }

| Einstellung | Bedeutung |
| --- | --- |
| Empfangsabfrage der Bridge | Standardmäßig 100 Hz und maximal 32 Pakete pro Abfrage. Veröffentlicht werden akzeptierte Samples. |
| Monitor und Beobachter | Diagnosen mit nominell 1 s Periode. Monitor-Watchdog in 50-ms-Intervallen. Passiver Systemzustand mit 10 Hz. |
| Relay | Standardmäßig bis zu 50 Hz und maximal 0,5 s Sample-Alter. |
| Typisierte Steuerung | Nominell 50 Hz für Anforderung und Übertragung, 100 ms Gültigkeit. Kalibrierung und Steuerungsansicht mit 10 Hz, Gerätezustand mit 5 Hz. Bedienerberechtigung 2 s. |
| Aufzeichnung | Status mit 10 Hz. Heartbeat der zuständigen Anwendung nominell 2 Hz mit 2 s Timeout. |
| Uhren | ROS-Zeitstempel erfassen die Beobachtung am Host. Gerätelaufzeit, UTC-Millisekunden der typisierten Befehle und monotone Timer haben eigene Zwecke. `tau_ms` der Hardware ist das Intervall zwischen gültigen Empfängen. Die Akzeptanz-RTT verwendet eine passende `LastID`. |
| Winkel | ROS verwendet Radiant für Winkel und Referenzen. Das typisierte Protokoll codiert Encoder und Referenz in Grad. Das Legacy-Profil rechnet konfigurierte Counts erst in Grad, dann in Radiant um. |
| Kraft und IMU | `raw_force` enthält den Zählwert des Geräts. Legacy-Umrechnungsfaktoren sind Konfigurationswerte. ROS-IMU-Einheiten sind m/s² und rad/s. |

Eine eingestellte Timerfrequenz beschreibt den Sollbetrieb. Ausführung,
Transport und Bestätigung durch das Gerät sind getrennt zu beobachten.
Messung von Rate und Aktualität siehe [Betriebsleitfaden](operation.md).

[Parameter und Launch-Dateien](ros_configuration.md) · [Nachrichten und Dienste](ros_interfaces.md)
