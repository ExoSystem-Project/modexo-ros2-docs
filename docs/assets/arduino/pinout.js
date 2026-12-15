(() => {
  const image = document.getElementById("arduino-pinout-render");
  const template = document.getElementById("arduino-pinout-template");
  if (!image || !template) return;

  // Arduino full pinout, page 2. Contact order follows the original horizontal render.
  const rows = [
    [
      [30, "D12", "PA19", "digital", "SPI CIPO · GPIO · PWM · TC3/WO1 · TCC0/WO3 · EXTINT3 · SERCOM1/PAD3 or SERCOM3/PAD3"],
      [29, "D11", "PA16", "digital", "SPI COPI · GPIO · PWM · TCC2/WO0 · TCC0/WO6 · EXTINT0 · SERCOM1/PAD0 or SERCOM3/PAD0"],
      [28, "D10", "PA21", "digital", "GPIO · PWM · TC7/WO1 · TCC0/WO7 · EXTINT5 · SERCOM5/PAD3 or SERCOM3/PAD3"],
      [27, "D9", "PA20", "digital", "GPIO · PWM · TC7/WO0 · TCC0/WO6 · EXTINT4 · SERCOM5/PAD2 or SERCOM3/PAD2"],
      [26, "D8", "PA18", "digital", "GPIO · TC3/WO0 · TCC0/WO2 · EXTINT2 · SERCOM1/PAD2 or SERCOM3/PAD2"],
      [25, "D7", "PA06", "digital", "GPIO · ADC AIN6 · TCC1/WO0 · EXTINT6 · SERCOM0/PAD2"],
      [24, "D6", "PA04", "digital", "GPIO · PWM · ADC AIN4 · TCC0/WO0 · EXTINT4 · SERCOM0/PAD0"],
      [23, "D5", "PA05", "digital", "GPIO · PWM · ADC AIN5 · TCC0/WO1 · EXTINT5 · SERCOM0/PAD1"],
      [22, "D4", "PA07", "digital", "GPIO · ADC AIN7 · I²S SD0 · TCC1/WO1 · EXTINT7 · SERCOM0/PAD3"],
      [21, "D3", "PB11", "digital", "GPIO · PWM · TC5/WO1 · EXTINT11"],
      [20, "D2", "PB10", "digital", "GPIO · PWM · TC5/WO0 · TCC0/WO4 · EXTINT10"],
      [19, "GND", "", "power", "Ground"],
      [18, "RST", "", "system", "Active-low reset input, shared with contact 13"],
      [17, "RX", "PB23", "digital", "UART receive · GPIO · TC7/WO1 · EXTINT7 · SERCOM5/PAD3"],
      [16, "TX", "PB22", "digital", "UART transmit · GPIO · TC7/WO0 · EXTINT6 · SERCOM5/PAD2"],
    ],
    [
      [1, "D13", "PA17", "digital", "SPI SCK · GPIO · LED_BUILTIN · TCC2/WO1 · TCC0/WO7 · EXTINT1 · SERCOM1/PAD1 or SERCOM3/PAD1"],
      [2, "3V3", "", "power", "Regulated 3.3 V output"],
      [3, "AREF", "PA03", "analog", "ADC reference · GPIO · ADC AIN1 · EXTINT3"],
      [4, "A0", "PA02", "analog", "ADC AIN0 · DAC0 · GPIO (D14) · EXTINT2"],
      [5, "A1", "PB02", "analog", "ADC AIN10 · GPIO (D15) · TC6/WO0 · EXTINT2 · SERCOM5/PAD0"],
      [6, "A2", "PA11", "analog", "ADC AIN19 · GPIO (D16) · PWM · I²S FS0 · TCC1/WO1 · TCC0/WO3 · EXTINT11 · SERCOM0/PAD3 or SERCOM2/PAD3"],
      [7, "A3", "PA10", "analog", "ADC AIN18 · GPIO (D17) · PWM · I²S SCK0 · TCC1/WO0 · TCC0/WO2 · EXTINT10 · SERCOM0/PAD2 or SERCOM2/PAD2"],
      [8, "A4", "PB08", "i2c", "I²C SDA · ADC AIN2 · GPIO (D18) · TC4/WO0 · EXTINT8 · SERCOM4/PAD0"],
      [9, "A5", "PB09", "i2c", "I²C SCL · ADC AIN3 · GPIO (D19) · PWM · TC4/WO1 · EXTINT9 · SERCOM4/PAD1"],
      [10, "A6", "PA09", "analog", "ADC AIN17 · GPIO (D20) · I²S MCK0 · TCC0/WO0 · TCC1/WO3 · EXTINT9 · SERCOM0/PAD1 or SERCOM2/PAD1"],
      [11, "A7", "PB03", "analog", "ADC AIN11 · GPIO (D21) · TC6/WO1 · EXTINT3 · SERCOM5/PAD1"],
      [12, "VUSB", "", "power", "USB power rail through a normally open jumper"],
      [13, "RST", "", "system", "Active-low reset input, shared with contact 18"],
      [14, "GND", "", "power", "Ground"],
      [15, "VIN", "", "power", "DC input to the onboard regulator"],
    ],
  ];

  const project = {
    A1: ["EMG1", "Analog input. The firmware reads raw ADC counts."],
    A2: ["EMG2", "Analog input. The firmware reads raw ADC counts."],
    A3: ["Servo position feedback", "The servo potentiometer provides the joint position signal. The firmware converts ADC readings to degrees and filters the encoder telemetry.", "Servo feedback", "Servo fb."],
    A4: ["Onboard IMU · SDA", "Data line of the shared I²C bus. It carries readings from the onboard accelerometer and gyroscope when IMU telemetry is selected.", "IMU SDA"],
    A5: ["Onboard IMU · SCL", "Clock line of the shared I²C bus. The same bus serves both the onboard accelerometer and gyroscope.", "IMU SCL"],
    A7: ["Force sensor", "Analog input. The firmware subtracts a 268-count offset and filters the reading.", "Force sensor", "Force"],
    D3: ["Servo command", "Digital pulse output. The firmware requests pulse widths in microseconds in active modes.", "Servo command", "Servo cmd"],
    D4: ["Status LED", "Digital output for startup, error and connection indications."],
    D8: ["Button 2", "Active-low input with a pull-up. A debounced press requests local control deactivation."],
    D9: ["Button 1", "Active-low input with a pull-up. A debounced press checks Wi-Fi status and toggles telemetry."],
    D13: ["Onboard LED · Wi-Fi fault", "The firmware attempts to blink the built-in LED through PIN_LED if WiFiNINA reports a missing module. The regular status LED uses D4.", "Wi-Fi fault LED", "Wi-Fi fault"],
    VIN: ["Arduino power input", "The right-arm Arduino receives its supply through VIN, as confirmed by the operator. VIN feeds the onboard regulator. The actual supply voltage has not been recorded.", "Power input"],
    GND: ["Power ground", "Both GND contacts are board ground. The specific header contact used as the supply return in the right-arm harness has not been identified.", "Power ground", "Ground"],
  };

  const explorerRoot = template.content.firstElementChild.cloneNode(true);
  const tabs = Array.from(explorerRoot.querySelectorAll('[role="tab"]'));
  const panels = Array.from(explorerRoot.querySelectorAll('[role="tabpanel"]'));
  const explorer = explorerRoot.querySelector(".arduino-pinout__explorer");
  const stage = explorer.querySelector(".arduino-pinout__stage");
  const map = explorer.querySelector(".arduino-pinout__map");
  const detail = stage.querySelector(".arduino-pinout__detail");
  const closeButton = detail.querySelector("button");
  const pinLabel = explorer.querySelector("[data-pin-label]");
  const pinPort = explorer.querySelector("[data-pin-port]");
  const pinHeader = explorer.querySelector("[data-pin-header]");
  const pinFunction = explorer.querySelector("[data-pin-function]");
  const pinDescription = explorer.querySelector("[data-pin-description]");
  const pinCapabilities = explorer.querySelector("[data-pin-capabilities]");
  const fallback = image.parentElement;
  fallback.before(explorerRoot);
  image.alt = "Top view of the Arduino Nano 33 IoT with the USB connector at the bottom.";
  map.append(image);
  if (!fallback.textContent.trim() && !fallback.children.length) fallback.remove();

  // The centres of the first and last pads in the 1600 × 1000 render are x=296 and x=1312.
  const pins = rows.flatMap((row, rowIndex) => row.toReversed().map(([number, label, port, category, capabilities], position) => {
    const marker = document.createElement("button");
    const name = document.createElement("span");
    marker.type = "button";
    marker.className = "arduino-pinout__marker";
    marker.dataset.side = rowIndex === 0 ? "left" : "right";
    marker.dataset.category = category;
    marker.style.setProperty("--pin-y", `${100 * (1600 - 1312 + position * (1312 - 296) / 14) / 1600}%`);
    name.className = "arduino-pinout__pin-badge";
    name.textContent = label;
    marker.append(name);
    if (Object.hasOwn(project, label)) {
      const [role, , overviewLabel = role, compactLabel = overviewLabel] = project[label];
      const overview = document.createElement("span");
      overview.className = "arduino-pinout__pin-connection";
      overview.dataset.compact = compactLabel;
      overview.textContent = overviewLabel;
      marker.append(overview);
    }
    map.append(marker);
    return { number, label, port, category, capabilities, marker };
  }));
  const firstProjectPin = pins.find((pin) => pin.label === "A1");
  let selectedPin = null;
  let activeTab = 0;
  let visiblePins = [];
  let mapMotion;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function dismissBubble(frame) {
    const bounds = detail.getBoundingClientRect();
    const ghost = detail.cloneNode(true);
    ghost.classList.add("arduino-pinout__detail--leaving");
    ghost.removeAttribute("role");
    ghost.setAttribute("aria-hidden", "true");
    ghost.inert = true;
    Object.assign(ghost.style, {
      left: `${bounds.left - frame.left}px`,
      top: `${bounds.top - frame.top}px`,
      width: `${bounds.width}px`,
      height: `${bounds.height}px`,
    });
    stage.append(ghost);
    ghost.animate([
      { opacity: 1, scale: "1" },
      { opacity: 0, scale: ".87" },
    ], { duration: 130, easing: "ease-in", fill: "forwards" }).onfinish = () => ghost.remove();
  }

  function positionBubble() {
    if (!selectedPin) return;
    const label = selectedPin.marker.firstElementChild.getBoundingClientRect();
    const bubble = detail.getBoundingClientRect();
    if (!bubble.width) return;
    const left = stage.dataset.selectedSide === "left";
    const gap = left ? label.left - bubble.right : bubble.left - label.right;
    const tipClearance = 5;
    detail.style.setProperty("--bubble-tail", `${Math.max(0, gap - tipClearance)}px`);
    detail.style.setProperty("--bubble-arrow", `${(label.top + label.bottom) / 2 - bubble.top}px`);
  }

  function slideMap(previousLeft) {
    const distance = previousLeft - map.getBoundingClientRect().left;
    if (Math.abs(distance) <= 1) return;
    mapMotion = map.animate([
      { translate: `${distance}px` },
      { translate: "0" },
    ], { duration: 260, easing: "cubic-bezier(.22, 1, .36, 1)" });
    mapMotion.onfinish = () => { mapMotion = undefined; };
  }

  function setMarkerSelection(pin, focusablePin = pin) {
    for (const candidate of visiblePins) {
      candidate.marker.setAttribute("aria-pressed", String(candidate === pin));
      candidate.marker.tabIndex = candidate === focusablePin ? 0 : -1;
    }
  }

  function closeDetails() {
    if (!selectedPin) return;
    const previousPin = selectedPin;
    const previousLeft = map.getBoundingClientRect().left;
    mapMotion?.cancel();
    mapMotion = undefined;
    for (const animation of detail.getAnimations()) animation.cancel();
    if (!reducedMotion.matches) dismissBubble(stage.getBoundingClientRect());
    selectedPin = null;
    detail.hidden = true;
    delete stage.dataset.selectedSide;
    setMarkerSelection(null, previousPin);
    previousPin.marker.focus({ preventScroll: true });
    if (!reducedMotion.matches) slideMap(previousLeft);
  }

  function showPin(pin, animate = false) {
    const playMotion = animate && pin !== selectedPin && !reducedMotion.matches;
    const previousLeft = map.getBoundingClientRect().left;
    mapMotion?.cancel();
    mapMotion = undefined;
    for (const animation of detail.getAnimations()) animation.cancel();
    if (playMotion && selectedPin) dismissBubble(stage.getBoundingClientRect());
    selectedPin = pin;
    detail.hidden = false;
    stage.dataset.selectedSide = pin.marker.dataset.side;
    detail.dataset.side = pin.marker.dataset.side;
    setMarkerSelection(pin);
    pinLabel.textContent = pin.label;
    pinLabel.dataset.category = pin.category;
    pinPort.textContent = pin.port;
    pinPort.hidden = !pin.port;
    pinHeader.textContent = `Header ${pin.number}`;
    const assignment = activeTab === 0 ? project[pin.label] : [];
    pinFunction.textContent = assignment[0] ?? "";
    pinFunction.hidden = !assignment.length;
    pinDescription.textContent = assignment[1] ?? "";
    pinCapabilities.textContent = pin.capabilities;
    positionBubble();
    if (!playMotion) return;

    slideMap(previousLeft);
    const delay = mapMotion ? 235 : 75;
    detail.animate([
      { opacity: 0, scale: ".88" },
      { opacity: 1, scale: "1.025", offset: .78 },
      { opacity: 1, scale: "1" },
    ], { delay, duration: 190, easing: "ease-out", fill: "backwards" }).onfinish = positionBubble;
  }

  function showTab(index) {
    activeTab = index;
    const projectOnly = index === 0;
    visiblePins = projectOnly ? pins.filter((pin) => Object.hasOwn(project, pin.label)) : pins;
    for (const [tabIndex, tab] of tabs.entries()) {
      const active = tabIndex === index;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[tabIndex].hidden = !active;
    }
    panels[index].prepend(explorer);
    for (const pin of pins) {
      const { marker, label, number } = pin;
      marker.hidden = !visiblePins.includes(pin);
      if (marker.hidden) continue;
      const description = projectOnly && label !== "GND" ? `${label} · ${project[label][0]}` : `${label} · Header ${number}`;
      marker.setAttribute("aria-label", description);
    }
    if (selectedPin) {
      showPin(visiblePins.includes(selectedPin) ? selectedPin : firstProjectPin);
    } else {
      setMarkerSelection(null, visiblePins[0]);
    }
  }

  function navigationIndex(key, current, length) {
    if (key === "Home") return 0;
    if (key === "End") return length - 1;
    if (key === "ArrowLeft") return (current + length - 1) % length;
    if (key === "ArrowRight") return (current + 1) % length;
    return null;
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => showTab(index));
    tab.addEventListener("keydown", (event) => {
      const next = navigationIndex(event.key, index, tabs.length);
      if (next === null) return;
      event.preventDefault();
      showTab(next);
      tabs[next].focus();
    });
  });
  for (const pin of pins) {
    pin.marker.addEventListener("click", () => showPin(pin, true));
    pin.marker.addEventListener("keydown", (event) => {
      const direction = { ArrowUp: "ArrowLeft", ArrowDown: "ArrowRight" };
      const next = navigationIndex(direction[event.key] ?? event.key, visiblePins.indexOf(pin), visiblePins.length);
      if (next === null) return;
      event.preventDefault();
      showPin(visiblePins[next], true);
      visiblePins[next].marker.focus();
    });
  }
  closeButton.addEventListener("click", closeDetails);
  stage.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && selectedPin) {
      event.preventDefault();
      closeDetails();
    }
  });
  showTab(0);
  const observer = new ResizeObserver(() => {
    if (!mapMotion && !detail.getAnimations().length) positionBubble();
  });
  observer.observe(stage);
  observer.observe(detail);
})();
