# Betrieb und Fehlersuche { #operation-troubleshooting }

Führen Sie die Beispiele aus dem entpackten, konfigurierten Linux-Quellpaket
vom 4. Dezember 2026 mit bereits gebautem Image aus. Vergleichen Sie Profil,
Container und Endpunkte mit den [Anforderungen](requirements.md).

## Mit dem UDP-Mock beginnen { #start-with-the-udp-mock }

Prüfen Sie `MODEXO_MODE=udp_mock` in `.env`. Standardmäßig verwendet dieses
Profil ROS-Domäne 44, TCP `127.0.0.1:10011` und UDP-Loopback 23911/20211.
Verwenden Sie zwei getrennte Terminals.

**Terminal 1 — starten und Logs beobachten**

<!-- include: mock_start -->

Verwenden Sie `start`, wenn für diese Paketinstanz noch kein Container
existiert. Bei laufendem Container genügen die Logs. Für einen gestoppten
Container oder Profilwechsel verwenden Sie das abgesicherte `recreate`.

**Terminal 2 — Verfügbarkeit und ROS-Graph prüfen**

<!-- include: mock_status -->

`health` meldet Erfolg, wenn der Bibliotheksdienst erreichbar ist.
`status` listet den Graphen auf und zeigt in diesem Profil den Gateway-Status.
`shell` lädt Jazzy und das passende Workspace-Overlay. Prüfen Sie darin den
Graphen mit lesenden ROS-Befehlen.

<!-- include: mock_inspect -->

Bei Standardkonfiguration sind Jazzy, Domäne 44 und Localhost-Discovery
zu erwarten. Aktuelle Erfassungs- und Relay-Samples tragen `source: udp_mock`.
Das Testgerät pausiert nach rund 15 s für etwa 1 s und sendet dann wieder.
Beobachten Sie Unterbrechung und Erholung in den Logs. Exit-Code 124 bei der
begrenzten `hz`-Messung beendet das Beobachtungsfenster. Bei `echo --once`
zeigt er an, dass innerhalb des Fensters keine Nachricht eingegangen ist.

Der Mock fordert `ENC` und `FOR` an. Damit lassen sich UDP-Parsing und
ROS-Graph ohne physisches Gerät prüfen. Ein gültiges Relay-Sample bestätigt
den ROS-seitigen Weiterleitungspfad. Game-Eingabe erfordert einen Test mit
einem kompatiblen Player.

## Wiedergabe und Bibliothek { #replay-and-library }

Schließen Sie eine laufende REC ab und stoppen Sie die Laufzeit über die
ursprüngliche Paketinstanz.

<!-- include: profile_stop -->

Setzen Sie `MODEXO_MODE` in `.env` auf `replay` oder `library`. Die
dokumentierten Standardwerte sind `MODEXO_ROS_DOMAIN_ID=42` und
`MODEXO_TCP_PORT=10000`. Starten Sie das gewählte Profil über die
abgesicherten Befehle.

<!-- include: profile_restart -->

Beobachten Sie bei Replay `/eduexo_replay/telemetry` während der Wiedergabe.
Der Datensatz läuft einmal bis zum Dateiende, danach altern die letzten
Samples aus. Das Unity-Relay behält den Standardnamen am Ausgang.

Prüfen Sie im Bibliotheksprofil `bash scripts/manage.sh health`. Öffnen Sie
anschließend `bash scripts/manage.sh shell`, um die Sitzungen aufzulisten.

<!-- include: library_list -->

Eine erfolgreiche Antwort enthält `sessions`, gegebenenfalls als leere
Liste, sowie den Aufzeichnungspfad auf dem Host. Verwenden Sie für die
Prüfung oder den Export die IDs abgeschlossener Sitzungen. Im
Bibliotheksprofil laufen Exporter und ROS-TCP, daher greift beim Stoppen
keine Recorder-Sperre.

