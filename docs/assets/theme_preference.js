(() => {
  const script = document.currentScript;
  const siteRoot = new URL(script.dataset.editionPrefix ? "../../" : "../", script.src);
  const readPreference = window.__md_get;
  const writePreference = window.__md_set;

  // Share the palette across localized builds while keeping other theme state local.
  window.__md_get = (key, storage, scope) =>
    readPreference(key, storage, key === "__palette" ? siteRoot : scope);
  window.__md_set = (key, value, storage, scope) =>
    writePreference(key, value, storage, key === "__palette" ? siteRoot : scope);
})();
