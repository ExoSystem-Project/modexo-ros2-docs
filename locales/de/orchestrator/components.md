# Komponenten { #components }

Die Laufzeit startet die Komponenten des ROS-Workspaces in getrennten
Prozessen. ROS 2 verbindet sie über Topics für Datenströme und **Dienste**
für Anfragen mit Antwort. Eine **Launch-Datei** startet Knoten und übergibt
ihnen die Konfiguration. Die [ROS-Referenz](ros_reference.md) enthält Namen,
Typen und Profile.

## Erfassung und Beobachtung { #acquisition-and-observation }

| Komponente | Eingaben und Ausgaben | Verhalten bei fehlenden Daten |
| --- | --- | --- |
| `hardware_bridge` | Verwaltet den UDP-Socket, filtert nach konfigurierter Gegenstelle, parst Pakete und prüft Quellzeit und Reihenfolge. Veröffentlicht `ExoTelemetry`, verfügbare `JointState`- und `Imu`-Messungen sowie Diagnosen. Im typisierten Hardwareprofil prüft sie Gerätebefehle abschließend. | Fehlerhafte, veraltete oder unpassende Samples gelten nicht als aktuell. Angeforderte und empfangene Gruppen sowie verfügbare Werte bleiben sichtbar. |
| `telemetry_monitor` | Prüft Aktualität, Raten, Quelle, Reihenfolge und verfügbare Gruppen. Startet bei Erfassung oder Wiedergabe. | Der Diagnosezustand zeigt Warten, veraltete oder ungültige Daten an. |
| `state_orchestrator` | Abonniert Erfassung und Diagnosen. Veröffentlicht `/eduexo/system_state` nominell mit 10 Hz einschließlich Quelle, Sitzung und Verbindungszustand. | Die passive Zusammenfassung verwendet standardmäßig eine Aktualitätsgrenze von 0,5 s. Das Anforderungsfeld gehört zur Idle-Basis des Beobachters. Den typisierten Steuerungszustand zeigen Steuerungsansicht und Sendestatus. |
| `unity_bridge` | Leitet akzeptierte Telemetrie zuverlässig mit Queue-Tiefe 1 nach `/eduexo/unity/telemetry` weiter. Der ROS-TCP-Endpunkt stellt sie Game bereit. | Veraltete oder ungültige Samples werden verworfen. Bei ausbleibenden aktuellen Daten kann der Client ein Timeout melden. |
| UDP-Testgerät und `testdata_replay` | Der Mock simuliert das UDP-Gerät. Replay liest den mitgelieferten Datensatz und veröffentlicht direkt in ROS. | Beim Mock ist eine kurze Unterbrechung mit Wiederaufnahme vorgesehen. Replay beendet die Veröffentlichung am Dateiende. |

## Client- und Steuerungspfade { #client-and-control-paths }

```mermaid
flowchart TB
    DASH["Dashboard-Backend"]
    GAME["Game"]
    BRIDGE["Hardware-Bridge · Befehlsprüfung"]
    EXO["EduExo · eingebetteter Controller"]
    ROS["ROS-Topics und -Dienste"]
    HTTPS["HTTPS-Zugang · gekoppelte Identität"]
    WS["rosbridge · Telemetrie"]
    TCP["ROS-TCP-Endpunkt"]
    POLICY["Normalisierte Steuerung"]
    EXO -->|"UDP-Telemetrie"| BRIDGE
    BRIDGE --> ROS
    ROS --> WS --> DASH
    ROS <--> TCP <--> GAME
    DASH -->|"Autorisierte Anfrage"| HTTPS --> POLICY
    ROS -->|"Beobachtung und Kontext"| POLICY
    POLICY -->|"Kurzlebige ROS-Steuerungsanforderung"| BRIDGE
    BRIDGE -->|"Geprüfte UDP-Anfrage"| EXO
```

- **Game-Relay und TCP-Endpunkt** — Game liest weitergeleitete Sensordaten
  und kann zulässige Beobachtungen, Samples und Ereignisse liefern. Die
  TCP-Verbindung und die UDP-Erfassung des Geräts sind unabhängig.
- **rosbridge** — Stellt bei Hardware und Mock einen WebSocket auf Loopback
  bereit. Der Telemetrieadapter von Dashboard verwendet ihn für Abonnements.
  Die Client-Kompatibilität hängt von Transport und Quelle ab.
- **Bediener-Gateway** — Verwendet HTTPS mit gegenseitiger TLS-Authentifizierung
  per Zertifikat. Bedieneranfragen benötigen die Rolle `dashboard-operator`.
  Kopplung, eine gültige zeitlich begrenzte Bedienerberechtigung und passender
  Steuerungskontext sind eigenständige Voraussetzungen. Mock und Legacy
  bieten keine typisierte Regelung des Gain am physischen Gerät.
