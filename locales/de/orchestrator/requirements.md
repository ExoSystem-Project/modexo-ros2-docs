# Anforderungen und Container { #requirements-containers }

Diese Seite gilt für das **Linux-Quellpaket vom 4. Dezember 2026** mit seiner
eigenständigen `compose.yaml` und `scripts/manage.sh`. Andere ModExo-Pakete
können abweichende Ports und Prozesse verwenden.

## Linux-Host { #linux-host }

| Anforderung | Prüfung |
| --- | --- |
| Linux und CPU-Architektur | Vorgesehen sind Ubuntu 22.04 oder 24.04 auf x86-64. Das Basisimage bietet ARM64, für dieses Paket liegt jedoch kein ARM64-Prüfergebnis vor. Andere Distributionen erfordern eine lokale Prüfung. |
| Docker Engine und Compose v2 | `docker info` erreicht den Docker-Daemon. `docker compose version` zeigt Compose v2. Eine älteste unterstützte Engine-Version ist für das Paket nicht ermittelt. |
| Buildx und BuildKit | `docker buildx version` muss funktionieren. Das Quellpaket kompiliert den Workspace beim Image-Build. |
| Bash, Python 3.10+, unzip und coreutils | Die Hostskripte verwenden Bash und die Python-Standardbibliothek. Das Paket wird per ZIP und SHA-256 geprüft. |
| Benutzer und Speicherplatz | Konfigurieren Sie das Paket als regulärer Benutzer. Verzeichnisse für persistente Daten müssen dessen UID/GID gehören und Schreibzugriff, Dateisperren und atomare Umbenennung ermöglichen. Planen Sie Platz für Image-Layer, Build-Cache, Sitzungsdaten und temporäre Exporte ein. |
| Netzwerkzugang beim Build | Der erste Build lädt das Basisimage und bezieht Komponenten von Docker Hub, Ubuntu- und ROS-APT-Quellen sowie PyPI. |

