# ML Complete Reference — Flash's Build

Self-contained static reference site. Open `index.html` in a browser — no server, no build step. Dependencies are CDN-loaded (KaTeX, highlight.js, Google Fonts).

## Files

- **`index.html`** — Shell with sidebar nav, search, light/dark toggle. Dark default, burnt orange + teal accents.
- **`content.js`** — 80 sections across 15 parts (original foundation).
- **`content-guides.js`** — Decision guides on 42 algorithm sections (when to use, vs-alternatives, symptom→cause→fix tables, hyperparameter intuition).
- **`content-dl.js`** — Part 8 Deep Learning rebuilt to follow the D2L textbook structure in PyTorch. 15 sections: tensors → autograd → linreg → softmax → MLP → regularization → init → computation → CNN → modern CNN (ResNet/DenseNet/EfficientNet/ConvNeXt) → RNN → modern RNN (LSTM/GRU/seq2seq/beam) → attention → Transformer → optimization. Each has exercises + a step-by-step mini-project.
- **`content-sklearn.js`** — sklearn usage + key parameter tables + exercises + mini-projects for 19 ML algorithm sections (Parts 3, 4, 5).
- **`content-exercises.js`** — Exercises + mini-projects for the remaining 44 sections (Parts 1, 2, 7, 9, 10, 11, 12, 13).
- **`app.js`** — Routing via `#hash`, search with ranking, copy buttons, theme persistence.

## Coverage

| What | Sections |
| --- | --- |
| Exercises (mix of Quick / Medium / Harder) | 78 |
| Step-by-step mini-projects | 78 |
| sklearn param + usage guides | 19 |
| Decision guides | 37 |

Every ML, DL, and NLP section has:
1. Theory/concept content
2. **Exercises** — 2-3 per section, mix of 5-10 min (Quick), 15-25 min (Medium), 30+ min (Harder), with optional hints
3. **Mini-project** — copy-paste steps with a Goal / Time / Dataset header, numbered steps, and a stretch goal
4. For ML algorithms: sklearn parameter tables + decision guides

## Portfolio-aligned projects

Projects use your target datasets where relevant:

- **C-MAPSS predictive maintenance**: §1.7 (feature engineering), §1.8 (GroupKFold), §7.4 (SHAP report), §11.5 (flagship triple-model — XGBoost + LSTM + SHAP)
- **DOTA aerial object detection**: §10.3 (YOLOv8-OBB)
- **Aerospace PDF RAG**: §9.1 (domain tokenizer), §9.5 (6-phase RAG build)
- **Domain pretraining (SatMAE vs ImageNet)**: §10.5
- **Production MLOps**: §13.3 (production FastAPI), §13.5 (CI/CD)
- **FairWrench-style**: §1.11 (imbalanced classification playbook)

## Local preview

```bash
cd ml_site
python3 -m http.server 8000
# open http://localhost:8000
```

## Usage notes

- Projects assume Jupyter or Colab — code blocks include `pip install` where needed.
- Every project has a stretch goal — do the main steps first, come back for the extension later.
- If a section feels too elementary, skip to its mini-project.
