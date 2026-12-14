(() => {
  const canvas = document.getElementById("drawingCanvas");
  const ctx = canvas.getContext("2d");
  const tools = [...document.querySelectorAll(".tool")];
  const colorPicker = document.getElementById("colorPicker");
  const colorChip = document.getElementById("colorChip");
  const colorText = document.getElementById("colorText");
  const swatches = [...document.querySelectorAll(".swatch")];
  const widthSlider = document.getElementById("widthSlider");
  const widthText = document.getElementById("widthText");
  const eraseButton = document.getElementById("eraseButton");
  const clearButton = document.getElementById("clearButton");
  const downloadButton = document.getElementById("downloadButton");
  const emptyState = document.getElementById("emptyState");
  const coordinates = document.getElementById("coordinates");

  let tool = "pen";
  let color = colorPicker.value;
  let width = Number(widthSlider.value);
  let erasing = false;
  let drawing = false;
  let start = null;
  let snapshot = null;
  let hasDrawing = false;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const ratio = window.devicePixelRatio || 1;
    const old = document.createElement("canvas");
    old.width = canvas.width;
    old.height = canvas.height;
    if (canvas.width && canvas.height) old.getContext("2d").drawImage(canvas, 0, 0);
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (old.width && old.height) ctx.drawImage(old, 0, 0, old.width, old.height, 0, 0, rect.width, rect.height);
  }

  function pointFrom(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function brush() {
    ctx.strokeStyle = erasing ? "#ffffff" : color;
    ctx.fillStyle = ctx.strokeStyle;
    ctx.lineWidth = width;
  }

  function snapshotCanvas() {
    snapshot = document.createElement("canvas");
    snapshot.width = canvas.width;
    snapshot.height = canvas.height;
    snapshot.getContext("2d").drawImage(canvas, 0, 0);
  }

  function restoreSnapshot() {
    if (!snapshot) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(snapshot, 0, 0);
    ctx.setTransform(window.devicePixelRatio || 1, 0, 0, window.devicePixelRatio || 1, 0, 0);
  }

  function drawShape(from, to) {
    brush();
    ctx.beginPath();
    if (tool === "line") {
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
    } else if (tool === "rectangle") {
      ctx.rect(from.x, from.y, to.x - from.x, to.y - from.y);
    } else if (tool === "circle") {
      ctx.arc(from.x, from.y, Math.hypot(to.x - from.x, to.y - from.y), 0, Math.PI * 2);
    }
    ctx.stroke();
  }

  tools.forEach((button) => button.addEventListener("click", () => {
    tool = button.dataset.tool;
    erasing = false;
    eraseButton.classList.remove("active");
    tools.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
  }));

  function selectColor(value) {
    color = value;
    colorPicker.value = value;
    colorChip.style.backgroundColor = value;
    colorText.textContent = value.toUpperCase();
    swatches.forEach((swatch) => swatch.classList.toggle("selected", swatch.dataset.color.toLowerCase() === value.toLowerCase()));
  }

  colorPicker.addEventListener("input", () => selectColor(colorPicker.value));
  swatches.forEach((swatch) => swatch.addEventListener("click", () => selectColor(swatch.dataset.color)));
  widthSlider.addEventListener("input", () => {
    width = Number(widthSlider.value);
    widthText.textContent = `${width} px`;
  });
  eraseButton.addEventListener("click", () => {
    erasing = !erasing;
    eraseButton.classList.toggle("active", erasing);
  });
  clearButton.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hasDrawing = false;
    snapshot = null;
    emptyState.classList.remove("hidden");
  });
  downloadButton.addEventListener("click", () => {
    const output = document.createElement("canvas");
    output.width = canvas.width;
    output.height = canvas.height;
    const out = output.getContext("2d");
    out.fillStyle = "#ffffff";
    out.fillRect(0, 0, output.width, output.height);
    out.drawImage(canvas, 0, 0);
    const link = document.createElement("a");
    link.download = "my-canvas.png";
    link.href = output.toDataURL("image/png");
    link.click();
  });

  canvas.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    drawing = true;
    start = pointFrom(event);
    coordinates.textContent = `X: ${Math.round(start.x)}   Y: ${Math.round(start.y)}`;
    emptyState.classList.add("hidden");
    hasDrawing = true;
    if (tool === "pen" || erasing) {
      brush();
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
    } else snapshotCanvas();
  });

  canvas.addEventListener("pointermove", (event) => {
    const point = pointFrom(event);
    coordinates.textContent = `X: ${Math.round(point.x)}   Y: ${Math.round(point.y)}`;
    if (!drawing) return;
    if (tool === "pen" || erasing) {
      brush();
      ctx.lineTo(point.x, point.y);
      ctx.stroke();
    } else {
      restoreSnapshot();
      drawShape(start, point);
    }
  });

  function stopDrawing(event) {
    if (!drawing) return;
    drawing = false;
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    snapshot = null;
  }
  canvas.addEventListener("pointerup", stopDrawing);
  canvas.addEventListener("pointercancel", stopDrawing);
  window.addEventListener("resize", resizeCanvas);
  new ResizeObserver(resizeCanvas).observe(canvas.parentElement);
  resizeCanvas();
})();
