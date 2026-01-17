let diagram = {
  blocks: [],
  annotations: []
};

let selectedBlock = null;
let offsetX = 0;
let offsetY = 0;

const BLOCK_WIDTH = 200;
const BLOCK_HEIGHT = 100;

// STEP 1: Parse user input (simple logic)
function parsePrompt(text) {
  text = text.toLowerCase();

  return {
    power: ["Battery", "Voltage Regulator"],
    inputs: text.includes("camera") || text.includes("sensor")
      ? ["Camera", "Motion Sensor"]
      : ["Generic Sensor"],
    control: ["Microcontroller"],
    outputs: text.includes("speaker")
      ? ["Speaker"]
      : ["LED Indicator"],
    peripherals: ["WiFi Module", "Cloud Service"]
  };
}

// STEP 2: Generate diagram data
function generateDiagram() {
  const prompt = document.getElementById("prompt").value;
  const components = parsePrompt(prompt);

  diagram.blocks = [
    { id: "power", title: "Power Supply", components: components.power, x: 50, y: 50 },
    { id: "inputs", title: "Inputs Block", components: components.inputs, x: 50, y: 200 },
    { id: "control", title: "Control & Processing", components: components.control, x: 350, y: 125 },
    { id: "outputs", title: "Outputs Block", components: components.outputs, x: 650, y: 200 },
    { id: "peripherals", title: "Other Peripherals", components: components.peripherals, x: 650, y: 50 }
  ];

  drawDiagram();
}

// STEP 3: Draw diagram on SVG canvas
function drawDiagram() {
  const svg = document.getElementById("canvas");
  svg.innerHTML = "";

  // Arrow definition
  const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
  defs.innerHTML = `
    <marker id="arrow" markerWidth="10" markerHeight="10"
      refX="10" refY="5" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#4f46e5"></path>
    </marker>
  `;
  svg.appendChild(defs);

  // Draw connections first (behind blocks)
  drawConnections(svg);

  // Draw blocks on top
  diagram.blocks.forEach(block => drawBlock(svg, block));
}

// Draw connections between blocks
function drawConnections(svg) {
  const getBlock = (id) => diagram.blocks.find(b => b.id === id);

  const connections = [
    ["power", "control"],
    ["inputs", "control"],
    ["control", "outputs"],
    ["control", "peripherals"]
  ];

  connections.forEach(([fromId, toId]) => {
    const from = getBlock(fromId);
    const to = getBlock(toId);

    if (!from || !to) return;

    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");

    line.setAttribute("x1", from.x + BLOCK_WIDTH);
    line.setAttribute("y1", from.y + BLOCK_HEIGHT / 2);

    line.setAttribute("x2", to.x);
    line.setAttribute("y2", to.y + BLOCK_HEIGHT / 2);

    line.setAttribute("stroke", "#4f46e5");
    line.setAttribute("stroke-width", "2");
    line.setAttribute("marker-end", "url(#arrow)");

    svg.appendChild(line);
  });
}

// STEP 4: Draw each block
function drawBlock(svg, block) {
  const group = document.createElementNS("http://www.w3.org/2000/svg", "g");

  // Rectangle
  const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  rect.setAttribute("x", block.x);
  rect.setAttribute("y", block.y);
  rect.setAttribute("width", 200);
  rect.setAttribute("height", 100);
  rect.setAttribute("fill", "#ffffff");
  rect.setAttribute("rx", "8");
  rect.setAttribute("ry", "8");
  rect.setAttribute("stroke", "#333");
  rect.style.cursor = "move";

  // Title
  const title = document.createElementNS("http://www.w3.org/2000/svg", "text");
  title.setAttribute("x", block.x + 10);
  title.setAttribute("y", block.y + 20);
  title.setAttribute("font-weight", "bold");
  title.textContent = block.title;

  // Components
  const content = document.createElementNS("http://www.w3.org/2000/svg", "text");
  content.setAttribute("x", block.x + 10);
  content.setAttribute("y", block.y + 45);
  content.textContent = block.components.join(", ");

  // LEFT CLICK → Edit components
  group.addEventListener("click", () => {
    const newText = prompt(
      "Edit components (comma separated):",
      block.components.join(", ")
    );

    if (newText !== null) {
      block.components = newText.split(",").map(c => c.trim());
      drawDiagram();
    }
  });

  // RIGHT CLICK → Add annotation
  group.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    const note = prompt("Add annotation/comment:");
    if (note) {
      diagram.annotations.push({
        blockId: block.id,
        text: note
      });
      drawDiagram();
    }
  });

  // 🖱️ DRAG START
  rect.addEventListener("mousedown", (e) => {
    selectedBlock = block;
    offsetX = e.offsetX - block.x;
    offsetY = e.offsetY - block.y;
  });

  group.appendChild(rect);
  group.appendChild(title);
  group.appendChild(content);
  svg.appendChild(group);

  // Draw annotations
  diagram.annotations
    .filter(a => a.blockId === block.id)
    .forEach((a, index) => {
      const noteText = document.createElementNS("http://www.w3.org/2000/svg", "text");
      noteText.setAttribute("x", block.x);
      noteText.setAttribute("y", block.y + 120 + index * 15);
      noteText.setAttribute("fill", "blue");
      noteText.textContent = "💬 " + a.text;
      svg.appendChild(noteText);
    });
}


// STEP 5: Export diagram as JSON
function exportJSON() {
  const data = JSON.stringify(diagram, null, 2);
  const blob = new Blob([data], { type: "application/json" });

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "diagram.json";
  link.click();
}

const svgCanvas = document.getElementById("canvas");

// DRAG MOVE
svgCanvas.addEventListener("mousemove", (e) => {
  if (selectedBlock) {
    selectedBlock.x = e.offsetX - offsetX;
    selectedBlock.y = e.offsetY - offsetY;
    drawDiagram();
  }
});

// DRAG END
svgCanvas.addEventListener("mouseup", () => {
  selectedBlock = null;
});

// STEP 6: Export diagram as SVG
function exportSVG() {
  const svg = document.getElementById("canvas");
  const serializer = new XMLSerializer();
  const svgData = serializer.serializeToString(svg);

  const blob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "block-diagram.svg";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