ROS 2, Compiler und Python-Laufzeitabhängigkeiten befinden sich im Container.
Der Orchestrator benötigt keine grafische Oberfläche. Gemessene
Mindestanforderungen für CPU, RAM und Speicherplatz liegen für diesen Stand
nicht vor. [Docker Engine installieren](https://docs.docker.com/engine/install/)

## Container-Eigenschaften { #container-attributes }

| Eigenschaft | Einstellung im Quellpaket |
| --- | --- |
| Compose-Projekt und Dienst | `modexo_orchestrator_handover` / `orchestrator` |
| Basisimage | `docker.io/library/ros:jazzy-ros-base-noble` |
| Digest des OCI-Index | `sha256:c7f97b40c5f31c00622bad14535a1fda6cc4d650f3c4c1b21e898cb68e68f75c` |
| Distribution und Plattform | ROS 2 Jazzy auf Ubuntu 24.04 Noble. OCI-Varianten `linux/amd64` und `linux/arm64/v8`. Maßgeblich ist die Architektur des Hosts. |
| Anwendungsimage | Lokaler Tag `modexo-orchestrator:handover-<revision>-<manifest>` mit jeweils 12 Zeichen. Der Start verwendet `pull_policy: never`. Image-Labels enthalten die vollständige Quell-SHA und die Manifest-SHA-256. |
| Build und Overlay | `colcon build --merge-install`, ohne Testziele für den Anwendungs-Build. Beim Start werden `/opt/ros/jazzy/setup.bash` und das vorkompilierte `/opt/eduexo_ws/install/setup.bash` geladen. |
| Einstiegspunkt und Benutzer | `/opt/handover/scripts/container_entrypoint.sh` wählt das Profil und delegiert an `runtime_session.sh`. Das Image verwendet die konfigurierte UID/GID des Hosts. |
| Netzwerk | `network_mode: host` ohne Compose-Portzuordnung. `ROS_AUTOMATIC_DISCOVERY_RANGE=LOCALHOST`. Das Paket liefert kein eigenes RMW-Profil und keine DDS-Sicherheitskonfiguration. |
| Prozesslebenszyklus | `init: true`, Stoppsignal `SIGINT`, 30 s Wartezeit, `restart: "no"`. Das Verwaltungsskript prüft den Recorder vor dem Stoppen oder Ersetzen des Erfassungscontainers. |
| Healthcheck | Prüft die Erreichbarkeit von `/eduexo/recording/library`. Intervall 15 s, Timeout 10 s, Startphase 30 s, vier Wiederholungen. Sensorbereitschaft wird über die [vollständige Erfassungsprüfung](operation.md#hardware-idle-acquisition) geprüft. |

### Abhängigkeiten des Images { #image-dependencies }

- **Build und Hilfsprogramme** — `build-essential`, `cmake`, `python3-colcon-common-extensions`,
  `python3-pytest`, `python3-venv`, `openssl`, `ca-certificates`.
- **ROS-Start und Typen** — `ros-jazzy-launch-ros`, `ros-jazzy-rosidl-default-generators`,
  `ros-jazzy-rosidl-default-runtime`, `ros-jazzy-diagnostic-msgs`, `ros-jazzy-sensor-msgs`.
- **Aufzeichnung und WebSocket** — `ros-jazzy-rosbag2`, `ros-jazzy-rosbag2-py`,
  `ros-jazzy-rosbag2-storage-sqlite3`, `ros-jazzy-rosbridge-server`.
- **Python-3.12-Hilfsumgebung** — `zeroconf==0.154.0`, `ifaddr==0.2.0`,
  `tornado==6.5.10` und `websocket-client==1.9.2`. Letzteres dient separaten
  Transporttests. Die Umgebung kann auf die ROS-Python-Pakete zugreifen.

Der Basisindex und die direkten Python-Abhängigkeiten sind fest vorgegeben.
APT-Versionen und transitive Python-Abhängigkeiten werden beim Build ermittelt.
Erfassen Sie danach mit `bash scripts/manage.sh versions` die Image-ID,
Architektur, Docker-Werkzeuge und installierten APT-, Python- und ROS-Pakete.

## Laufzeitprofile { #runtime-profiles }

| Profil | Erfassung und Namensraum | ROS-Domäne | ROS-TCP auf Loopback |
| --- | --- | --- | --- |
| `udp_mock` | Lokale UDP-Testquelle, `/eduexo_mock`. Fordert Encoder und Kraft mit `Send=3` an. | 44 | `127.0.0.1:10011` |
| `replay` | Wiedergabe der mitgelieferten `TestData.txt` mit Geschwindigkeit 1× bis zum Dateiende, `/eduexo_replay`. | 42 | `127.0.0.1:10000` |
| `hardware` | Konfiguriertes Gerät, `/eduexo`. Beginnt in Idle und fordert alle sechs Gruppen nach `full-acquisition-v1` an. | 42 | `127.0.0.1:10000` |
| `library` | Exporter, Aufzeichnungsbibliothek und ROS-TCP. Erfassung und laufender Recorder sind hier inaktiv. | 42 | `127.0.0.1:10000` |

Die Tabelle zeigt die von `configure.py` gesetzten Standardwerte. Prüfen
Sie nach einem Profilwechsel in `.env` auch ROS-Domäne und TCP-Port. Einige
Topics und Dienste haben profilübergreifend absolute Namen. Für parallele
Sitzungen reicht ein separater Namensraum allein nicht aus.

| Transport | Adresse oder Port | Profile |
| --- | --- | --- |
| EXO-UDP | Host empfängt auf UDP `2020`, Gerät auf UDP `2390` an der konfigurierten IPv4-Adresse. | Hardware |
| Mock-UDP | Loopback. Host empfängt auf `20211`, das Testgerät auf `23911`. | UDP-Mock |
| ROS-TCP | Loopback mit dem Port des jeweiligen Profils. | Alle vier |
| rosbridge WebSocket | Standardmäßig `ws://127.0.0.1:9091`. | Hardware, UDP-Mock |
| Bediener-HTTPS | Standardmäßig `https://127.0.0.1:9444`. Eine explizite LAN-Adresse des Hosts ist konfigurierbar. | Hardware, UDP-Mock mit profilabhängigen Funktionen |
| ROS-Discovery | Localhost in der gewählten ROS-Domäne. | Alle vier |

## Konfiguration und persistente Daten { #configuration-and-persistent-data }

Das Verwaltungsskript lädt die `.env` dieser Paketinstanz und entfernt
geerbte `MODEXO_*`-Variablen aus seinem Prozess. Compose übergibt die
Werte an den Container. Launch-Argumente und YAML konfigurieren die
einzelnen Knoten. Prüfen Sie die aufgelöste Konfiguration vor Build oder
Start mit `bash scripts/manage.sh config`.

| Host-Einstellung | Zweck |
| --- | --- |
| `MODEXO_MODE`, `MODEXO_ROS_DOMAIN_ID`, `MODEXO_TCP_PORT` | Profil, ROS-Discovery und Client-Verbindung. |
| `MODEXO_MOCK_REMOTE_PORT`, `MODEXO_MOCK_LOCAL_PORT` | Ports des UDP-Testgeräts und des Host-Empfängers. |
| `MODEXO_REMOTE_IP`, `MODEXO_WIRE_PROFILE` | Hardware-Gegenstelle und Protokoll, `legacy` oder `eduexo_json_6g_v1`. |
| `MODEXO_FIRMWARE_COMPATIBLE`, `MODEXO_LOCAL_STOP_VERIFIED` | Voraussetzungen für typisierte Hardware, zunächst beide `false`. |
| `MODEXO_GATEWAY_ADDRESS`, `MODEXO_GATEWAY_PORT`, `MODEXO_ROSBRIDGE_PORT` | Bind-Adresse und Port des Bediener-Gateways sowie Loopback-Port von rosbridge. |
| `MODEXO_IMAGE`, `MODEXO_SOURCE_REVISION`, `MODEXO_PACKAGE_SHA256`, `MODEXO_PLATFORM` | Lokale Image-ID, Herkunft von Quelle und Paket sowie Zielarchitektur. |
| `MODEXO_DATA_ROOT`, `MODEXO_UID`, `MODEXO_GID` | Privates Host-Datenverzeichnis, Benutzer- und Gruppen-ID. |

Das Standardverzeichnis ist `~/.local/share/modexo/orchestrator_handover_20261204`.
Die Quellverzeichnisse für die Bind-Mounts müssen vor dem Start existieren.

| Unterverzeichnis in `MODEXO_DATA_ROOT` | Containerziel | Inhalt |
| --- | --- | --- |
| `identity` | `/config/network` | Lokale Gateway-Identität und Vertrauensdaten gekoppelter Clients. |
| `control` | `/control-config` | Referenzgrenzen, Gerätekatalog und persistente Folge typisierter Befehle. |
| `recordings` | `/recordings` | Sitzungs-Bags, Manifeste, Bibliotheks- und Exportdaten. |

Die drei Verzeichnisse bleiben beim Austausch des Containers erhalten.
Bewahren Sie sie bei Updates auf und schließen Sie REC vor einer Sicherung
der aktuellen Sitzung ab. Verwenden Sie für isolierte Tests einen eigenen
Datenpfad. Schlüssel, Gerätekonfiguration und reale Aufzeichnungen sind privat.
