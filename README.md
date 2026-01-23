
<img width="1909" height="897" alt="Screenshot 2026-01-23 112857" src="https://github.com/user-attachments/assets/0f42c71e-f80a-4943-a50e-e69927303407" />

🎨 Figma-Style Designing Tool (Vanilla JS)

A simple Figma-like design editor built using HTML, CSS, and JavaScript.
This tool allows users to add shapes/text, move, resize, style, manage layers, and export designs — all inside the browser.

🚀 Features
🧱 Canvas

Grid-based design canvas

Add Rectangles and Text

Drag & drop elements

Resize from 4 corners

Rotate elements

Canvas boundary protection (elements can’t go outside)

🎛 Properties Panel

Width & Height control

Background color picker

Rotation (degrees)

Text content editing

Real-time updates

🗂 Layers Panel

Automatically lists all elements

Click layer → select element

Active layer highlight

Move-Up / Move-Down layer ordering

Scroll only inside layers panel (page doesn’t scroll)

⌨ Keyboard Shortcuts

Arrow Keys → move selected element

Delete / Backspace → delete element

Movement respects canvas boundaries

🌗 Theme Toggle

Light / Dark mode

Uses CSS variables (:root)

Figma-style dark UI

💾 Save & Load

Auto-save project to localStorage

Reload page → project restored

📤 Export

Export design as JSON

Export design as HTML

🛠 Tech Stack

HTML

CSS (Grid, Variables, Dark Mode)

Vanilla JavaScript

No frameworks

No libraries

📁 Project Structure
📦 figma-design-tool
├── index.html
├── style.css
├── script.js
└── README.md

▶ How to Run

Download or clone the project

Open index.html in your browser

Start designing 🎉
(No server, no setup required)

🧠 How It Works (Concept)

Elements are normal <div>s inside canvas

DOM order = layer order

Dragging handled via mousedown + mousemove + mouseup

Resizing via corner handles

Layer panel synced with canvas elements

Project saved using localStorage

Export uses Blob + download

📌 Important Notes

.light class is used for dark mode

Page scrolling is disabled

Only Layers panel scrolls

Fully beginner-friendly code with comments
