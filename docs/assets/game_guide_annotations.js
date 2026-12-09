(() => {
  const annotations = {
    "02_main_menu.png": [
      [34, 26, 32, 8, "Game opens the flight session."],
      [34, 37, 32, 8, "Debug opens the input and trajectory tools."],
      [34, 48, 32, 8, "Laboratory is a legacy menu entry in this build."],
    ],
    "05_hud_top.png": [
      [1, 13, 9.5, 76, "Connection and Game status."],
      [11.4, 13, 9.2, 76, "Measured arm angle and the REF target."],
      [21.8, 13, 14.8, 76, "Idle mode with a simulated input source."],
      [91.2, 13, 7.6, 76, "Actuator value is unavailable in this capture."],
    ],
    "05_hud_bottom.png": [
      [1, 13, 9.5, 76, "Coins collected in this session."],
      [11.5, 13, 4.7, 76, "Accepted impacts."],
      [17.1, 13, 3.6, 76, "Battery indicator (constant in this version)."],
      [21.6, 13, 66.3, 76, "Current instruction, segment and exercise."],
      [89, 13, 6.4, 76, "Recording indicator."],
      [96.4, 13, 2.8, 76, "Menu button."],
    ],
    "11_completed_results.png": [
      [27, 24.7, 46, 14.6, "Final coin balance after deductions."],
      [8.6, 42.5, 25.9, 8.9, "Overall score out of 100."],
      [65.5, 42.5, 25.5, 8.9, "Trajectory precision for this run."],
    ],
  };

  for (const image of document.querySelectorAll("article a > img")) {
    const path = new URL(image.src).pathname;
    if (!path.includes("/assets/game/")) continue;
    const file = path.split("/").pop();
    const notes = annotations[file];
    const link = image.parentElement;
    const imageParagraph = link.parentElement;
    const description = imageParagraph.nextElementSibling;
    if (!imageParagraph.matches("p") || !description?.matches("p:has(> em:only-child)")) continue;

    const figure = document.createElement("figure");
    figure.className = "guide-figure";
    const caption = document.createElement("figcaption");
    description.id = "description-" + file.replace(/\.png$/i, "");
    const emphasis = description.firstElementChild;
    description.replaceChildren(...emphasis.childNodes);
    link.setAttribute("aria-label", "Open original capture: " + image.alt);
    link.setAttribute("aria-describedby", description.id);
    imageParagraph.replaceWith(figure);
    figure.append(link, caption);
    caption.append(description);

    if (!notes) continue;
    figure.classList.add("guide-annotation");
    if (file.startsWith("05_hud_")) figure.classList.add("guide-annotation--hud");
    const list = document.createElement("ul");
    list.className = "guide-annotation__legend";
    list.setAttribute("role", "list");
    link.classList.add("guide-annotation__capture");
    const surface = document.createElement("span");
    surface.className = "guide-annotation__surface";
    link.append(surface);
    surface.append(image);
    notes.forEach(([left, top, width, height, label], index) => {
      const frame = document.createElement("span");
      frame.className = "guide-annotation__region";
      frame.setAttribute("aria-hidden", "true");
      Object.assign(frame.style, {
        left: left + "%", top: top + "%", width: width + "%", height: height + "%",
      });
      const marker = document.createElement("span");
      const reference = "(" + String.fromCharCode(97 + index) + ")";
      marker.textContent = reference;
      frame.append(marker);
      surface.append(frame);
      const item = document.createElement("li");
      const legendReference = document.createElement("strong");
      legendReference.textContent = reference;
      item.append(legendReference, " " + label);
      list.append(item);
    });
    caption.append(list);
  }
})();
