(async () => {
  const links = [...document.querySelectorAll("article a[data-dashboard-figure]")];
  if (!links.length) return;

  const dataUrl = new URL("dashboard_guide_annotations.json", document.currentScript.src);
  const response = await fetch(dataUrl).catch(() => null);
  if (!response?.ok) return;
  const annotations = await response.json();
  let nextLabelIndex = 0;

  function calloutLabel(index) {
    let letters = "";
    for (let position = index + 1; position > 0; position = Math.floor((position - 1) / 26)) {
      letters = String.fromCharCode(97 + (position - 1) % 26) + letters;
    }
    return `(${letters})`;
  }

  function svgElement(tag, attributes = {}) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    return node;
  }

  function drawArrows(surface, image, id, notes) {
    const arrows = notes.filter(note => note.target);
    if (!arrows.length) return;

    const width = image.naturalWidth;
    const height = image.naturalHeight;
    const svg = svgElement("svg", {
      class: "dashboard-annotation__arrows",
      viewBox: `0 0 ${width} ${height}`,
      "aria-hidden": "true",
      focusable: "false",
    });
    const arrowheadId = `dashboard-arrowhead-${id}`;
    const defs = svgElement("defs");
    const arrowhead = svgElement("marker", {
      id: arrowheadId, viewBox: "0 0 7 6", refX: "6", refY: "3",
      markerWidth: "5", markerHeight: "4", orient: "auto",
    });
    arrowhead.append(svgElement("path", { d: "M0 0 L6 3 L0 6 Z" }));
    defs.append(arrowhead);
    svg.append(defs);

    arrows.forEach(({ marker, target }) => {
      const [x1, y1] = marker;
      const [x2, y2] = target;
      const points = { x1: x1 * width / 100, y1: y1 * height / 100,
                       x2: x2 * width / 100, y2: y2 * height / 100 };
      svg.append(
        svgElement("line", { ...points, class: "dashboard-annotation__arrow-outline" }),
        svgElement("line", { ...points, "marker-end": `url(#${arrowheadId})` }),
      );
    });
    surface.append(svg);
  }

  async function annotate(link) {
    const id = link.dataset.dashboardFigure;
    const notes = annotations[id];
    const image = link.querySelector(":scope > img");
    const imageParagraph = link.parentElement;
    const description = imageParagraph.nextElementSibling;
    if (!notes || !image || !imageParagraph.matches("p") ||
        !description?.matches("p:has(> em:only-child)")) return;
    // Reserve letters in document order before waiting for individual images.
    const firstLabelIndex = nextLabelIndex;
    nextLabelIndex += notes.length;
    if (!image.complete) {
      await new Promise(resolve => {
        image.addEventListener("load", resolve, { once: true });
        image.addEventListener("error", resolve, { once: true });
      });
    }
    if (!image.naturalWidth) return;

    const figure = document.createElement("figure");
    figure.className = "guide-figure dashboard-annotation";
    const caption = document.createElement("figcaption");
    const legend = document.createElement("ul");
    legend.className = "dashboard-annotation__legend";
    legend.setAttribute("role", "list");
    const surface = document.createElement("span");
    surface.className = "dashboard-annotation__surface";

    imageParagraph.replaceWith(figure);
    description.id = `dashboard-caption-${id}`;
    description.replaceChildren(...description.firstElementChild.childNodes);
    link.classList.add("dashboard-annotation__capture");
    link.setAttribute("aria-label", `Open original capture: ${image.alt}`);
    link.setAttribute("aria-describedby", description.id);
    surface.append(image);
    link.append(surface);
    figure.append(link, caption);
    caption.append(description, legend);
    drawArrows(surface, image, id, notes);

    notes.forEach(({ marker: [x, y], label }, index) => {
      const letter = calloutLabel(firstLabelIndex + index);
      const badge = document.createElement("span");
      badge.className = "dashboard-annotation__marker";
      badge.setAttribute("aria-hidden", "true");
      badge.style.left = `${x}%`;
      badge.style.top = `${y}%`;
      badge.textContent = letter;
      surface.append(badge);

      const item = document.createElement("li");
      const reference = document.createElement("strong");
      reference.textContent = letter;
      item.append(reference, ` ${label}`);
      legend.append(item);
    });
  }

  await Promise.all(links.map(annotate));
})();
