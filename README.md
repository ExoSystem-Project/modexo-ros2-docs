# ExoSystem documentation

ExoSystem is a 6G-life connectivity project developing a software ecosystem for
upper- and lower-limb exoskeletons. This repository publishes the ExoSystem
documentation in English, German, Brazilian Portuguese, Spanish and
Simplified Chinese. It covers the ROS 2 Orchestrator, the clinician Dashboard
and the rehabilitation Game.

Development and testing used EduExo hardware and ModExo prototypes. ModExo
hardware is still in development. The technical reference describes the ROS 2
Jazzy runtime in the 4 December 2026 Linux source handover, which declares source
revision `9d5831f1fed668ce5f83269ae59fa08532021a35`. The development repository
contains the implementation. You can build and move this site independently.

## Build and preview

Use Python 3.12.

```bash
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python scripts/build_site.py
python -m http.server 8000 --bind 127.0.0.1 --directory site
```

Open `http://localhost:8000/`. The generated static site is in `site/`.
English is at the site root. The other editions use `de/`, `pt-br/`, `es/`
and `zh-cn/`. The upper-right controls switch language and toggle between light and dark themes.

English pages and common assets live in `docs/`. Translated pages live in
`locales/<edition>/` with the same Markdown filenames. `zensical.toml`
defines the navigation structure, and `locales/languages.toml` provides
the local navigation and interface labels. The build reuses shell commands,
interface definitions and technical table rows from the English pages.
Keep the `shared` and `include` comments when editing these blocks.
Each build checks that every edition has the same pages and all shared
references. Pages marked `english_only: true`, including the Game user guide,
reuse the English source in editions that lack a translation and show a
localized notice.

The last edit date at the end of each page comes from the Git history of its
Markdown source, using the Europe/Berlin time zone. English fallback pages
use the date of the English source.

## Publish on GitHub Pages

Create `ExoSystem-Project/modexo-ros2-docs` on GitHub and push `main`. In **Settings → Pages**, select **GitHub Actions**. Set the repository
Actions variable `PUBLISH_DOCS` to `true` and run the **Documentation**
workflow on `main`. Pull requests build all five editions in strict mode. Deployments use the
canonical site URL returned by GitHub Pages, so the repository can move to
another owner without hard-coded URLs in the Markdown.

Review a pull request before merging each update to `main`. For a transfer,
update the Git remote, confirm the destination's Pages settings and test the
new public URL. Published links to a previous `github.io` address may need to
be updated wherever they were shared.

## Maintain the runtime reference

Check changes against the corresponding source revision, handover manifest,
Dockerfile, Compose, launch files, package manifests and interface declarations.
Update the reference and the evidence notes across all editions when the baseline changes.
When the new installer is released, record its build and checksum and verify
the instructions on the Linux platforms the release supports.

The Downloads page reads public GitHub Releases from the repository configured
in `project.extra.github_releases_repository` in `zensical.toml`. Publish the
Linux assets as `modexo_<component>_linux_x86_64_<version>.run`, with
`orchestrator`, `dashboard` or `game` as the component. Attach `SHA256SUMS`
to offer checksum verification on the page. Published installers appear
without rebuilding the site.

## License

The documentation's original text and diagrams are licensed under
[Creative Commons Attribution 4.0 International](LICENSE).
See [licensing and credits](docs/license.md) for the suggested attribution
and the scope of the license.
