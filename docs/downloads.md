---
title: Linux downloads
releases:
  loading: Checking GitHub for Linux installers…
  empty: No Linux installers have been published on GitHub Releases yet.
  unavailable: The release list could not be loaded. Open GitHub Releases to check availability.
  prerelease: Pre-release
  download: Download
  notes: Release notes on GitHub
  checksums: SHA-256 checksums
  browse: View GitHub Releases
installation_tutorial:
  navigation: Installation steps
  progress: "Step {current} of {total}"
  previous: Back
  next: Next
---

# Linux downloads { #linux-downloads }


Install ExoSystem with the guided tutorial or [browse all Linux releases](#linux-releases).

The v0.3.0-rc.2 installers package the ExoSystem applications. The Ubuntu application menu uses the original ModExo labels for this release.

## Install ExoSystem v0.3.0-rc.2 on one PC { #installation-tutorial }

This tutorial covers Orchestrator, Dashboard, and Game on one PC with synthetic data. Use it to check first opening and shutdown of the exact **0.3.0-rc.2** installers. It does not validate a physical EXO, recording/export, two-PC transport, or performance. The rc.1 shutdown workaround is no longer the normal procedure for this version.

### Prepare your PC { #install-prepare .installation-step }

Use **Ubuntu Desktop 22.04 or 24.04, x86-64**, Internet access, a browser, a working graphics driver, and an account with `sudo` access. The Orchestrator image includes ROS 2 Jazzy, and the Game installer includes the Unity player.

If another ModExo version is running, finish recordings and exports, close Game, and stop Dashboard and Orchestrator through their original launchers. Installation activates this version and updates the shortcuts for your user account.

### Download the four files { #install-download .installation-step }

Save the three installers and the checksum file together. Public downloads work without a GitHub account.

- [Orchestrator installer (.run)][rc2-orchestrator]
- [Dashboard installer (.run)][rc2-dashboard]
- [Game installer (.run)][rc2-game]
- [SHA256SUMS][rc2-checksums]

Orchestrator and Dashboard download missing Docker images during installation and reuse matching verified images. The three image archives total about **750 MiB**, plus system prerequisites.

### Verify the downloads { #install-checksums .installation-step }

Open a terminal and create a directory for the four files.

<!-- shared: rc2_download_directory -->
```bash
mkdir -p "$HOME/modexo-install-0.3.0-rc.2"
cd "$HOME/modexo-install-0.3.0-rc.2"
```
<!-- /shared -->

Move the four downloaded files into this directory. Run the checksum verification from the same terminal.

<!-- shared: rc2_check_downloads -->
```bash
sha256sum --check --ignore-missing SHA256SUMS
```
<!-- /shared -->

Check that all three `.run` filenames report `OK`. The command skips absent files, so confirm each installer appears before continuing.

### Check the installer payloads { #install-payloads .installation-step }

Run this check from the download directory to verify the contents of all three installers before installation.

<!-- shared: rc2_check_payloads -->
```bash
for component in orchestrator dashboard game; do
  bash "modexo_${component}_linux_x86_64_0.3.0-rc.2.run" --check
done
```
<!-- /shared -->

Continue after each component reports that it was verified. If a check fails, download the affected file again and repeat verification.

### Install Orchestrator { #install-orchestrator .installation-step }

Run the installer as your normal desktop user in the download directory. If system prerequisites or Docker access require `sudo`, the installer prompts for your local Ubuntu password.

<!-- shared: rc2_install_orchestrator -->
```bash
bash modexo_orchestrator_linux_x86_64_0.3.0-rc.2.run
```
<!-- /shared -->

Wait until the terminal reports that Orchestrator is installed.

### Install Dashboard { #install-dashboard .installation-step }

Run the installer from the same directory. It sets up Dashboard and its Postprocessing environment.

<!-- shared: rc2_install_dashboard -->
```bash
bash modexo_dashboard_linux_x86_64_0.3.0-rc.2.run
```
<!-- /shared -->

Wait until the terminal reports that Dashboard is installed.

### Install Game { #install-game .installation-step }

Run the installer from the same directory. It includes the native Unity player.

<!-- shared: rc2_install_game -->
```bash
bash modexo_game_linux_x86_64_0.3.0-rc.2.run
```
<!-- /shared -->

Look for **ModExo Orchestrator**, **ModExo Dashboard**, and **ModExo Game** in the Ubuntu application menu. GNOME may ask you to select **Allow Launching** from a Desktop shortcut’s context menu.

### Start Orchestrator with simulated data { #install-start-orchestrator .installation-step }

1. Open **ModExo Orchestrator**. Select **`5 Setup`**, then **`1 synthetic JSON mock`**. Answer **`n`** to SSH access for this same-PC setup.
2. Select **`2 Start`**. Then select **`1 Status`** and confirm `Orchestrator: RUNNING` and `Configured source: udp_mock`.

The synthetic source supplies test telemetry. For physical operation, follow the operator guides attached to the [GitHub pre-release][rc2-release].

### Open Dashboard and check telemetry { #install-open-dashboard .installation-step }

1. Open **ModExo Dashboard**, choose **`1 on this PC`**, and leave its terminal open. Dashboard opens in the browser at `http://127.0.0.1:18084`.
2. Check for the demonstration labels, source `udp_mock`, topic `/eduexo_mock/telemetry`, and recent telemetry.
3. To use the optional operator functions, approve local pairing when prompted during setup. In **Settings → Operator**, enter the private code from the local file identified in the Dashboard terminal. Keep the code local.

### Open Game and check simulated input { #install-open-game .installation-step }

1. Open **ModExo Game** and choose **`1 on this PC`**. Wait for the game window.
2. To check reception, choose **Debug** in the main menu. Look for **Connected**, **SIMULATED**, changing angles, and **REC OFF**. In Idle, `ACT NULL` can be normal.

### Finish the test { #install-finish .installation-step }

1. Close the Game window.
2. Press **Ctrl+C** in the Dashboard terminal to stop Dashboard and its analysis service.
3. In the Orchestrator panel, select **`3 Stop`**, then **`1 Status`**. Expect `Orchestrator: STANDBY`. Use the explicit Stop action to stop acquisition.

#### Verify shutdown and recover a failed stop { #install-shutdown-recovery }

The rc.2 launcher includes the correction for containers that Docker automatically removes during shutdown. After the normal shutdown sequence, confirm `Orchestrator: STANDBY`. If the status is uncertain, use the installed applications' guarded Stop actions from a terminal:

<!-- shared: rc2_stop_recovery -->
```bash
app_root="${XDG_DATA_HOME:-$HOME/.local/share}/modexo/apps"
bash "$app_root/orchestrator/current/start.sh" --action status
bash "$app_root/dashboard/current/start.sh" --action stop
bash "$app_root/orchestrator/current/start.sh" --action stop
bash "$app_root/orchestrator/current/start.sh" --action status
```
<!-- /shared -->

Expect `Stopped only this component's verified containers. Persistent data was preserved.` and `Orchestrator: STANDBY`. If Docker is inaccessible, container ownership differs, or REC status is uncertain, retain the error and investigate before retrying. Do not delete ownership files or force-remove containers to bypass these checks.

## Linux releases { #linux-releases }

<!-- shared: rc2_download_links -->
[rc2-orchestrator]: https://github.com/ExoSystem-Project/modexo-ros2-docs/releases/download/v0.3.0-rc.2/modexo_orchestrator_linux_x86_64_0.3.0-rc.2.run
[rc2-dashboard]: https://github.com/ExoSystem-Project/modexo-ros2-docs/releases/download/v0.3.0-rc.2/modexo_dashboard_linux_x86_64_0.3.0-rc.2.run
[rc2-game]: https://github.com/ExoSystem-Project/modexo-ros2-docs/releases/download/v0.3.0-rc.2/modexo_game_linux_x86_64_0.3.0-rc.2.run
[rc2-checksums]: https://github.com/ExoSystem-Project/modexo-ros2-docs/releases/download/v0.3.0-rc.2/SHA256SUMS
[rc2-release]: https://github.com/ExoSystem-Project/modexo-ros2-docs/releases/tag/v0.3.0-rc.2
<!-- /shared -->
