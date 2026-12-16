---
english_only: true
dashboard_guide: true
---

# Dashboard guide capture and validation report

The desktop evidence below comes from agent-run software checks on 8 December
2026 (Europe/Berlin). The [original capture and validation report (project access required)](https://gitlab.lrz.de/00000000014CB6ED/eduexo_game_ros2/-/blob/c7985a462c5cad035eebf36c1ff8b0d7e1ca6685/docs/Dashboard/user_guide/capture_report.md)
preserves the full session record.

## Deliverable

This edition of the [guide](index.md) contains 18 English chapters, an index,
previous/next navigation and 39 original desktop PNGs. Seventeen
functional chapters have relevant screenshots. Chapter 12 contains only the
approved development notice, apart from its heading and navigation. The original Chapter 14
showed an inactive recording card. The later simulated recording test is
documented in the [updated recording chapter](14_recording_sessions.md).
Chapter 8 has eight illustrations covering editing, configuration, dimensions,
movement, metric separation/grouping, transposition and saving.

Twenty-nine images are full 1920 × 1080 captures. Ten are unscaled
application-element crops. Three tall viewer crops
were captured in a 1920 × 2200 viewport so the sticky header would not obscure
the model. Full-resolution links, alternative text and data-origin captions
accompany all images. PNG optimization was lossless: decoded pixels were compared
against the raw screenshots before accepting each selected file.

The [manifest](../../assets/dashboard/capture_manifest.json) records every image's
dimensions, SHA-256, version, source revision, data origin and capture time.
Published PNG paths are relative to the manifest. Raw and build paths identify
evidence in the original capture workspace.

## Code and build provenance

| Item | Value |
|---|---|
| Dashboard | `0.3.0` from `web/modexo-dashboard/package.json` |
| Repository baseline | `dc8d899b183185e4e4363b4573519fa5692edb20` |
| Starting checkout | Clean; existing Game guide already committed |
| Runtime | Node 24.22.3; existing Python 3.10.12 analysis QA virtual environment |
| Frontend | Real Vite production output, existing lockfile/dependencies |
| Browser | Playwright 1.62.1 with installed Google Chrome, headless, SwiftShader |
| Host | Ubuntu 22.04 desktop, Linux x86_64 |
| UI language | English; light and dark screenshots |
| Data | DEMO, existing disposable operational/EMG/normalized-control fixtures, authored synthetic ZIP |

The backend was rebuilt with the existing TypeScript compiler and
`tsconfig.backend.json`; the frontend was rebuilt with the existing Vite CLI.
Both completed successfully. Vite reported its existing large-chunk advisory;
this documentation task did not change bundling. Source UI/backend/analysis code
was not edited. The manifest includes SHA-256 values for the compiled entry
points and frontend bundles actually used. This is a local documentation build,
not a new published installer or release.

The code under `web/modexo-dashboard` at this baseline was also compared with
the RC1 source `983327bf5f9ff3fc875c2f23095244b35379c0af`; there was no source
difference before documentation edits. Historical implementation notes were
treated as chronology, not as evidence that an older placeholder still describes
the present UI.

## Isolation and reproduction

Working evidence is stored under `.cache/dashboard_guide_20261208/`, ignored by
Git: capture helpers, raw PNGs, browser/profile state, synthetic ZIP, generated
analysis export, service logs, build hashes, interaction evidence, preview HTML
and validation results. Temporary credentials and mTLS identities belong only
to its private fixture directories and are not included in the deliverable.

1. Verify the clean baseline, package version and available Node/Python tools.
   Rebuild the existing production entry points; do not upgrade dependencies.
2. Select free loopback ports. Start `tests/operational_fixture.py` with a separate
   root and paired disposable identity. Start the production Dashboard backend
   in DEMO mode with that client root, an isolated data/operation directory and
   temporary operator code. No `.env` file or installed application launcher is
   loaded by this procedure.
3. Start the actual `analysis/service.py` with its separate analysis root/token,
   existing trusted notebooks and existing Game sprites. The service places its
   Matplotlib/Jupyter runtime state inside each isolated analysis workspace.
4. Start the existing `tests/emg_fixture.ts` without its experimental-analysis
   option. For the shared-EFE pictures, reuse the in-process protocol fixture
   from `tests/ui/normalized_control.spec.ts` in an ignored helper. Enable its
   existing simulated capture/apply handlers and vary its synthetic angle.
   These fixtures import protocol code but do not launch ROS nodes or devices.
5. Use disposable Playwright browser contexts, English preferences and fresh
   layouts. Isolate contexts for different fixture origins: localhost cookies
   are not partitioned by TCP port. Authenticate with disposable codes only;
   capture the successful state after the password field has cleared.
6. Exercise real controls for navigation, themes, editor drafts, profile save,
   backup/import, calibration setpoints and analysis. Capture the application
   directly. Use element screenshots only as unscaled crops, with no redrawing,
   replacement values or hidden controls.
7. Produce a synthetic archive directly from authored tables, validate/upload it
   in Postprocessing, explicitly select a session and run the real service.
   Capture Default/Advanced results and replay, then download computed analysis.
8. Select the illustrations, optimize PNG compression with pixel equality,
   generate the manifest, check both guides and stop the task-owned services.

## Synthetic archive and computed results

`synthetic_guide.zip` contains two independently selectable sessions,
`synthetic-guide` and `synthetic-repeat`. Each includes schema-2 export metadata,
1,501 telemetry rows across 60 seconds at 25 Hz, 1,501 Game samples, ten authored
coin events and 4,506 object-pose rows. The objects use the existing offline
workflow fixture's player, coin, bird, platform, backdrop and building fields,
with authored motion and original sprite identifiers. The source is labelled
`udp_mock`; no participant recording or Dashboard REC supplied these tables.

A root recording manifest indexes member sizes and SHA-256 values. The actual
analysis service accepted the checksummed archive with two unique sessions and
no archive warnings. Initial fixture construction exposed duplicate session IDs
and missing object geometry; these were corrected in the disposable input before
the final captures, without changing application validation or replay code.

The final service state recorded all six processing stages completed, replay
`ready`, and Default/Advanced plus an independent expanded view. A single kernel
loaded the selected dataset once (`loadCount=1`, `bootstrapCount=1`). Default
statistics reported 1,501 valid elbow samples, 60 s duration, 25 Hz observed rate
and 0.04 s median interval. The computed analysis ZIP downloaded successfully
(approximately 1.8 MiB); it remains ignored local evidence. Its input SHA-256 is
recorded in the image manifest's build provenance.

## Verification evidence and limits

| Area | Observed software result |
|---|---|
| Navigation | Overview, Calibration, Settings, Default and Advanced pages captured in English. The captures show both light and dark themes. |
| Editor | Configuration applied to a draft; row dimensions, keyboard movement, transpose, undo/redo, detachment and merge exercised. Four original metric entries survived the merge. Copy/paste added a second numeric card; Undo restored one. |
| Profile persistence | Save as new profile, reload, duplicate, export-all JSON and import-as-copy exercised. Three exported layouts became six after the copy import; the additional Guide signals profile was a disposable fixture. |
| Calibration | Normalized browser fixture captured synthetic endpoints and returned a persisted receipt at revision 2. This does not establish real Orchestrator persistence. |
| EMG setpoints | Existing fixture applied the 550/350-count pair atomically in its separate root. Both enabled regions displayed Active after synthetic counts crossed those demonstration thresholds. |
| Controller | Real locked/unlocked card and manual 45° reference UI captured using a software-only gateway; no physical control acceptance is claimed. |
| Connection states | Existing EMG fixture paused sample production, then disconnected its transport; actual stale/disconnected notices were captured and input was restored. |
| Offline analysis | ZIP validation, explicit session selection, computed figures/statistics, channel changes, interval keyboard control, scientific plot zoom/reset, independent expanded view and export exercised. |
| Replay | On/off layout, synthetic geometry, and Play/Pause exercised. Playback also automatically paused during an earlier delayed/background interaction; no sustained playback or performance claim is made. |
| Structure | Relative links, image coverage, manifest hashes/dimensions, required notices, chapter sequence and navigation checked by a local validation helper. |
| Render | All maintained Game and Dashboard guide pages rendered as ordinary Markdown in the original desktop preview. |

The visible **Age of telemetry** header label in this code baseline accompanies
the reading-interval value; the guide directs readers to **Time since reception**
for freshness. The screenshots preserve the shipped label. Compact application
panels may shorten long session identifiers. These are documented observations;
no Dashboard behavior was changed to produce cleaner figures.

Not executed: ROS acquisition, hardware communication, device-IP application,
actuation, physical calibration, firmware operation, Dashboard REC, experimental
EMG analysis, Unity execution/build, installed-app upgrade, release publication
or site integration. No physical or clinical acceptance is inferred from fixtures.
The full operational/experimental test suites were not run because they include
actions outside this documentation scope.

## Game image migration

All **38** original Game PNGs moved from
`docs/Game/user_guide/images/game/` to `docs/images/game/`. They were compared
byte-for-byte with Git HEAD and retained all SHA-256 values, dimensions, raw-image
hashes, capture times, crops and source/build metadata. Only manifest path fields
were rebased to its new directory. All Game guide image links and the manifest
link were updated. The historical capture report received an explicit path
amendment; its test evidence was not rewritten.

## Final validation and cleanup

The original desktop render checked 20 Dashboard pages and 15 Game pages at
1920 px. All 35 desktop page checks passed, covering heading counts, image
decoding, alternative text, horizontal overflow and browser errors. Structural
checks found no broken guide links or manifest mismatches. All 38 migrated
Game images matched Git HEAD byte for byte. `git diff --check` passed.

Task-owned Dashboard, gateway, EMG fixture, normalized fixture and analysis
processes, including their notebook workers, are stopped after the checks.
Their selected loopback ports were confirmed closed, with no remaining
task-owned Node/Python process.
Existing installed applications, personal profiles and recordings were not used
as fixture inputs or update targets. Only documentation and selected image
collections are delivered; no commit, push or publication is performed.
