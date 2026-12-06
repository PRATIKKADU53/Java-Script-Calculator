# 🧮 JavaScript Calculator Web Application

A fully functional, responsive calculator built with **HTML5, CSS3, and vanilla JavaScript**. No frameworks, no build step, no external dependencies — just open `index.html` in any modern browser and start calculating.

![Calculator preview](https://via.placeholder.com/800x400?text=JavaScript+Calculator)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **Basic Arithmetic** | Addition `+`, subtraction `−`, multiplication `×`, division `÷` |
| **Percentage** | `%` converts the current value (÷ 100) |
| **Decimal Support** | Floating-point input with duplicate-decimal prevention |
| **Clear Functions** | `AC` clears all state; `C` clears only the current entry |
| **Error Handling** | Graceful handling of division by zero and invalid calculations |
| **Calculation History** | Side panel tracks past expressions and results (clears on demand) |
| **Keyboard Support** | Type numbers, operators, `Enter`/`=` to calculate, `Backspace` to clear entry, `Escape` to clear all |
| **Responsive Design** | Adapts to mobile, tablet, and desktop with CSS media queries |
| **Accessible** | ARIA labels, `focus-visible` outlines, reduced-motion support |

---

## 🚀 Quick Start

### Option 1 — Open directly
1. Download or clone this repository.
2. Double-click **`index.html`** to open it in your browser.

### Option 2 — Serve locally (recommended)
```bash
# Using Python
python -m http.server 8765
# Then visit: http://localhost:8765/index.html

# Using Node.js (http-server)
npx http-server
```

No installation or build tools required.

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0–9` | Enter digits |
| `.` | Decimal point |
| `+ − * /` | Choose operation |
| `Enter` / `=` | Calculate result |
| `Backspace` | Clear current entry (`C`) |
| `Escape` | Clear all (`AC`) |
| `%` | Percentage |

---

## 📂 File Structure

```
Java Script Calculator/
├── index.html        # Main page — calculator form, keypad, history panel
├── script.js         # Calculator logic, event handling, history management
├── style.css         # Styling, layout, responsive breakpoints
├── report.html       # Project report (standalone HTML)
├── report.css        # Report stylesheet (print tweaks)
├── Calculator_Project_Report.docx   # Project report (Word)
├── Calculator_Project_Report.pdf    # Project report (PDF)
└── README.md         # This file
```

---

## 💻 Example Operations

| Input | Result | Notes |
|-------|--------|-------|
| `5 + 3 =` | `8` | Basic addition |
| `10 − 4 =` | `6` | Subtraction |
| `6 × 7 =` | `42` | Multiplication |
| `20 ÷ 4 =` | `5` | Division |
| `50 % =` | `0.5` | Percentage (50 ÷ 100) |
| `0.1 + 0.2 =` | `0.3` | Floating-point precision cleaned |
| `10 ÷ 0 =` | `Error` | Division by zero handled gracefully |
| `2 + 3 × 4 =` | `20` | Operator chaining (left-to-right) |

---

## 🛠️ Technologies

- **HTML5** — Semantic structure, `<form>` with `novalidate`, `data-*` attributes, ARIA labels
- **CSS3** — CSS custom properties, CSS Grid keypad, Flexbox, `backdrop-filter` blur, transitions, media queries, `focus-visible`
- **JavaScript (ES6)** — Event delegation (click/keydown/submit), DOM manipulation, arithmetic operators, input validation, floating-point cleanup

---

## 📸 Screenshots

> Add screenshots here showing the calculator in light/dark mode, mobile view, and history panel.

- Desktop view with history panel
- Mobile responsive view
- Error state (division by zero)

---

## 📄 Project Report

A detailed project report is included in this repository:
- **HTML:** `report.html`
- **Word:** `Calculator_Project_Report.docx`
- **PDF:** `Calculator_Project_Report.pdf`

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

**Pratik Kadu**  
GitHub: [@PRATIKKADU53](https://github.com/PRATIKKADU53)

---

> Built as a student project — December 2026
