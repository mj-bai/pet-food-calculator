# Pet Nutrition & Feeding Calculator (PetNuCalc)

A responsive, high-performance, and beautifully styled wizard-based web application for calculating a pet's daily energy requirements (RER & MER) and portion sizes. It supports commercial kibble calculations, treat allowances, and a custom fresh food recipe builder with real-time macronutrient balancing.

## Features
- **Aesthetic UI/UX**: Dark mode by default, custom CSS transitions, HSL color tokens, and full responsive layout.
- **Multimodal Feeding Rules**: Supports both commercial food (with cup/kcal converters) and fresh food builders.
- **Dynamic BCS slider**: Drag to adjust body condition, auto-recommends targets and nutritional checklists based on species/age.
- **Integrated Unit Switcher**: Easily switch between Metric (kg/g) and Imperial (lbs/oz) systems.
- **Printable Feeding Guide**: Custom print CSS hides interactive widgets and outputs a professional document for vets.

## Project Structure
- [index.html](file:///Users/monicabai/.gemini/antigravity/scratch/pet-food-calculator/index.html): Clean, semantic page structures and wizard flow containers.
- [style.css](file:///Users/monicabai/.gemini/antigravity/scratch/pet-food-calculator/style.css): Premium design system variables, glassmorphic styles, custom print rules, and layouts.
- [app.js](file:///Users/monicabai/.gemini/antigravity/scratch/pet-food-calculator/app.js): Application state machine, LocalStorage persistence, and core calculations.
- [test_math.js](file:///Users/monicabai/.gemini/antigravity/scratch/pet-food-calculator/test_math.js): Server-side JS file to assert and verify calorie calculations and recipe builder aggregates.

---

## Getting Started

### 1. Launching the Local Development Server
Since Python 3 is already installed on your system, you can start the development server directly by running:

```bash
python3 -m http.server 8000
```

Alternatively, if you prefer to use Node/NPM commands:
```bash
npm run dev
```

Then open your browser and navigate to: **[http://localhost:8000](http://localhost:8000)**.

### 2. Running Mathematical Tests
Once you have Node.js installed on your machine, you can verify that the underlying veterinary-math functions are correct by running:

```bash
npm test
```
*(Or directly `node test_math.js`)*

---

## Nutritional Mathematics Applied

1. **Resting Energy Requirement (RER)**:
   $$\text{RER} = 70 \times (\text{Ideal Weight in kg})^{0.75}$$
   
2. **Maintenance Energy Requirement (MER)**:
   $$\text{MER} = \text{RER} \times \text{Life Stage Factor} \times \text{Breed Factor} \times \text{Goal Factor}$$

3. **Fresh Food Macro Atwater Factor Splits**:
   - Protein: $3.5 \text{ kcal/g}$
   - Fat: $8.5 \text{ kcal/g}$
   - Carbohydrates: $3.5 \text{ kcal/g}$
