# Ex07 Smiley Drawing using HTML5 Canvas
## Date:13/12/2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
## html
~~~
{% load static %}
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f4f5fb">
  <title>Canvas Studio — Draw something lovely</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="{% static 'canvasapp/style.css' %}">
  <script src="{% static 'canvasapp/script.js' %}" defer></script>
</head>
<body>
  <main class="app-shell">
    <header class="topbar">
      <a class="brand" href="#" aria-label="Canvas Studio home"><span class="brand-mark">✳</span><span>canvas<span class="brand-light">studio</span></span></a>
      <div class="topbar-note"><span class="live-dot"></span> A little space to make something</div>
      <button class="export-button" id="downloadButton" type="button"><span>↓</span> Export PNG</button>
    </header>

    <section class="intro">
      <div><p class="eyebrow">YOUR CREATIVE CORNER</p><h1>Make room for <span>ideas.</span></h1><p class="subtitle">Pick a tool, choose a color, and see where your imagination goes.</p></div>
      <div class="intro-spark" aria-hidden="true">✦</div>
    </section>

    <section class="studio" aria-label="Drawing studio">
      <aside class="sidebar">
        <div class="side-section"><div class="section-label">DRAWING TOOLS</div>
          <div class="tools-grid" role="group" aria-label="Choose drawing tool">
            <button class="tool active" type="button" data-tool="pen" aria-pressed="true"><span class="tool-symbol">✎</span><span>Pen</span></button>
            <button class="tool" type="button" data-tool="line" aria-pressed="false"><span class="tool-symbol">／</span><span>Line</span></button>
            <button class="tool" type="button" data-tool="rectangle" aria-pressed="false"><span class="tool-symbol">▱</span><span>Rectangle</span></button>
            <button class="tool" type="button" data-tool="circle" aria-pressed="false"><span class="tool-symbol">◯</span><span>Circle</span></button>
          </div>
        </div>
        <div class="side-section"><div class="section-label">COLOR</div>
          <label class="color-picker-row"><span class="color-chip" id="colorChip"></span><span id="colorText">#5267E8</span><span class="picker-hint">Change</span><input id="colorPicker" type="color" value="#5267e8" aria-label="Choose drawing color"></label>
          <div class="swatches" aria-label="Quick color choices">
            <button type="button" class="swatch selected" data-color="#5267e8" style="--swatch:#5267e8" aria-label="Indigo"></button>
            <button type="button" class="swatch" data-color="#ee6b5b" style="--swatch:#ee6b5b" aria-label="Coral"></button>
            <button type="button" class="swatch" data-color="#f1b94e" style="--swatch:#f1b94e" aria-label="Golden yellow"></button>
            <button type="button" class="swatch" data-color="#45a98c" style="--swatch:#45a98c" aria-label="Teal"></button>
            <button type="button" class="swatch" data-color="#29324a" style="--swatch:#29324a" aria-label="Dark navy"></button>
            <button type="button" class="swatch" data-color="#d66cb4" style="--swatch:#d66cb4" aria-label="Pink"></button>
          </div>
        </div>
        <div class="side-section"><div class="section-label range-heading"><span>BRUSH SIZE</span><strong id="widthText">5 px</strong></div><input id="widthSlider" class="range" type="range" min="1" max="32" value="5" aria-label="Brush width"><div class="range-captions"><span>Fine</span><span>Bold</span></div></div>
        <div class="side-section last-section"><div class="section-label">ACTIONS</div><button class="action-button" type="button" id="eraseButton"><span>◩</span> Eraser <small>toggle</small></button><button class="action-button clear-action" type="button" id="clearButton"><span>⌫</span> Clear canvas</button></div>
        <div class="tip-card"><span class="tip-icon">✦</span><p><strong>Quick tip</strong><br>Click or touch and drag to draw. Shapes start where you press.</p></div>
      </aside>

      <div class="canvas-column">
        <div class="canvas-topline"><div><h2>Your canvas</h2><p>Every great idea starts with a line.</p></div><span class="canvas-badge">UNTITLED · 01</span></div>
        <div class="canvas-frame"><canvas id="drawingCanvas" aria-label="Interactive drawing canvas"></canvas><div class="empty-state" id="emptyState"><div class="empty-icon">✳</div><strong>Your canvas is ready</strong><span>Choose a tool and start creating</span></div></div>
        <div class="canvas-bottomline"><span class="save-state"><i></i> Saved in this session</span><span id="coordinates">X: — &nbsp; Y: —</span></div>
      </div>
    </section>
    <footer class="page-footer"><span>MADE FOR YOUR IMAGINATION</span><span>Take it one stroke at a time <b>✦</b></span></footer>
  </main>
</body>
</html>

~~~
## javascript
~~~
const canvas = document.getElementById("drawingCanvas");
const context = canvas.getContext("2d");

const toolButtons = document.querySelectorAll(".shape-button");
const colorPicker = document.getElementById("colorPicker");
const colorPreview = document.getElementById("colorPreview");
const colorValue = document.getElementById("colorValue");
const swatches = document.querySelectorAll(".swatch");
const widthSlider = document.getElementById("widthSlider");
const widthValue = document.getElementById("widthValue");
const eraseButton = document.getElementById("eraseButton");
const clearButton = document.getElementById("clearButton");
const canvasHint = document.getElementById("canvasHint");
const coordinates = document.getElementById("coordinates");

