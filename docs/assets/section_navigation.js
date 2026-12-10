(() => {
  const { orchestrator, game, dashboard, arduino, toggleLabel } = document.currentScript.dataset;
  const landingPages = [orchestrator, game, dashboard, arduino].map(href => new URL(href, document.baseURI).pathname);
  const sections = document.querySelectorAll(".md-nav--primary > .md-nav__list > .md-nav__item--nested");

  for (const section of sections) {
    const landing = [...section.querySelectorAll(":scope > nav > ul > li > a")].find(
      link => landingPages.includes(link.pathname),
    );
    if (!landing) continue;

    const disclosure = section.querySelector(":scope > label.md-nav__link");
    const checkbox = section.querySelector(":scope > input.md-nav__toggle");
    const heading = document.createElement("a");
    heading.className = "md-nav__link";
    heading.href = landing.href;
    heading.append(disclosure.querySelector(".md-ellipsis"));
    if (landing.classList.contains("md-nav__link--active")) {
      heading.setAttribute("aria-current", "page");
    }

    const container = document.createElement("div");
    container.className = "md-nav__link md-nav__container";
    disclosure.before(container);
    container.append(heading, disclosure);
    disclosure.setAttribute("role", "button");
    disclosure.setAttribute("aria-label", `${toggleLabel} ${heading.textContent.trim()}`);

    function syncExpanded() {
      disclosure.setAttribute("aria-expanded", String(checkbox.checked));
    }
    syncExpanded();
    checkbox.addEventListener("change", syncExpanded);
    disclosure.addEventListener("keydown", event => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      event.stopPropagation();
      disclosure.click();
    });
  }
})();
