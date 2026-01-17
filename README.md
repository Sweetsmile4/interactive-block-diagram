# Interactive Block Diagram Canvas

## Overview
This project is a web-based interactive canvas that generates editable block diagrams for electronics products using natural language descriptions. The system converts a text prompt into a structured, machine-readable block diagram that users can modify, annotate, and export.

## Features
- Natural language input for electronics product description
- Automatic generation of exactly five functional blocks:
  - Power Supply
  - Inputs Block
  - Control & Processing Block
  - Outputs Block
  - Other Peripherals
- Editable blocks (click to modify components)
- Drag-and-drop block positioning
- Right-click annotations/comments on blocks
- Export diagram as JSON (machine-readable)
- Export diagram as SVG (standard vector format)

## Technology Used
- HTML
- CSS
- JavaScript
- SVG (for diagram rendering)

## Diagram Generation Logic
The system uses a rule-based keyword extraction approach. Keywords such as "camera", "sensor", or "speaker" are detected in the input text and mapped to predefined functional blocks. This ensures consistent and predictable diagram generation without requiring machine learning models.

## Data Structure
The diagram is represented as a JSON object containing:
- Blocks with IDs, titles, components, and coordinates
- Annotations linked to block IDs

This structure allows programmatic editing and easy export.

## Component Placement Strategy
Blocks are placed using a fixed layout inspired by real-world electronics architecture:
- Power and Inputs on the left
- Control & Processing in the center
- Outputs and Peripherals on the right

This layout improves readability and logical flow.

## How to Run
1. Open `index.html` in any modern web browser
2. Enter an electronics product description
3. Generate and interact with the diagram
4. Export as JSON or SVG

## Future Enhancements
- Connection lines between blocks
- draw.io-compatible XML export
- Advanced natural language parsing

## Block Connections
Functional connections between blocks are visually represented using SVG arrows. Connections are dynamically redrawn based on block positions, ensuring consistency during drag-and-drop interactions.
