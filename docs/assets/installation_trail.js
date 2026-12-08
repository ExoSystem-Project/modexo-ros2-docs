(() => {
  const template = document.querySelector("[data-installation-controls]");
  const headings = [...document.querySelectorAll("h3.installation-step")];
  if (!template || headings.length === 0) return;

  const trail = template.content.firstElementChild.cloneNode(true);
  const steps = trail.querySelector("[data-installation-steps]");
  const content = trail.querySelector("[data-installation-panels]");
  const progress = trail.querySelector("[data-installation-progress]");
  const previous = trail.querySelector("[data-installation-previous]");
  const next = trail.querySelector("[data-installation-next]");
  const number = new Intl.NumberFormat(document.documentElement.lang);
  const finalStep = headings.length - 1;
  let current = 0;

  headings[0].before(trail);

  const panels = headings.map(heading => {
    const panel = document.createElement("section");
    panel.className = "installation-trail__panel";
    panel.setAttribute("aria-labelledby", heading.id);
    heading.tabIndex = -1;

    let node = heading.nextSibling;
    panel.append(heading);
    while (node && node.nodeName !== "H2" && !node.classList?.contains("installation-step")) {
      const sibling = node.nextSibling;
      panel.append(node);
      node = sibling;
    }
    return panel;
  });
  content.append(...panels);

  const dots = headings.map((heading, index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    const title = [...heading.childNodes]
      .filter(node => !node.classList?.contains("headerlink"))
      .map(node => node.textContent)
      .join("")
      .trim();
    button.type = "button";
    button.title = title;
    button.setAttribute("aria-label", title);
    button.addEventListener("click", () => select(index));
    item.append(button);
    steps.append(item);
    return button;
  });

  function show(index) {
    current = index;
    for (const [position, panel] of panels.entries()) {
      panel.hidden = position !== current;
      dots[position].parentElement.classList.toggle("is-before-current", position < current);
      if (position === current) dots[position].setAttribute("aria-current", "step");
      else dots[position].removeAttribute("aria-current");
    }
    progress.textContent = progress.dataset.installationProgress
      .replace("{current}", number.format(current + 1))
      .replace("{total}", number.format(headings.length));
    previous.disabled = current === 0;
    next.disabled = current === finalStep;
  }

  function select(index) {
    show(index);
    history.replaceState(history.state, "", "#" + headings[index].id);
    headings[index].focus({ preventScroll: true });
    trail.scrollIntoView({ block: "start" });
  }

  function locateStep() {
    const anchor = window.location.hash.slice(1);
    const target = document.getElementById(anchor);
    return panels.findIndex(panel => panel.contains(target));
  }

  previous.addEventListener("click", () => select(current - 1));
  next.addEventListener("click", () => select(current + 1));
  window.addEventListener("hashchange", () => {
    const index = locateStep();
    if (index >= 0) {
      show(index);
      document.getElementById(window.location.hash.slice(1)).scrollIntoView();
    }
  });
  show(Math.max(0, locateStep()));
})();
