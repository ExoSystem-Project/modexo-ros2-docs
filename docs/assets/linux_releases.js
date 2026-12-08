(() => {
  const panel = document.querySelector("[data-release-list]");
  const labels = panel.dataset;
  const status = panel.querySelector("[data-release-status]");
  const entries = panel.querySelector("[data-release-entries]");
  const repository = "https://github.com/" + labels.repository;
  const components = { orchestrator: "Orchestrator", dashboard: "Dashboard", game: "Game" };
  const installerName = /^modexo_(orchestrator|dashboard|game)_linux_x86_64_.+\.run$/;
  const dateFormat = new Intl.DateTimeFormat(document.documentElement.lang, { dateStyle: "medium", timeZone: "UTC" });
  const sizeFormat = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 1 });

  function element(tag, value) {
    const node = document.createElement(tag);
    if (value) node.textContent = value;
    return node;
  }

  function link(label, url, className = "") {
    const anchor = element("a", label);
    anchor.href = url;
    anchor.className = className;
    return anchor;
  }

  function downloadable(asset) {
    return asset.state === "uploaded" && asset.browser_download_url?.startsWith(repository + "/releases/download/");
  }

  function releaseCard(release, assets) {
    const card = element("section");
    card.className = "release-card";

    const title = release.name || release.tag_name;
    card.append(element("h2", title));

    const metadata = element("p");
    metadata.className = "release-card__metadata";
    const published = element("time", dateFormat.format(new Date(release.published_at)));
    published.dateTime = release.published_at;
    if (release.tag_name !== title) metadata.append(element("code", release.tag_name));
    metadata.append(published);
    if (release.prerelease) metadata.append(element("span", labels.prerelease));
    card.append(metadata);

    const installers = element("ul");
    installers.className = "release-card__downloads";
    for (const [component, name] of Object.entries(components)) {
      const asset = assets.find(file => installerName.exec(file.name)?.[1] === component);
      if (!asset) continue;
      const item = element("li");
      const button = link(labels.download + " " + name, asset.browser_download_url, "md-button");
      button.title = asset.name + " · " + sizeFormat.format(asset.size / 1048576) + " MiB";
      item.append(button);
      installers.append(item);
    }
    card.append(installers);

    const references = element("p");
    references.className = "release-card__links";
    references.append(link(labels.notes, release.html_url));
    const checksums = release.assets.find(asset => asset.name === "SHA256SUMS" && downloadable(asset));
    if (checksums) references.append(link(labels.checksums, checksums.browser_download_url));
    card.append(references);
    return card;
  }

  async function loadReleases() {
    const releases = [];
    for (let page = 1; ; page++) {
      const response = await fetch("https://api.github.com/repos/" + labels.repository + "/releases?per_page=100&page=" + page);
      if (!response.ok) throw new Error("GitHub releases request failed");
      const batch = await response.json();
      releases.push(...batch);
      if (batch.length < 100) break;
    }

    releases.sort((left, right) => new Date(right.published_at) - new Date(left.published_at));
    const cards = releases.flatMap(release => {
      if (release.draft || !release.published_at || !release.html_url?.startsWith(repository + "/releases/tag/")) return [];
      const assets = release.assets.filter(asset => installerName.test(asset.name) && downloadable(asset));
      return assets.length ? [releaseCard(release, assets)] : [];
    });
    entries.replaceChildren(...cards);
    status.textContent = cards.length ? "" : labels.empty;
    status.hidden = cards.length > 0;
  }

  loadReleases().catch(() => {
    status.textContent = labels.unavailable;
  });
})();
