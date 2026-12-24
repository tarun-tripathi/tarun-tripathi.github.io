# Tarun Tripathi — Portfolio

Static HTML, CSS, and JavaScript portfolio site hosted on GitHub Pages at **https://tarun-tripathi.github.io/**.

Zero build tools, zero frameworks, and zero bundler dependencies — edit files directly and push to `main`.

## Highlights

- **Featured Case Study — MTSL Intel**: Interactive Dashboard / Chatbot screenshot switcher, 4-stage pipeline breakdown, and multilingual NLP-to-SQL routing preview (English, Hindi, Hinglish, German).
- **Filterable Projects Archive**: All public repositories grouped under AI & RAG, Data & ML, Python OOP, and Automation & Systems, each with a detail modal and direct GitHub link.
- **ML Benchmark Comparison**: Interactive R² / RMSE bar comparison from `house-price-prediction-ml` (California Housing dataset).
- **Light & Dark Themes**: Persisted in `localStorage` with `prefers-color-scheme` support.
- **Resume Download**: Serves `assets/Tarun_Tripathi_Resume.pdf` directly.

## Structure

```
.
├── index.html                        # Multi-section semantic HTML5 layout
├── styles.css                        # Vanilla CSS design system & responsive styles
├── script.js                         # Filtering, modals, tabs, theme & UI logic
├── favicon.svg                       # Monogram favicon
├── .nojekyll                         # Direct static serving on GitHub Pages
└── assets/
    ├── Tarun_Tripathi_Resume.pdf
    └── images/
        ├── mtsl-dashboard.png
        └── mtsl-chatbot.png
```

## Local Preview

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment

Push to the `main` branch of `tarun-tripathi/tarun-tripathi.github.io`. In **Settings → Pages**, ensure the source is set to **Deploy from a branch** → `main` / `/ (root)`.
