# Calculadora 🧮

A clean, responsive, and vibrant web-based calculator built using pure HTML5, CSS3, and modern JavaScript (ES6+).

![Calculator Preview](calculadora.png) <!-- Replace with a screenshot of your app if desired -->

## 🌟 Features

- **Basic Arithmetic Operations**: Addition (`+`), Subtraction (`-`), Multiplication (`*`), and Division (`/`).
- **Clear & Delete Controls**: 
  - `C`: Resets the display back to `0`.
  - `←`: Backspace button to remove the last entered character.
- **Error Handling**: Gracefully catches invalid mathematical expressions and displays an `ERROR` message on screen.
- **Vibrant UI Design**: 
  - Colorful animated/gradient background layout.
  - Stylish purple-themed keypad with interactive hover states.
  - Distinctive highlight for the equals (`=`) key for better UX.
  - High-contrast display with monospace font for improved readability.
- **Responsive Layout**: Designed using CSS Grid to ensure an aligned layout across various screen sizes.

---

## 📂 Project Structure

```text
.
├── index.html   # Main HTML document defining the structure
├── styles.css   # CSS stylesheet containing design and grid layout
└── script.js    # JavaScript handling button events and calculation logic
```

---

## 🚀 How to Run Locally

### Option 1: Direct File Launch
1. **Clone or Download** this repository to your local machine:
   ```bash
   git clone https://github.com/Ingridrt22/Calculadora.git
   ```
2. **Open the Project**:
   Navigate to the project folder and double-click `index.html` to open it in any modern web browser (Chrome, Firefox, Edge, Safari).

### Option 2: Live Server (VS Code)
1. Open Visual Studio Code and load the project folder.
2. Install the **Live Server** extension by Ritwick Dey.
3. Right-click `index.html` and select **Open with Live Server**.

---

## 💡 How It Works

### 1. Structure (`index.html`)
The calculator layout is structured inside a main container `.calculadora`. Buttons are assigned classes and unique IDs (e.g., `id="c"` for clear, `id="esborrar"` for backspace, `id="igual"` for equals, `id="zero"` for the double-width zero).

### 2. Styling (`styles.css`)
- Uses **CSS Grid** with `grid-template-columns: repeat(4, 1fr)` to position standard buttons.
- The zero (`#zero`) button spans across 2 grid columns (`grid-column: span 2`).
- The equals (`#igual`) button spans across 2 grid rows (`grid-row: span 2`).
- Smooth visual hover feedback is added for user interaction.

### 3. Logic (`script.js`)
- Listens to `click` events on all calculator buttons.
- Clears or truncates the current input text on screen based on the button clicked.
- Evaluates mathematical expressions using JavaScript's `eval()` wrapped inside a `try...catch` block to gracefully capture syntax errors.

---

## 🛠️ Tech Stack

| Technology | Role |
| :--- | :--- |
| **HTML5** | Semantic web page markup and button elements |
| **CSS3** | Modern CSS Grid layout, gradients, and custom visual styling |
| **JavaScript (ES6+)** | Event handling, state management, and mathematical evaluation |

---

## 🔮 Potential Future Enhancements

- [ ] Add keyboard support (type numbers and operators directly from keyboard).
- [ ] Add calculation history log.
- [ ] Add advanced scientific calculator functions (square root, percentages, powers).
- [ ] Implement light/dark theme toggle.

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
