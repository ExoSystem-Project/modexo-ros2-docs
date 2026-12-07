# ModExo documentation

This repository contains the English documentation site for the ModExo
Orchestrator. It describes the ROS 2 Jazzy runtime in the 4 December 2026 Linux
source handover, which declares source revision
`9d5831f1fed668ce5f83269ae59fa08532021a35`. The development repository contains
the implementation. You can build and move this site independently of that
repository.

## Build and preview

Use Python 3.12.

```bash
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
zensical build --clean --strict
zensical serve
```

Open `http://localhost:8000/`. The generated static site is in `site/`.
Pages, diagrams and styles live in `docs/`. The navigation is defined in
`zensical.toml`.

## Publish on GitHub Pages

After the owner and publication rights are confirmed, add the approved
`LICENSE` and update the [licensing page](docs/license.md). Create
`modexo-docs` under the chosen GitHub account or organization and push
`main`. In **Settings → Pages**, select **GitHub Actions**. Set the repository
Actions variable `PUBLISH_DOCS` to `true` and run the **Documentation**
workflow on `main`. Pull requests build in strict mode. Deployments use the
canonical site URL returned by GitHub Pages, so the repository can move to
another owner without hard-coded URLs in the Markdown.

Review a pull request before merging each update to `main`. For a transfer,
update the Git remote, confirm the destination's Pages settings and test the
new public URL. Published links to a previous `github.io` address may need to
be updated wherever they were shared.

## Maintain the runtime reference

Check changes against the corresponding source revision, handover manifest,
Dockerfile, Compose, launch files, package manifests and interface declarations.
Update both the reference and the evidence notes when the baseline changes.
When the new installer is released, record its build and checksum and verify
the instructions on the Linux platforms the release supports.

The [licensing page](docs/license.md) records the current proposed license.
