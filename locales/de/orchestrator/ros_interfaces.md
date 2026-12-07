# Nachrichten- und Dienstkatalog { #message-service-catalog }

Das Schnittstellenpaket generiert ROS-Typen aus den Workspace-Definitionen.
Nachrichten transportieren Felder auf Topics. Bei einem Dienst trennt `---`
Anfrage und Antwort. Hier stehen die deklarierten Felder und Konstanten.
Die installierte Definition mit Kommentaren sehen Sie in der Paket-Shell
mit `ros2 interface show eduexo_interfaces/msg/ExoTelemetry` oder
`ros2 interface show eduexo_interfaces/srv/StartRecording`. Endpunkte
finden Sie im [ROS-Graphen](ros_reference.md).

Bei `ExoTelemetry` sind Host-Zeitstempel und Sequenz von der Gerätelaufzeit
zu unterscheiden. Das Legacy-Array `available` verwendet die Reihenfolge
SHFE, EFE, REFSHFE, REFEFE, TORQUE, EMG1, EMG2, U, TAU, MODE, TIME.
`false` markiert einen nicht verfügbaren Wert. Encoder-/Kraft-Rohwerte,
Aktuator und IMU besitzen eigene Flags. Null kann ein gültiger Messwert sein.
`efe_rad` gibt den umgerechneten Winkel unabhängig von der Eingabeeinheit in
Radiant an.

Die semantischen Konstanten in `SystemState` und der vom Gerät gemeldete
`device_control_mode` gehören zu getrennten Wertebereichen. Ein Bericht
dokumentiert den Protokollzustand. Die tatsächliche Bewegung wird
unabhängig geprüft.

## Nachrichten { #messages }

### `CommandReceipt`

Legacy-Bestätigung der Bridge mit Befehls-ID und Annahmegrund. Die physische Ausführung wird separat gemessen.

<!-- include: commandreceipt -->

### `ControlCommand`

Kurzlebiger Legacy-Steuerbefehl für eine bestimmte Quelle und Sitzung.

<!-- include: controlcommand -->

### `ControlReference`

Legacy-Steuerreferenz mit Identität des Anfragenden, Winkel und Gültigkeitsdauer.

<!-- include: controlreference -->

### `ExoCalibration`

Versionierter gemeinsamer Kalibrierungskontext und Referenzgrenzen in Radiant.

<!-- include: exocalibration -->

### `ExoDeviceState`

Effektive Gegenstelle, Erfassungssitzung, Übergangsstatus und Recorder-Bereitschaft.

<!-- include: exodevicestate -->

### `ExoTelemetry`

Typisierte Erfassung mit Host-Empfangsidentität, verfügbarer Gerätelaufzeit, Winkel in Radiant, Rohwerten und Verfügbarkeitsflags.

<!-- include: exotelemetry -->

### `GameEvent`

Einzelnes Game-Ereignis mit Lauf-ID und optionalen Kontextmetadaten.

<!-- include: gameevent -->

### `GameSample`

Periodische Game-Beobachtung mit Lauf-ID, Sequenz, Spielzeit und optionalem EXO-Kontext.

<!-- include: gamesample -->

### `JsonTransmissionStatus`

Sendephase der Bridge, Nutzdaten, blockierte Steuergeneration sowie Annahme- und RTT-Beobachtung.

<!-- include: jsontransmissionstatus -->

### `ModeControlState`

Zustand, Referenz und Übergangsgrund der Legacy-Modussteuerung.

<!-- include: modecontrolstate -->

### `NormalizedControlIntent`

Befristete normalisierte Anforderung mit Berechtigung, Quelle/Sitzung, Kalibrierung, Referenz und Gain.

<!-- include: normalizedcontrolintent -->

### `RecordingStatus`

Writer-Zustand mit Recorder- und Sitzungs-ID, Sequenz und Speicherstatus.

<!-- include: recordingstatus -->

### `SystemState`

Passive Beobachtung von Quellverbindung, Sitzung und angefordertem oder gemeldetem Modus.

<!-- include: systemstate -->

## Dienste { #services }

### `ExportRecording`

CSV- oder TXT-Export einer abgeschlossenen Sitzung anfordern und relativen Ausgabepfad erhalten.

<!-- include: exportrecording -->

### `ManageExoCalibration`

Begrenzte Operation auf gemeinsame Kalibrierungsmetadaten mit Status oder Antwort.

<!-- include: manageexocalibration -->

### `RecordingCommand`

Benannte Metadaten- oder Aufzeichnungsaktion mit JSON-Nutzdaten. Verfügbare Aktionen hängen vom Anbieter ab.

<!-- include: recordingcommand -->

### `RequestMode`

Fordert einen Modus im Legacy-Experiment an. Die Antwort zeigt die Annahme durch den Dienst.

<!-- include: requestmode -->

### `SelectExoDevice`

Wählt eine bestätigte IPv4-Adresse mit aktueller Quelle/Sitzung und erwarteter Revision.

<!-- include: selectexodevice -->

### `StartRecording`

Fordert eine Aufzeichnung mit Gruppenauswahl und Konfiguration an. Aktueller Recorder-Status bestätigt den Start.

<!-- include: startrecording -->

### `StopRecording`

Fordert den Abschluss einer bestimmten Aufzeichnungssitzung an.

<!-- include: stoprecording -->