## Hardware-Erfassung in Idle { #hardware-idle-acquisition }

Nutzen Sie Hardware nach erfolgreicher Softwareprüfung und nachdem
Firmwareprofil, IPv4-Adresse und unabhängiger lokaler Stopp der Anlage
bestätigt wurden. Schließen Sie REC vorher ab und stoppen Sie das alte Profil
über seinen Launcher. Prüfen Sie auf einem zweiten PC Quellstand und Image.
Vorkompilierte Images oder Player sind getrennt und mit Integritätsprüfung
zu übertragen.

Verwenden Sie `MODEXO_MODE=hardware`, `MODEXO_ROS_DOMAIN_ID=42`,
`MODEXO_TCP_PORT=10000` und die bestätigte `MODEXO_REMOTE_IP`.
`MODEXO_WIRE_PROFILE=eduexo_json_6g_v1` setzt nachgewiesene
Firmwarekompatibilität und einen bestätigten unabhängigen lokalen Stopp
voraus. Die beiden Flags dokumentieren diese Voraussetzungen. Bei
Legacy-Hardware verwenden Sie das passende `legacy`-Profil und die
bestätigte Encoder-Umrechnung. Beide Hardwareprofile fordern sechs Gruppen an.

**Terminal 1 — Erfassung starten und Logs geöffnet lassen**

<!-- include: hardware_start -->

Erwartet werden `Type=0 (Idle)`, `Send=63` und sechs angeforderte Gruppen.
Im typisierten Profil fordert Typ 0 Idle an, während `Send=63` die
Erfassungsrichtlinie bezeichnet. Der Startlog meldet die Bereitschaft
gesondert, während die Erfassung weiterläuft.

**Terminal 2 — vollständige Erfassung passiv prüfen**

<!-- include: hardware_check -->

Das Tool abonniert sechs Sekunden lang rohe ROS-Telemetrie, Unity-Relay,
dedizierte IMU, Bridge-Diagnosen und `SystemState`. Bei typisierter Hardware
prüft es auch den Sendestatus. Es nutzt ausschließlich ROS-Abonnements.

Vergleichen Sie **ROS** und **UNITY**. UNITY steht für das ROS-Relay, das
Game versorgt. Halten Sie für alle sechs Gruppen Empfang, Wertverfügbarkeit,
Sample-Anzahl und beobachtete Rate fest. Erfassen Sie auch Alter, Quelle und
Sitzung.

| Von `Send=63` angeforderte Gruppe | Maskenbit | Erwartung |
| --- | ---: | --- |
| `ENC` | 1 | Gültiges und empfangenes Encoder-Sample des Ellbogens. |
| `FOR` | 2 | Gültiger Messwert des Kraftkanals. |
| `EMG1` | 4 | Gruppe und Messwert für EMG-Kanal 1 verfügbar. |
| `EMG2` | 8 | Gruppe und Messwert für EMG-Kanal 2 verfügbar. |
| `IMU` | 16 | Werte verfügbar, zusätzlich aktuelles `/eduexo/imu`-Sample. |
| `ACT` | 32 | Gruppe empfangen. Der Wert kann in Idle fehlen. |

Erwartet werden **6/6 Gruppen**, `missing=none`, gültige und aktuelle
Telemetrie und Relay-Daten, ein aktueller `SystemState` mit `OK` und
angefordertem Idle sowie abschließend `PASS`. Wichtige Samples müssen
höchstens 0,5 s alt sein. Bei typisierter Hardware gehören eine aktuelle
Gerätemeldung Modus 0 und passender Typ-0-Sendestatus zur Idle-Basis. Fehlende
oder leere EMG- und IMU-Werte verhindern die vollständige Freigabe. Halten Sie
bei einem Fehler die Maske bei und prüfen Sie die betroffene Stufe.

