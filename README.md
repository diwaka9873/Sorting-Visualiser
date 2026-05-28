# 📊 Sorting Algorithm Visualizer

A web-based interactive application that visualizes the working of various sorting algorithms in real-time. Built with **HTML**, **CSS**, and **JavaScript** — no external libraries or frameworks.

![Sorting Visualizer](https://img.shields.io/badge/Status-Live-brightgreen) ![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## 🚀 Live Demo

🔗 [View Live on GitHub Pages](https://diwaka9873.github.io/sorting-visualizer/)

---

## ✨ Features

- **4 Sorting Algorithms** — Bubble Sort, Insertion Sort, Merge Sort, and Quick Sort
- **Real-time Visualization** — Watch bars move, compare, and swap as algorithms execute
- **Adjustable Array Size** — Generate arrays from 10 to 150 elements
- **Speed Control** — 5 speed levels from Slowest to Fastest
- **Live Metrics** — Track comparisons, swaps, and elapsed time in real-time
- **Color-coded States** — Different colors for comparing, swapping, sorted, and pivot elements
- **Algorithm Breakdown** — Detailed cards with pseudocode for each algorithm
- **Complexity Table** — Side-by-side comparison of time/space complexity
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Particle Background** — Animated canvas particles for visual appeal

---

## 🧠 Algorithms Implemented

| Algorithm | Best Case | Average Case | Worst Case | Space | Stable |
|-----------|-----------|-------------|------------|-------|--------|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | No |

---

## 🛠️ Tech Stack

- **HTML5** — Semantic structure & SEO
- **CSS3** — Custom properties, gradients, glassmorphism, animations
- **JavaScript (ES6+)** — Async/await for visualization, DOM manipulation
- **Canvas API** — Particle background animation

---

## 📁 Project Structure

```
sorting-visualizer/
├── index.html      # Main HTML page
├── style.css       # All styles (dark theme, responsive)
├── app.js          # Sorting algorithms & visualization logic
└── README.md       # Project documentation
```

---

## 🏃 How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/diwaka9873/sorting-visualizer.git
   ```

2. **Open `index.html`** in your browser — no build step or server needed!

---

## 📸 How It Works

1. **Select an Algorithm** — Choose from Bubble, Insertion, Merge, or Quick Sort
2. **Adjust Array Size** — Use the slider to set array size (10–150)
3. **Set Speed** — Choose visualization speed (Slowest → Fastest)
4. **Generate Array** — Click "Generate Array" for a new random array
5. **Sort** — Click "Sort" and watch the algorithm in action
6. **Stop** — Click "Stop" anytime to halt the visualization

### Color Legend
- 🟣 **Purple** — Unsorted elements
- 🔴 **Red** — Elements being compared
- 🟡 **Yellow** — Elements being swapped
- 🟢 **Green** — Elements in their sorted position

---

## 🚀 Deployment (GitHub Pages)

1. Push the project to a GitHub repository
2. Go to **Settings → Pages**
3. Set source to **main branch** and root folder
4. Your site will be live at `https://<username>.github.io/sorting-visualizer/`

---

## 👤 Author

**Diwakar**
- GitHub: [@diwaka9873](https://github.com/diwaka9873)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
