# Parameter und Launch-Dateien { #parameters-launch-files }

Ein ROS-**Parameter** konfiguriert einen Knoten. Ein **Launch-Argument**
konfiguriert eine Launch-Datei, die damit einen oder mehrere Knotenparameter
setzen kann. Diese Seite nennt die im Quellcode deklarierten Standardwerte.
Explizite Werte aus dem [Profil und Compose](requirements.md#configuration-and-persistent-data)
haben beim Start Vorrang.

Prüfen Sie die effektiven Einstellungen in `manage.sh shell` mit
`ros2 param list <node>` und `ros2 param get <node> <parameter>`.
`ros2 launch eduexo_bringup <launch-file> --show-args` listet die verfügbaren
Launch-Argumente. Die meisten Parameter konfigurieren Ressourcen beim Start.
`use_sim_time` ist ein ROS-Standardparameter, der hier bei Bedarf auf
`false` gesetzt wird. `NaN` kennzeichnet einen noch nicht gesetzten
Legacy-Grenzwert. Der typisierte JSON-Regler nutzt einen eigenen 20-ms-Timer.

## Knotenparameter { #node-parameters }

### `hardware_bridge`

Verwaltet UDP-Gegenstelle und Bind-Adresse, Erfassungsraten und Einheiten. Die letzten Zeilen gehören zum separaten Legacy-Modus.

| Parameter | Deklarierter Standardwert |
| --- | --- |
<!-- include: hardware_bridge -->

### `isolated_motor_bridge`

Erbt die Parameter der Hardware-Bridge und ergänzt zwei Kennzeichen für die isolierte Diagnose.

| Parameter | Deklarierter Standardwert |
| --- | --- |
<!-- include: isolated_motor_bridge -->

### `fake_monitor`

Beobachtet die synthetischen Gelenkdaten in der eigenständigen Demo.

| Parameter | Deklarierter Standardwert |
| --- | --- |
<!-- include: fake_monitor -->

### `telemetry_monitor`

Überwacht typisierte Erfassung oder Replay. Das jeweilige Profil kann die erwartete Quelle ändern.

| Parameter | Deklarierter Standardwert |
| --- | --- |
<!-- include: telemetry_monitor -->

### `mode_orchestrator`

Konfiguriert Quelle, Grenzwerte und Zeitverhalten der experimentellen Legacy-Steuerung.

| Parameter | Deklarierter Standardwert |
| --- | --- |
<!-- include: mode_orchestrator -->

### `session_exporter`

Liest Sitzungen der gewählten Quelle. Der Host-Pfad wird, falls angegeben, in Exportmetadaten aufgenommen.

| Parameter | Deklarierter Standardwert |
| --- | --- |
<!-- include: session_exporter -->

### `session_recorder`

Wählt Eingabenamensraum, Quelle und Speicherpfad. Konfiguriert Schreibqueue und Teilungsintervall.

| Parameter | Deklarierter Standardwert |
| --- | --- |
<!-- include: session_recorder -->

### `state_orchestrator`

Wählt die Erfassungsquelle für den passiven Systemzustand sowie Startfrequenz und Timeout.

| Parameter | Deklarierter Standardwert |
| --- | --- |
<!-- include: state_orchestrator -->

### `fake_exo_state_publisher`

Erzeugt eine Sinusschwingung für die separate JointState-Demo.

| Parameter | Deklarierter Standardwert |
| --- | --- |
<!-- include: fake_exo_state_publisher -->

### `semantic_state_scenario`

Veröffentlicht simulierte Zustände auf einem isolierten Topic.

| Parameter | Deklarierter Standardwert |
| --- | --- |
<!-- include: semantic_state_scenario -->

### `testdata_replay`

Spielt die Eingabedatei ab und konfiguriert Abfrage, Diagnose und Kompatibilitätsausgabe.

| Parameter | Deklarierter Standardwert |
| --- | --- |
<!-- include: testdata_replay -->

### `unity_bridge`

Wählt Ein- und Ausgabe-Topics, Quelle und Rate des zuverlässigen Telemetrie-Relays.

| Parameter | Deklarierter Standardwert |
| --- | --- |
<!-- include: unity_bridge -->

### `server`

Standardwerte des mitgelieferten TCP-Servers. Das Quellpaket übergibt Loopback und Profilport.

| Parameter | Deklarierter Standardwert |
| --- | --- |
<!-- include: server -->

## Launch-Argumente { #launch-arguments }

Die Tabellen zeigen die Standardwerte vor den Anpassungen des Quellpakets. `REQUIRED` kennzeichnet einen zwingend anzugebenden Wert.

### `hardware_telemetry.launch.py`

Bridge und Monitor. Hardware-YAML vor expliziten Launch-Werten. Typisierte Hardware verwendet Grad als Eingabeeinheit.

| Argument | Launch-Standardwert |
| --- | --- |
<!-- include: hardware_telemetry_launch -->

### `json_control_mock.launch.py`

Separates JSON-Experiment auf Loopback mit optionalem Koordinator. Protokolle `json_v1` und `eduexo_json_6g_v1`.

| Argument | Launch-Standardwert |
| --- | --- |
<!-- include: json_control_mock_launch -->

### `json_control_test.launch.py`

JSON-Mock mit Unity-Relay und TCP-Verbindung. Gleiche Protokollauswahl wie beim JSON-Mock.

| Argument | Launch-Standardwert |
| --- | --- |
<!-- include: json_control_test_launch -->

### `mode_bench.launch.py`

Separater Legacy-Mock mit festem Loopback und begrenzten Testwerten.

Diese Launch-Datei deklariert keine Argumente.

### `record_telemetry.launch.py`

Eigenständige rosbag2-CLI-Aufzeichnung des gewählten Erfassungsnamensraums.

| Argument | Launch-Standardwert |
| --- | --- |
<!-- include: record_telemetry_launch -->

### `recording_library.launch.py`

Exporter und TCP-Endpunkt auf Loopback ohne Erfassung.

| Argument | Launch-Standardwert |
| --- | --- |
<!-- include: recording_library_launch -->

### `session_observation.launch.py`

Passiver Zustandsbeobachter, Recorder auf Anforderung und Exporter.

| Argument | Launch-Standardwert |
| --- | --- |
<!-- include: session_observation_launch -->

### `synthetic_demo.launch.py`

Synthetischer JointState-Publisher mit Monitor.

| Argument | Launch-Standardwert |
| --- | --- |
<!-- include: synthetic_demo_launch -->

### `telemetry_monitor.launch.py`

Passiver Telemetriemonitor. Quellenwahl `replay`, `hardware` oder `udp_mock`.

| Argument | Launch-Standardwert |
| --- | --- |
<!-- include: telemetry_monitor_launch -->

### `testdata_replay.launch.py`

Dateiwiedergabe und Telemetriemonitor. Ein Dateipfad ist erforderlich.

| Argument | Launch-Standardwert |
| --- | --- |
<!-- include: testdata_replay_launch -->

### `udp_mock.launch.py`

Lokales UDP-Testgerät, Bridge und Monitor. Das Quellpaket überschreibt die Standard-UDP-Ports.

| Argument | Launch-Standardwert |
| --- | --- |
<!-- include: udp_mock_launch -->

### `unity_debug.launch.py`

Geprüftes Telemetrie-Relay und TCP-Endpunkt.

| Argument | Launch-Standardwert |
| --- | --- |
<!-- include: unity_debug_launch -->

### `endpoint.py`

Mitgelieferter generischer TCP-Endpunkt mit `ROS_IP=0.0.0.0` und `ROS_TCP_PORT=10000`. Das Quellpaket nutzt seine Loopback-Launch-Dateien.

Diese Launch-Datei deklariert keine Argumente.

## Deklarierte Paketabhängigkeiten { #declared-package-dependencies }

Grundlage sind die Paketmanifeste der festgelegten Revision. Den tatsächlichen APT-Bestand des Images zeigt `manage.sh versions`.

| Paket | Build-Typ | Abhängigkeiten |
| --- | --- | --- |
<!-- include: package_dependencies -->