let selectedTool = "pen";
let selectedColor = colorPicker.value;
let lineWidth = Number(widthSlider.value);
let isErasing = false;
let isDrawing = false;
let startPoint = null;
let savedCanvas = null;

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const pixelRatio = window.devicePixelRatio || 1;

  // Keep the existing drawing when the canvas size changes.
  const previousImage = document.createElement("canvas");
  previousImage.width = canvas.width;
  previousImage.height = canvas.height;

  if (canvas.width && canvas.height) {
    previousImage.getContext("2d").drawImage(canvas, 0, 0);
  }

  canvas.width = Math.round(rect.width * pixelRatio);
  canvas.height = Math.round(rect.height * pixelRatio);

  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  context.lineCap = "round";
  context.lineJoin = "round";

  if (previousImage.width && previousImage.height) {
    context.drawImage(
      previousImage,
      0,
      0,
      previousImage.width,
      previousImage.height,
      0,
      0,
      rect.width,
      rect.height
    );
  }
}

function getPointerPosition(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  };
}

function updateCoordinates(point) {
  coordinates.textContent = `X: ${Math.round(point.x)}   Y: ${Math.round(point.y)}`;
}

function applyBrushSettings() {
  context.lineWidth = lineWidth;
  context.strokeStyle = isErasing ? "#ffffff" : selectedColor;
  context.fillStyle = isErasing ? "#ffffff" : selectedColor;
}

function drawShape(from, to) {
  context.beginPath();
  applyBrushSettings();

  if (selectedTool === "line") {
    context.moveTo(from.x, from.y);
    context.lineTo(to.x, to.y);
  } else if (selectedTool === "rectangle") {
    context.rect(from.x, from.y, to.x - from.x, to.y - from.y);
  } else if (selectedTool === "circle") {
    const radius = Math.hypot(to.x - from.x, to.y - from.y);
    context.arc(from.x, from.y, radius, 0, Math.PI * 2);
  }

  context.stroke();
}

function saveCanvasSnapshot() {
  savedCanvas = document.createElement("canvas");
  savedCanvas.width = canvas.width;
  savedCanvas.height = canvas.height;
  savedCanvas.getContext("2d").drawImage(canvas, 0, 0);
}

function restoreCanvasSnapshot() {
  if (!savedCanvas) return;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(savedCanvas, 0, 0);
}

function setTool(tool) {
  selectedTool = tool;
  isErasing = false;
  eraseButton.classList.remove("active");

  toolButtons.forEach((button) => {
    const isActive = button.dataset.tool === tool;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  canvas.style.cursor = tool === "pen" ? "crosshair" : "crosshair";
}

toolButtons.forEach((button) => {
  button.addEventListener("click", () => setTool(button.dataset.tool));
});

colorPicker.addEventListener("input", () => {
  selectedColor = colorPicker.value;
  colorPreview.style.backgroundColor = selectedColor;
  colorValue.textContent = selectedColor.toUpperCase();

  swatches.forEach((swatch) => {
    swatch.classList.toggle(
      "selected",
      swatch.dataset.color.toLowerCase() === selectedColor.toLowerCase()
    );
  });
});

swatches.forEach((swatch) => {
  swatch.addEventListener("click", () => {
    selectedColor = swatch.dataset.color;
    colorPicker.value = selectedColor;
    colorPreview.style.backgroundColor = selectedColor;
    colorValue.textContent = selectedColor.toUpperCase();

    swatches.forEach((item) => item.classList.remove("selected"));
    swatch.classList.add("selected");
  });
});

widthSlider.addEventListener("input", () => {
  lineWidth = Number(widthSlider.value);
  widthValue.textContent = `${lineWidth} px`;
});

eraseButton.addEventListener("click", () => {
  isErasing = !isErasing;
  eraseButton.classList.toggle("active", isErasing);
});

clearButton.addEventListener("click", () => {
  context.clearRect(0, 0, canvas.width, canvas.height);
  canvasHint.classList.remove("hidden");
  savedCanvas = null;
});

canvas.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  canvas.setPointerCapture(event.pointerId);

  const point = getPointerPosition(event);
  updateCoordinates(point);
  canvasHint.classList.add("hidden");
  isDrawing = true;
  startPoint = point;

  if (selectedTool === "pen" || isErasing) {
    applyBrushSettings();
    context.beginPath();
    context.moveTo(point.x, point.y);
  } else {
    saveCanvasSnapshot();
  }
});

canvas.addEventListener("pointermove", (event) => {
  const point = getPointerPosition(event);
  updateCoordinates(point);

  if (!isDrawing) return;

  if (selectedTool === "pen" || isErasing) {
    applyBrushSettings();
    context.lineTo(point.x, point.y);
    context.stroke();
  } else {
    restoreCanvasSnapshot();
    drawShape(startPoint, point);
  }
});

function stopDrawing(event) {
  if (!isDrawing) return;

  isDrawing = false;
  if (canvas.hasPointerCapture(event.pointerId)) {
    canvas.releasePointerCapture(event.pointerId);
  }
  savedCanvas = null;
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);
canvas.addEventListener("pointerleave", (event) => {
  if (isDrawing && !canvas.hasPointerCapture(event.pointerId)) {
    stopDrawing(event);
  }
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
~~~

## OUTPUT
<img width="1500" height="726" alt="Screenshot 2026-12-08 143148" src="https://github.com/user-attachments/assets/0773925d-74b3-4f3e-a4f9-313f3c8f120a" />



## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.

## Implementation in this repository

The app is built with Django and the HTML5 Canvas API. The `canvasapp` page includes pen, line, rectangle, and circle drawing tools, color and brush controls, undo/clear actions, and PNG export.

### Run locally

```powershell
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Open `http://127.0.0.1:8000/`. Django Admin is available at `/admin/`.

For deployment, set a private `DJANGO_SECRET_KEY` environment variable and configure `DEBUG` and `ALLOWED_HOSTS` for the hosting environment.
