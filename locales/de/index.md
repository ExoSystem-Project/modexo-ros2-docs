---
title: Übersicht
---

# ModExo Orchestrator { #modexo-orchestrator }

Öffentliche Dokumentation eines 6G-life-Konnektivitätsprojekts mit ModExo
und EduExo. Sie umfasst den ROS-2-Orchestrator, das Dashboard, das Game
und die Exoskelett-Hardware. Diese Ausgabe beginnt mit dem Orchestrator.

Der Orchestrator läuft auf einem Linux-Host. Er empfängt Telemetrie vom
EduExo-Exoskelett, veröffentlicht sie in ROS 2, stellt Statusinformationen für
kompatible Clients bereit und koordiniert die Aufzeichnung und den Export von
Sitzungen. Die Hardware-Bridge verwaltet die UDP-Verbindung zum Gerät. Die
lokale Regelung verbleibt beim eingebetteten Controller.

[Komponenten verstehen](orchestrator/components.md){ .md-button .md-button--primary }
[Sitzung prüfen](orchestrator/operation.md){ .md-button }
[ROS-Schnittstelle finden](orchestrator/ros_reference.md){ .md-button }

## Datenfluss { #how-data-flows }

```mermaid
flowchart TB
    EXO["EduExo"]
    ORCH["Orchestrator · ROS 2 Jazzy"]
    GAME["Game"]
    DASH["Dashboard"]
    EXO <-->|"UDP"| ORCH
    ORCH -->|"ROS-TCP"| GAME
    ORCH -->|"rosbridge-WebSocket"| DASH
```

Ein ROS-**Knoten** hat eine bestimmte Aufgabe. Knoten tauschen
Nachrichtenströme aus, indem sie benannte **Topics** veröffentlichen oder
abonnieren. Mehrere Knoten lesen die Telemetrie direkt aus dem ROS-Graphen.
Der Zustandsbeobachter veröffentlicht zusätzlich eine Zusammenfassung.

Der [Komponentenleitfaden](orchestrator/components.md#client-and-control-paths)
erläutert den separaten HTTPS-Zugang für Bediener und die Prüfungen zwischen
einer Steuerungsanforderung und dem Gerät. Die verfügbaren Endpunkte hängen
vom [Profil](orchestrator/requirements.md#runtime-profiles) ab.

## Stand der Dokumentation { #documentation-baseline }

Diese Ausgabe beschreibt das **Linux-Quellpaket vom 4. Dezember 2026** mit der
ROS-Quellrevision `9d5831f1fed668ce5f83269ae59fa08532021a35`. Der Container
verwendet **ROS 2 Jazzy auf Ubuntu 24.04 Noble**. Beginnen Sie mit den
[Anforderungen an Host und Container](orchestrator/requirements.md).
Der [Prüfnachweis](orchestrator/operation.md#verification-record) zeigt, welche
Ergebnisse für diesen Stand vorliegen.

Die Betriebsbeispiele setzen ein konfiguriertes Quellpaket voraus. Der neue
Linux-Installer ist in Entwicklung. Dashboard und Game werden hier an ihren
Schnittstellen zum Orchestrator beschrieben.