REC ist beim Start der Erfassung inaktiv. Prüfen Sie vor der Aufzeichnung
die Speicherfelder einschließlich IMU und Rohpaketen und behalten Sie bewusst
gewählte Einstellungen bei. Warten Sie nach REC auf den Abschluss und
stoppen Sie mit `bash scripts/manage.sh stop`. Ctrl+C beim Beobachten
der Logs beendet nur die Log-Anzeige. Der Container läuft weiter.

## Fehlersuche { #troubleshooting }

| Beobachtung | Nächste Prüfung |
| --- | --- |
| Docker nicht erreichbar oder Zugriff verweigert | `docker info`, Compose v2 und Buildx prüfen. Tatsächliche Fehler und Host-Version festhalten. |
| Port belegt oder andere Paketinstanz verwaltet den Container | Zuständige Instanz ermitteln und REC abschließen. Danach über deren Launcher stoppen. Der Container verwendet Host-Ports. |
| Knoten oder Topics fehlen | `ROS_DISTRO`, `ROS_DOMAIN_ID`, Discovery-Bereich, Namensraum und Overlay in `manage.sh shell` mit der [Profiltabelle](requirements.md#runtime-profiles) vergleichen. |
| Topic vorhanden, aber `echo` ohne Daten | Publisher, Abonnenten und QoS per `ros2 topic info <topic> --verbose` prüfen. Für Erfassung Best Effort verwenden und Alter, Gültigkeit sowie Quelle prüfen. |
| Telemetrie aktuell, Relay fehlt | `unity_bridge`, Eingabenamensraum, erwartete Quelle und Aktualität prüfen. Das Relay-Topic vor dem Client untersuchen. |
| Healthcheck erfolgreich, Erfassungsprüfung fehlgeschlagen | In beiden Terminals Diagnosen und Gruppen prüfen. Hardwareprofil, Firmware/Einheiten, IPv4-Adresse und verfügbare aktuelle Werte vergleichen. |
| Stoppen oder Ersetzen blockiert | Zuständigen Recorder ermitteln und nach Abschluss auf aktuelles `IDLE` oder `COMPLETED` warten. Fehlender oder veralteter Status blockiert den Wechsel ebenfalls. |

## Prüfnachweis { #verification-record }

Halten Sie Datum, Bediener, Host/Architektur, Docker-/Compose-Versionen,
Image-ID, Quellrevision, Profil, Raten und Ausgabe fest. Dokumentieren Sie
Smoke-Tests, ROS-Mock, Wiedergabe, Hardware und Client-Tests gesondert.
Veröffentlichen Sie keine realen Geräteadressen, Zugangsdaten oder Aufzeichnungen.

| Stufe | Evidenz für diese Ausgabe |
| --- | --- |
| Quelle und Paket | Die Paketprüfung vom 4. Dezember dokumentiert Integrität, Manifest und Compose-Konfiguration. Die zugehörigen Quellprüfungen testeten Offline-Fixtures. Das sind historische Ergebnisse. |
| Jazzy, Mock und Wiedergabe | Für diese Ausgabe liegt kein neuer Lauf vor. Der Bediener kann auf dem Linux-Zielhost `bash scripts/manage.sh test` im isolierten Testcontainer ausführen und die Ausgabe sowie Live-Beobachtungen anhängen. |
| Physische Erfassung | Für diese Ausgabe nicht geprüft. Auf der passenden Anlage führt der Bediener die Idle-Prüfung mit zwei Terminals aus und protokolliert sie. |
| Game oder Remote-Dashboard | Für diese Ausgabe nicht geprüft. Relay und Dienste zeigen den Orchestrator-Teil. Für den Client ist ein Test mit der passenden Anwendung nötig. |

Für diesen Quellstand sind die Idle-Anforderung des passiven Beobachters
und die typisierte Steuerungsansicht getrennt. Bei einigen Gateway-Daten
sind Herkunfts- und Aktualitätsprüfungen noch unvollständig. Bewerten Sie
jede Stufe anhand ihrer eigenen Live-Nachweise.
