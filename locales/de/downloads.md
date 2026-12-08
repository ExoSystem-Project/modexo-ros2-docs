---
title: Linux-Downloads
releases:
  loading: Linux-Installer werden auf GitHub gesucht …
  empty: Auf GitHub Releases sind noch keine Linux-Installer veröffentlicht.
  unavailable: Die Versionsliste konnte nicht geladen werden. Prüfen Sie die Verfügbarkeit auf GitHub Releases.
  prerelease: Vorabversion
  download: Herunterladen
  notes: Versionshinweise auf GitHub
  checksums: SHA-256-Prüfsummen
  browse: GitHub Releases öffnen
installation_tutorial:
  navigation: Installationsschritte
  progress: "Schritt {current} von {total}"
  previous: Zurück
  next: Weiter
---

# Linux-Downloads { #linux-downloads }

Installieren Sie ExoSystem mit der Schritt-für-Schritt-Anleitung oder [sehen Sie sich alle Linux-Versionen an](#linux-releases).

Die Installationsdateien v0.3.0-rc.1 enthalten die ExoSystem-Anwendungen. Im Ubuntu-Anwendungsmenü verwendet diese Version die ursprünglichen ModExo-Bezeichnungen.

## ExoSystem v0.3.0-rc.1 auf einem PC installieren { #installation-tutorial }

Diese Anleitung führt durch die Einrichtung von Orchestrator, Dashboard und Game mit simulierten Daten. Die Installation und der erste Start wurden auf Ubuntu Desktop 22.04.5 mit bereits vorhandenem Docker, passenden Images und installierten Desktop-Voraussetzungen getestet. Der letzte Schritt erklärt, wie sich ein Fehler beim Beenden der veröffentlichten rc.1 beheben lässt.

### PC vorbereiten { #install-prepare .installation-step }

Verwenden Sie **Ubuntu Desktop 22.04 oder 24.04, x86-64**, mit Internetzugang, einem Browser, funktionierendem Grafiktreiber und einem Konto mit `sudo`-Berechtigung. Das Orchestrator-Image enthält ROS 2 Jazzy. Das Game-Installationsprogramm enthält den Unity-Player.

Wenn eine andere ModExo-Version läuft, beenden Sie Aufzeichnungen und Exporte, schließen Sie Game und stoppen Sie Dashboard und Orchestrator über die bisherigen Startprogramme. Bei der Installation werden diese Version aktiviert und die Verknüpfungen Ihres Benutzerkontos aktualisiert.

### Vier Dateien herunterladen { #install-download .installation-step }

Speichern Sie die drei Installationsdateien und die Prüfsummendatei zusammen. Die öffentlichen Downloads sind ohne GitHub-Konto verfügbar.

- [Orchestrator-Installationsdatei (.run)][rc1-orchestrator]
- [Dashboard-Installationsdatei (.run)][rc1-dashboard]
- [Game-Installationsdatei (.run)][rc1-game]
- [SHA256SUMS][rc1-checksums]

Orchestrator und Dashboard laden bei der Installation fehlende Docker-Images herunter und verwenden passende, bereits geprüfte Images erneut. Die drei Image-Archive umfassen zusammen etwa **750 MiB**, zusätzlich zu den Systemvoraussetzungen.

### Downloads prüfen { #install-checksums .installation-step }

Öffnen Sie ein Terminal und erstellen Sie ein Verzeichnis für die vier Dateien.

<!-- include: rc1_download_directory -->

Verschieben Sie die vier heruntergeladenen Dateien dorthin. Führen Sie die Prüfsummenprüfung im selben Terminal aus.

<!-- include: rc1_check_downloads -->

Bei allen drei `.run`-Dateien muss `OK` erscheinen. Der Befehl überspringt fehlende Dateien. Prüfen Sie daher, ob alle drei Installationsdateien in der Ausgabe stehen.

### Inhalt der Installationsdateien prüfen { #install-payloads .installation-step }

Führen Sie diesen Befehl im Download-Verzeichnis aus, um den Inhalt aller drei Installationsdateien zu prüfen.

<!-- include: rc1_check_payloads -->

Fahren Sie fort, wenn die Prüfung für jede Komponente bestätigt wurde. Laden Sie bei einem Fehler die betroffene Datei erneut herunter und wiederholen Sie die Prüfung.

### Orchestrator installieren { #install-orchestrator .installation-step }

Führen Sie das Installationsprogramm im Download-Verzeichnis mit Ihrem normalen Desktop-Konto aus. Falls für Systempakete oder Docker-Zugriff `sudo` erforderlich ist, fragt das Installationsprogramm nach Ihrem lokalen Ubuntu-Passwort.

<!-- include: rc1_install_orchestrator -->

Warten Sie, bis die Installation von Orchestrator bestätigt wird.

### Dashboard installieren { #install-dashboard .installation-step }

Führen Sie das Installationsprogramm im selben Verzeichnis aus. Es richtet Dashboard und die Umgebung für die Nachbearbeitung ein.

<!-- include: rc1_install_dashboard -->

Warten Sie, bis die Installation von Dashboard bestätigt wird.

### Game installieren { #install-game .installation-step }

Führen Sie das Installationsprogramm im selben Verzeichnis aus. Es enthält den nativen Unity-Player.

<!-- include: rc1_install_game -->

Suchen Sie im Ubuntu-Anwendungsmenü nach **ModExo Orchestrator**, **ModExo Dashboard** und **ModExo Game**. Falls GNOME die Freigabe einer Desktop-Verknüpfung verlangt, wählen Sie im Kontextmenü der Verknüpfung **Starten erlauben**.

### Orchestrator mit simulierten Daten starten { #install-start-orchestrator .installation-step }

1. Öffnen Sie **ModExo Orchestrator**. Wählen Sie **`5 Setup`** und dann **`1 synthetic JSON mock`**. Antworten Sie bei der Frage nach SSH-Zugriff mit **`n`**.
2. Wählen Sie **`2 Start`** und dann **`1 Status`**. In der Ausgabe sollten `Orchestrator: RUNNING` und `Configured source: udp_mock` stehen.

Die simulierte Quelle liefert Telemetriedaten für den Test. Beachten Sie für den Betrieb des physischen Exoskeletts die Anleitungen unter der [GitHub-Vorabversion][rc1-release].

### Dashboard öffnen und Telemetrie prüfen { #install-open-dashboard .installation-step }

1. Öffnen Sie **ModExo Dashboard**, wählen Sie **`1 on this PC`** und lassen Sie das Terminal offen. Dashboard öffnet sich im Browser unter `http://127.0.0.1:18084`.
2. Prüfen Sie den Demomodus, die Quelle `udp_mock`, das Topic `/eduexo_mock/telemetry` und den Eingang aktueller Daten.
3. Für die optionalen Bedienfunktionen bestätigen Sie die lokale Kopplung bei der Einrichtung. Geben Sie unter **Settings → Operator** den privaten Code aus der im Dashboard-Terminal angegebenen Datei ein. Behalten Sie den Code lokal.

### Game öffnen und simulierte Eingaben prüfen { #install-open-game .installation-step }

1. Öffnen Sie **ModExo Game** und wählen Sie **`1 on this PC`**. Warten Sie auf das Spielfenster.
2. Wählen Sie im Hauptmenü **Debug**, um den Empfang zu prüfen. Erwartet werden **Connected**, **SIMULATED**, wechselnde Winkelwerte und **REC OFF**. Im Idle-Modus kann `ACT NULL` normal sein.

### Test beenden { #install-finish .installation-step }

1. Schließen Sie das Spielfenster.
2. Drücken Sie im Dashboard-Terminal **Strg+C**, um Dashboard und den Analysedienst zu stoppen.
3. Wählen Sie im Orchestrator-Menü **`3 Stop`** und dann **`1 Status`**. Erwartet wird `Orchestrator: STANDBY`. Verwenden Sie ausdrücklich **Stop**, um die Datenerfassung zu beenden.

#### Fehler beim Beenden der rc.1 beheben { #install-shutdown-recovery }

Die veröffentlichte rc.1 kann beim Beenden `container inspect ... returned non-zero exit status 1` melden, wenn Docker einen Container vor der letzten Prüfung entfernt.

Prüfen Sie bei diesem simulierten Test mit **REC OFF** den Orchestrator-Status und wiederholen Sie die regulären Stop-Befehle der Anwendungen.

<!-- include: rc1_stop_recovery -->

Nach dem Entfernen der Container werden `Stopped only this component's verified containers. Persistent data was preserved.` und der Orchestrator-Status `STANDBY` erwartet. Bewahren Sie bei fehlendem Docker-Zugriff, abweichender Container-Zuordnung oder unklarem REC-Status die Fehlermeldung auf und prüfen Sie die Ursache vor einem erneuten Versuch. Lassen Sie die Besitzinformationen und die Sicherheitsprüfungen der Startprogramme bestehen.

## Linux-Versionen { #linux-releases }

<!-- include: rc1_download_links -->