- **Normalisierter Koordinator** — Verknüpft im typisierten Hardwareprofil
  Bedienerpräsenz, Kalibrierung und aktuelle Erfassung mit der gewählten
  manuellen Referenz oder Game-Beobachtung. Eine gültige Anwendung erzeugt
  eine kurzlebige Steuerungsanforderung. Fehlende Präsenz, veraltete
  Pflichtdaten oder ein Kontextwechsel erfordern eine erneute Anwendung.
- **Abschließende Geräteprüfung** — Die Hardware-Bridge prüft Gültigkeitsdauer,
  Quelle und Sitzung, Encoder und Kraft, Grenzwerte, persistente Befehls-IDs und
  Rückmeldungen. Typ 0 fordert Idle an. Vor der Übertragung des angeforderten
  Gain muss das Gerät die Aktivierung bestätigen. Ein Firmwarebericht oder eine
  passende `LastID` ist ein Protokollnachweis. Bewegung und Stoppzeit sind
  unabhängig zu prüfen.

Der typisierte Controller hat eine nominelle Periode von 20 ms. Die
periodische ROS-Steuerungsanforderung gilt 100 ms. Der eingebettete Controller
und der unabhängige lokale Stopp bleiben für die lokale Sicherheit zuständig.
`Send=63` bezeichnet die Erfassungsrichtlinie und wird im typisierten JSON als
solche ausgewertet. Typ 5 mit Gain null und Typ 0 für Idle haben auf dem Gerät
unterschiedliche Bedeutung.

Der ältere `mode_orchestrator` koordiniert ein separates, explizit gewähltes
Modusexperiment mit ROS-Anfragen und befristeten Referenzen. Simulierter
Standby und M3-Netzwerkzugang/WSS verwenden ebenfalls eigene Launch-Pfade.
Sie werden in der Quellreferenz aufgeführt und liegen außerhalb der vier
Profile des Quellpakets.

## Aufzeichnung und Export { #recording-and-export }

`session_recorder` startet mit der Beobachtung und öffnet einen Bag erst
nach einer ausdrücklichen REC-Anfrage. Der Prozess abonniert Erfassung,
Status und optionalen Game-Kontext und schreibt über eine begrenzte Queue
nach rosbag2/SQLite. Die Auswahl bestimmt, welche Datenkopien gespeichert
werden. IMU und Rohpakete müssen bei Bedarf mit ausgewählt werden.
REC-Anfrage, bestätigtes `RECORDING`, Pause, Abschluss und `COMPLETED`
sind getrennte Zustände.

Die Schreibqueue fasst bis zu 1.024 Nachrichten. Die Aufzeichnung wird alle
60 s geteilt. Der Client, dem die Aufzeichnung gehört, sendet nominell mit
2 Hz einen Heartbeat. Nach 2 s ohne Heartbeat schließt der Recorder die
Sitzung als unvollständig ab. Überlauf und Speicherfehler erscheinen im
Status. `COMPLETED` zeigt an, dass der Writer geschlossen und die
abschließenden Metadaten gespeichert wurden.

`session_exporter` stellt die Aufzeichnungsbibliothek in einem separaten
Prozess bereit. Er listet abgeschlossene Sitzungen auf und nutzt für
Exportaufträge temporäre Arbeitsdaten, damit der Quell-Bag unverändert
bleibt. Das Bibliotheksprofil nutzt diesen Pfad ohne angeschlossenes EXO.
Der Bag enthält keine lückenlose Historie normalisierter Anforderungen
und ihrer Bestätigungen.

## Zustände im Betrieb prüfen { #state-to-check-during-operation }

| Frage | Nachweis |
| --- | --- |
| Ist der Dienst verfügbar? | Containerstatus und Erreichbarkeit von `/eduexo/recording/library`. |
| Ist die EXO-Telemetrie aktuell? | Alter der Zeitstempel in Telemetrie und Relay, Quelle/Sitzung, Gruppenverfügbarkeit, Diagnosen und separater IMU-Strom. |
| Meldet das Gerät Idle? | Aktuelle Modusmeldung des Geräts, bei typisierter Hardware auch die zugehörige Sendephase. |
| Liegt eine gültige Steuerungsberechtigung vor? | Aktuelle Gateway-Berechtigung, Steuerungskontext, Anforderung und Bridge-Status. |
| Läuft REC oder ist sie abgeschlossen? | Aktueller `/eduexo/recording/status` der zuständigen Laufzeit. |

Der [Betriebsleitfaden](operation.md) beschreibt die lesenden Prüfungen und
die Nachweise für einen Profilwechsel.
