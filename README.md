# Render Delegation React Component Sample

A clean, modern demonstration of the **Render Delegation Pattern** (Render Props / Children-as-a-Function) in React, styled with Tailwind CSS and bundled using Vite.

## 🚀 Concept

Render delegation separates **State & Logic** from **UI & Presentation**. 
* `ToggleLogic.jsx` acts as the engine—managing an `isOn` boolean and a `toggle` function.
* It passes these properties down dynamically, allowing two completely separate UI states (a functional **Switch** and an expandable **Accordion**) to use the exact same state engine.

## 📁 Tech Stack
* React
* Vite
* Tailwind CSS

## 🛠️ Installation & Run

1. Clone the repository:
   ```bash
   git clone [https://github.com/your-username/render-delegation-react-component-sample.git](https://github.com/your-username/render-delegation-react-component-sample.git)