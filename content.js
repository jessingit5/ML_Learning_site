// ============================================================
// ML Complete Reference — Content
// Structure: sections[] -> { id, part, title, nav, html, tags }
// ============================================================

const CONTENT = {
  // Navigation structure
  nav: [
    { title: "Getting Started", items: [
      { id: "home", label: "Home" },
      { id: "how-to-use", label: "How to use this site" },
      { id: "learning-path", label: "Suggested learning path" },
    ]},
    { title: "Part 1 — Data Preprocessing", items: [
      { id: "p1-loading", label: "1.1 Loading & Inspecting" },
      { id: "p1-missing", label: "1.2 Handling Missing Data" },
      { id: "p1-duplicates", label: "1.3 Duplicates" },
      { id: "p1-encoding", label: "1.4 Categorical Encoding" },
      { id: "p1-scaling", label: "1.5 Feature Scaling" },
      { id: "p1-outliers", label: "1.6 Outliers" },
      { id: "p1-engineering", label: "1.7 Feature Engineering" },
      { id: "p1-split", label: "1.8 Train-Test Split" },
      { id: "p1-selection", label: "1.9 Feature Selection" },
      { id: "p1-pipeline", label: "1.10 Full Pipeline" },
      { id: "p1-imbalanced", label: "1.11 Imbalanced Data", new: true },
    ]},
    { title: "Part 2 — Essential Math", items: [
      { id: "p2-linalg", label: "2.1 Linear Algebra" },
      { id: "p2-calculus", label: "2.2 Calculus" },
      { id: "p2-stats", label: "2.3 Statistics & Probability" },
      { id: "p2-bias-variance", label: "2.4 Bias-Variance" },
      { id: "p2-metrics", label: "2.5 Evaluation Metrics" },
      { id: "p2-regularization", label: "2.6 Regularization Deep-Dive", new: true },
    ]},
    { title: "Part 3 — Regression", items: [
      { id: "p3-linear", label: "3.1 Linear Regression" },
      { id: "p3-poly", label: "3.2 Polynomial Regression" },
      { id: "p3-dt-reg", label: "3.3 Decision Tree" },
      { id: "p3-rf-reg", label: "3.4 Random Forest" },
      { id: "p3-xgb-reg", label: "3.5 Gradient Boosting" },
      { id: "p3-svr", label: "3.6 SVR" },
      { id: "p3-knn-reg", label: "3.7 KNN Regression" },
    ]},
    { title: "Part 4 — Classification", items: [
      { id: "p4-logistic", label: "4.1 Logistic Regression" },
      { id: "p4-dt-cls", label: "4.2 Decision Tree" },
      { id: "p4-rf-cls", label: "4.3 Random Forest" },
      { id: "p4-xgb-cls", label: "4.4 Gradient Boosting" },
      { id: "p4-svm", label: "4.5 SVM" },
      { id: "p4-knn-cls", label: "4.6 KNN Classification" },
      { id: "p4-nb", label: "4.7 Naive Bayes" },
      { id: "p4-stacking", label: "4.8 Stacking & Voting", new: true },
    ]},
    { title: "Part 5 — Unsupervised", items: [
      { id: "p5-kmeans", label: "5.1 K-Means" },
      { id: "p5-hier", label: "5.2 Hierarchical" },
      { id: "p5-dbscan", label: "5.3 DBSCAN" },
      { id: "p5-pca", label: "5.4 PCA" },
    ]},
    { title: "Part 6 — Algorithm Selection", items: [
      { id: "p6-problem", label: "6.1 Problem Type" },
      { id: "p6-regression", label: "6.2 Regression Tree" },
      { id: "p6-classification", label: "6.3 Classification Tree" },
      { id: "p6-clustering", label: "6.4 Clustering Tree" },
      { id: "p6-cheatsheet", label: "6.5 Cheat Sheet" },
    ]},
    { title: "Part 7 — Evaluation & Tuning", items: [
      { id: "p7-cv", label: "7.1 Cross-Validation" },
      { id: "p7-tuning", label: "7.2 Hyperparameter Tuning" },
      { id: "p7-curves", label: "7.3 Learning & Validation Curves", new: true },
      { id: "p7-interpret", label: "7.4 Model Interpretability (SHAP)", new: true },
      { id: "p7-calibration", label: "7.5 Probability Calibration", new: true },
    ]},
    { title: "Part 8 — Deep Learning", items: [
      { id: "p8-intro", label: "8.1 DL Fundamentals", new: true },
      { id: "p8-mlp", label: "8.2 MLP & Backprop", new: true },
      { id: "p8-cnn", label: "8.3 CNNs", new: true },
      { id: "p8-rnn", label: "8.4 RNN & LSTM", new: true },
      { id: "p8-transformer", label: "8.5 Transformers", new: true },
    ]},
    { title: "Part 9 — NLP", items: [
      { id: "p9-basics", label: "9.1 Text Preprocessing", new: true },
      { id: "p9-tfidf", label: "9.2 TF-IDF & Bag-of-Words", new: true },
      { id: "p9-embeddings", label: "9.3 Word Embeddings", new: true },
      { id: "p9-transformers-nlp", label: "9.4 BERT & GPT", new: true },
      { id: "p9-rag", label: "9.5 RAG Systems", new: true },
    ]},
    { title: "Part 10 — Computer Vision", items: [
      { id: "p10-basics", label: "10.1 CV Fundamentals", new: true },
      { id: "p10-cnns", label: "10.2 CNN Architectures", new: true },
      { id: "p10-detection", label: "10.3 Object Detection (YOLO/DETR)", new: true },
      { id: "p10-segmentation", label: "10.4 Segmentation", new: true },
      { id: "p10-transfer", label: "10.5 Transfer Learning", new: true },
    ]},
    { title: "Part 11 — Time Series", items: [
      { id: "p11-intro", label: "11.1 Time Series Basics", new: true },
      { id: "p11-arima", label: "11.2 ARIMA", new: true },
      { id: "p11-prophet", label: "11.3 Prophet", new: true },
      { id: "p11-lstm-ts", label: "11.4 LSTMs for TS", new: true },
      { id: "p11-predictive", label: "11.5 Predictive Maintenance", new: true },
    ]},
    { title: "Part 12 — Recommender Systems", items: [
      { id: "p12-intro", label: "12.1 Content vs Collaborative", new: true },
      { id: "p12-matrix", label: "12.2 Matrix Factorization", new: true },
    ]},
    { title: "Part 13 — MLOps", items: [
      { id: "p13-intro", label: "13.1 MLOps Overview", new: true },
      { id: "p13-versioning", label: "13.2 Data & Model Versioning", new: true },
      { id: "p13-deploy", label: "13.3 Deployment Patterns", new: true },
      { id: "p13-monitor", label: "13.4 Monitoring & Drift", new: true },
      { id: "p13-cicd", label: "13.5 CI/CD for ML", new: true },
    ]},
    { title: "Part 14 — Projects & Reference", items: [
      { id: "p14-projects", label: "14.1 Hands-On Projects" },
      { id: "p14-sklearn", label: "14.2 Sklearn Quick Ref" },
      { id: "p14-pytorch", label: "14.3 PyTorch Quick Ref", new: true },
      { id: "p14-glossary", label: "14.4 Glossary", new: true },
    ]},
  ],
  sections: {} // filled below
};

// Helper to register section
function S(id, title, part, html) {
  CONTENT.sections[id] = { id, title, part, html };
}

// Helper: python code block (content is pre-escaped raw string)
function py(code) {
  return `<div class="code-block"><div class="code-block-header"><span class="code-lang">Python</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div><pre><code class="language-python">${escapeHtml(code)}</code></pre></div>`;
}
function bash(code) {
  return `<div class="code-block"><div class="code-block-header"><span class="code-lang">Bash</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div><pre><code class="language-bash">${escapeHtml(code)}</code></pre></div>`;
}
function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
// Helper: notes list
function notes(items) {
  return `<ul class="note-list">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
}
function tip(title, body) {
  return `<div class="callout tip"><div class="callout-title">${title}</div>${body}</div>`;
}
function warn(title, body) {
  return `<div class="callout warn"><div class="callout-title">${title}</div>${body}</div>`;
}
function math(expr) {
  return `<div class="math-block">$$${expr}$$</div>`;
}
function table(headers, rows) {
  const h = headers.map(x => `<th>${x}</th>`).join('');
  const r = rows.map(row => `<tr>${row.map(c => `<td>${c}</td>`).join('')}</tr>`).join('');
  return `<div class="table-wrap"><table><thead><tr>${h}</tr></thead><tbody>${r}</tbody></table></div>`;
}

// ============================================================
// HOME
// ============================================================

S("home", "ML Complete Reference", "Getting Started", `
  <section class="hero">
    <h1 class="hero-title">Machine Learning<br><span class="accent">Complete Reference.</span></h1>
    <p class="hero-sub">Intuition → Theory → Math → Python. Built for engineers pivoting into AI/ML. Every major area covered: classical ML, deep learning, NLP, computer vision, time series, MLOps.</p>
    <div class="stat-grid">
      <div class="stat"><div class="stat-num">14</div><div class="stat-label">Parts</div></div>
      <div class="stat"><div class="stat-num">80+</div><div class="stat-label">Topics</div></div>
      <div class="stat"><div class="stat-num">200+</div><div class="stat-label">Code Examples</div></div>
      <div class="stat"><div class="stat-num">Real</div><div class="stat-label">Datasets</div></div>
    </div>
  </section>

  <h2 style="margin-top: 16px;">Start here</h2>
  <div class="card-grid">
    <a class="card" onclick="go('how-to-use')">
      <div class="card-num">01</div>
      <div class="card-title">How to use this site</div>
      <div class="card-desc">Navigation, search, and the workflow that actually sticks.</div>
    </a>
    <a class="card" onclick="go('learning-path')">
      <div class="card-num">02</div>
      <div class="card-title">Learning path</div>
      <div class="card-desc">Suggested order if you're starting from scratch or filling gaps.</div>
    </a>
    <a class="card" onclick="go('p1-loading')">
      <div class="card-num">03</div>
      <div class="card-title">Jump into preprocessing</div>
      <div class="card-desc">Real Titanic dataset. Every technique that real ML pipelines use.</div>
    </a>
    <a class="card" onclick="go('p8-intro')">
      <div class="card-num">04</div>
      <div class="card-title">Deep learning fundamentals</div>
      <div class="card-desc">MLPs, CNNs, RNNs, Transformers — the essentials.</div>
    </a>
    <a class="card" onclick="go('p13-intro')">
      <div class="card-num">05</div>
      <div class="card-title">MLOps</div>
      <div class="card-desc">Versioning, deployment, monitoring, drift detection.</div>
    </a>
    <a class="card" onclick="go('p14-projects')">
      <div class="card-num">06</div>
      <div class="card-title">Hands-on projects</div>
      <div class="card-desc">End-to-end capstones to cement everything.</div>
    </a>
  </div>
`);

S("how-to-use", "How to use this site", "Getting Started", `
  <h1><span class="eyebrow">Guide</span>How to use this reference</h1>
  <p>This site is a <strong>working reference</strong> — not a passive read. Use it the way you'd use <code>sklearn</code> docs: open it while building, jump around, copy code, move on.</p>

  <h2>Navigation</h2>
  <ul>
    <li><strong>Sidebar:</strong> every topic in reading order. Click any heading to jump.</li>
    <li><strong>Search (top-left):</strong> full-text across all content. Searches titles, code, math, and prose.</li>
    <li><strong>Theme toggle (top-right):</strong> dark (default) and light mode.</li>
    <li><strong>Page nav (bottom):</strong> "Previous / Next" to walk through sequentially.</li>
  </ul>

  <h2>The workflow that actually sticks</h2>
  <p>Reading alone won't cement any of this. The process is:</p>
  <ol>
    <li>Read a section (intuition → theory → math → code).</li>
    <li>Copy the code into a Jupyter notebook.</li>
    <li>Run it. Break it on purpose (change a hyperparameter to something extreme and watch what happens).</li>
    <li>Revisit the math once the code clicks. The math hits different when you've seen what the code does.</li>
    <li>When stuck, search this site instead of Google — force yourself to find the answer here so you mentally re-index.</li>
  </ol>

  ${tip("Use the real datasets", `<p>Every part uses a consistent real-world dataset — Titanic for preprocessing, California Housing for regression, Breast Cancer Wisconsin for classification. Don't swap them out on your first pass. Familiarity with a dataset lets you focus on the algorithm.</p>`)}

  <h2>What's new vs your original guide</h2>
  <p>Items marked <strong style="color: var(--accent);">NEW</strong> in the sidebar weren't in your original Word doc. They fill the gaps needed to actually learn ML fully:</p>
  <ul>
    <li><strong>Part 8 — Deep Learning:</strong> MLPs through Transformers</li>
    <li><strong>Part 9 — NLP:</strong> from TF-IDF to RAG systems</li>
    <li><strong>Part 10 — Computer Vision:</strong> CNNs, object detection (relevant for your SAR/DETR project)</li>
    <li><strong>Part 11 — Time Series:</strong> ARIMA, Prophet, LSTMs, predictive maintenance (Lockheed angle)</li>
    <li><strong>Part 12 — Recommender Systems</strong></li>
    <li><strong>Part 13 — MLOps:</strong> versioning, deployment, drift monitoring</li>
    <li>Plus: imbalanced data (SMOTE), stacking, regularization deep-dive, SHAP, calibration, learning curves, PyTorch reference, glossary</li>
  </ul>
`);

S("learning-path", "Suggested learning path", "Getting Started", `
  <h1><span class="eyebrow">Roadmap</span>Suggested learning path</h1>
  <p>If you sit down and read everything front-to-back, it'll take roughly 3-4 focused weekends. Here's a sensible order depending on where you are.</p>

  <h2>If you're starting fresh</h2>
  <ol>
    <li><strong>Part 2 (Math)</strong> — linear algebra, calculus, stats. Skim, don't drown in it.</li>
    <li><strong>Part 1 (Preprocessing)</strong> — the unsexy but most important skill.</li>
    <li><strong>Part 3 (Regression)</strong> — start with Linear, jump to Random Forest, finish with XGBoost.</li>
    <li><strong>Part 4 (Classification)</strong> — same pattern: Logistic → RF → XGBoost.</li>
    <li><strong>Part 7 (Evaluation)</strong> — cross-validation, tuning, interpretability.</li>
    <li><strong>Part 5 (Unsupervised)</strong> — K-Means, DBSCAN, PCA.</li>
    <li><strong>Part 8 (Deep Learning)</strong> — MLPs, then CNNs.</li>
    <li>Pick a specialization: Part 9 (NLP), Part 10 (CV), or Part 11 (Time Series).</li>
    <li><strong>Part 13 (MLOps)</strong> — once you have a model worth deploying.</li>
  </ol>

  <h2>If you're filling gaps (your case)</h2>
  <p>You already know classical ML well. Priority order for you:</p>
  <ol>
    <li><strong>Part 11 (Time Series)</strong> — directly maps to predictive maintenance for your Lockheed portfolio project.</li>
    <li><strong>Part 10 (Computer Vision)</strong> — object detection section covers DETR/YOLO for your SAR imagery project.</li>
    <li><strong>Part 9 (NLP) §9.5 (RAG)</strong> — you've got a RAG project planned; this grounds the concepts.</li>
    <li><strong>Part 13 (MLOps)</strong> — you already have a Docker/CI-CD guide; this gives you the conceptual scaffolding.</li>
    <li><strong>Part 8 (Deep Learning)</strong> — foundation for all three of your portfolio projects.</li>
    <li><strong>Part 7.4 (SHAP)</strong> — interpretability is big for defense applications.</li>
  </ol>

  ${tip("Build as you learn", `<p>Your "learn by doing" approach is correct. For each new part, pick one small project. Don't try to build FairWrench AND study ML at the same time — that splits focus. Weekend study = ML reference + small exercises. Weekend build = FairWrench work.</p>`)}

  <h2>Time estimates</h2>
  ${table(
    ["Part", "Read time", "With code exercises"],
    [
      ["Part 1 — Preprocessing", "1.5 hr", "4 hr"],
      ["Part 2 — Math", "1 hr", "2 hr"],
      ["Part 3 — Regression", "2 hr", "6 hr"],
      ["Part 4 — Classification", "2 hr", "6 hr"],
      ["Part 5 — Unsupervised", "1 hr", "3 hr"],
      ["Part 7 — Evaluation", "1 hr", "3 hr"],
      ["Part 8 — Deep Learning", "2.5 hr", "10 hr"],
      ["Part 9 — NLP", "1.5 hr", "6 hr"],
      ["Part 10 — Computer Vision", "1.5 hr", "8 hr"],
      ["Part 11 — Time Series", "1 hr", "5 hr"],
      ["Part 13 — MLOps", "1 hr", "4 hr"],
    ]
  )}
`);

// ============================================================
// PART 1 — DATA PREPROCESSING
// ============================================================

S("p1-loading", "1.1 Loading & Inspecting Data", "Part 1 — Data Preprocessing", `
  <h1><span class="eyebrow">Part 1 · Preprocessing</span>Loading & Inspecting Data</h1>
  <p>Data preprocessing is the most critical step in any ML pipeline. Real-world data is messy — missing values, outliers, inconsistent formats, different scales. If your data is bad, no algorithm will save you.</p>
  ${tip("Dataset: Titanic Survival", `<p>891 passengers with features: PassengerId, Survived (0/1), Pclass (1/2/3), Name, Sex, Age, SibSp, Parch, Ticket, Fare, Cabin, Embarked. This dataset has missing values (Age, Cabin, Embarked), mixed types (numeric + categorical), and outliers (Fare) — perfect for learning every preprocessing technique. We use this throughout Part 1.</p>`)}

  <h3>Intuition</h3>
  <p>Always start by understanding what you have before doing anything. This step reveals missing values, data types, distributions, and potential issues.</p>

  <h3>Implementation</h3>
  ${py(`import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

# Load the Titanic dataset
df = pd.read_csv('titanic.csv')

# First look at the data
df.head()            # first 5 rows
df.shape             # (891, 12)
df.info()            # dtypes and non-null counts
df.describe()        # numeric summary stats
df.describe(include='object')  # categorical summary
df.isnull().sum()    # missing values per column
df.duplicated().sum()  # count of duplicates`)}

  ${notes([
    "<code>import pandas as pd</code> — Pandas is the core library for data manipulation. 'pd' is the standard alias everyone uses.",
    "<code>import numpy as np</code> — NumPy handles numerical operations. Arrays, math, random numbers. 'np' is the standard alias.",
    "<code>import matplotlib.pyplot as plt</code> — Matplotlib is the base plotting library. plt.plot(), plt.show() etc.",
    "<code>import seaborn as sns</code> — Seaborn builds on matplotlib with prettier statistical plots. Heatmaps, boxplots, etc.",
    "<code>df.head()</code> — Shows the first 5 rows so you can visually inspect what each column looks like.",
    "<code>df.shape</code> — Returns (891, 12) meaning 891 rows and 12 columns. Tells you how much data you have.",
    "<code>df.info()</code> — Shows column name, data type (int, float, object), and non-null count. Instantly reveals which columns have missing data.",
    "<code>df.describe()</code> — Summary stats for numeric cols: count, mean, std, min, 25%, 50%, 75%, max. First hint at outliers.",
    "<code>df.isnull().sum()</code> — Returns missing count per column. If Age shows 177, that's 20% missing — huge problem to address.",
    "<code>df.duplicated().sum()</code> — Counts exact row duplicates. Shouldn't happen but always check.",
  ])}
`);

S("p1-missing", "1.2 Handling Missing Data", "Part 1 — Data Preprocessing", `
  <h1><span class="eyebrow">Part 1 · Preprocessing</span>Handling Missing Data</h1>

  <h3>Intuition</h3>
  <p>Missing data is everywhere. You have three options: drop rows/columns, fill with a simple statistic (mean/median/mode), or predict missing values with a model. Choose based on how much is missing and why.</p>

  <h3>Theory</h3>
  ${table(
    ["Missing %", "Strategy"],
    [
      ["&lt; 5%", "Drop rows — safe, minimal data loss"],
      ["5-30%", "Impute (median for numeric, mode for categorical)"],
      ["&gt; 30%", "Drop entire column OR advanced imputation (KNN, iterative)"],
      ["Missing not at random", "Create 'is_missing' flag feature before imputing — missingness itself can be signal"],
    ]
  )}

  <h3>Implementation</h3>
  ${py(`from sklearn.impute import SimpleImputer, KNNImputer

# --- Strategy 1: Drop (if <5% and random) ---
df_clean = df.dropna(subset=['Embarked'])  # only 2 missing

# --- Strategy 2: Simple imputation ---
# Numeric: median is safer than mean (robust to outliers)
age_imputer = SimpleImputer(strategy='median')
df['Age'] = age_imputer.fit_transform(df[['Age']])

# Categorical: mode (most frequent)
emb_imputer = SimpleImputer(strategy='most_frequent')
df['Embarked'] = emb_imputer.fit_transform(df[['Embarked']]).ravel()

# --- Strategy 3: Drop high-missing columns ---
df = df.drop(columns=['Cabin'])  # 77% missing — drop

# --- Strategy 4: KNN imputation (advanced) ---
knn_imputer = KNNImputer(n_neighbors=5)
df[['Age', 'Fare']] = knn_imputer.fit_transform(df[['Age', 'Fare']])

# --- Strategy 5: Missingness as feature ---
df['Cabin_missing'] = df['Cabin'].isnull().astype(int)  # 1 if missing, 0 otherwise`)}

  ${notes([
    "<code>SimpleImputer(strategy='median')</code> — Replaces missing values with the median of that column. More robust to outliers than mean.",
    "<code>fit_transform</code> — Learns the median from the data AND applies it in one step. On test data, use <code>transform</code> only to avoid data leakage.",
    "<code>.ravel()</code> — Flattens a 2D array to 1D. Imputer returns 2D even for single column; ravel makes it assignable back to a Series.",
    "<code>KNNImputer</code> — For each missing value, looks at K nearest rows (based on other features) and averages their values. Much smarter than mean but slower.",
    "<code>'Cabin_missing'</code> flag — Sometimes missingness IS the signal. First-class passengers had cabins recorded; steerage didn't. The flag captures that.",
  ])}

  ${warn("Data leakage warning", `<p>Never fit imputers on the full dataset before splitting. Fit on train only, then transform both train and test. Otherwise test-set statistics leak into training.</p>`)}
`);

S("p1-duplicates", "1.3 Handling Duplicates", "Part 1 — Data Preprocessing", `
  <h1><span class="eyebrow">Part 1 · Preprocessing</span>Handling Duplicates</h1>
  <h3>Intuition</h3>
  <p>Exact duplicates inflate model confidence and bias evaluation metrics. Near-duplicates are harder — same person with different spelling, same transaction with slightly different timestamp.</p>

  ${py(`# Count exact duplicates
df.duplicated().sum()

# Remove exact duplicates (keep first occurrence)
df = df.drop_duplicates()

# Remove duplicates based on specific columns
# e.g., same Name + Age = same person
df = df.drop_duplicates(subset=['Name', 'Age'], keep='first')

# Find near-duplicates via string similarity (advanced)
# Use fuzzywuzzy or rapidfuzz for name/address matching`)}

  ${notes([
    "<code>duplicated()</code> returns a boolean Series; True for every row that's an exact copy of an earlier row.",
    "<code>drop_duplicates(keep='first')</code> — Keeps the first occurrence. Use <code>keep='last'</code> if later records are more reliable.",
    "<code>subset=[...]</code> — Only considers these columns when judging uniqueness. Useful when there's a noise column (like timestamp) that differs for otherwise-identical records.",
  ])}
`);

S("p1-encoding", "1.4 Encoding Categorical Variables", "Part 1 — Data Preprocessing", `
  <h1><span class="eyebrow">Part 1 · Preprocessing</span>Encoding Categorical Variables</h1>
  <h3>Intuition</h3>
  <p>ML algorithms work with numbers. "Male/Female" or "S/C/Q" port codes mean nothing to them. You need to convert categories to numbers without implying false relationships.</p>

  <h3>Theory</h3>
  ${table(
    ["Method", "When to use", "Caveat"],
    [
      ["Label Encoding", "Ordinal (Low/Med/High), target variable", "Implies order — don't use for nominal data"],
      ["One-Hot Encoding", "Nominal, low cardinality (&lt;50)", "Explodes feature count"],
      ["Target Encoding", "High cardinality (zip codes, IDs)", "Risk of leakage; use with CV"],
      ["Frequency Encoding", "High cardinality, tree models", "Loses info if freq ties"],
    ]
  )}

  <h3>Implementation</h3>
  ${py(`from sklearn.preprocessing import LabelEncoder, OneHotEncoder

# Label Encoding (for target or ordinal features)
le = LabelEncoder()
df['Sex_encoded'] = le.fit_transform(df['Sex'])  # Male=1, Female=0

# One-Hot Encoding (for nominal categories)
df = pd.get_dummies(df, columns=['Embarked'], drop_first=True)
# Creates Embarked_Q, Embarked_S columns (C is dropped to avoid multicollinearity)

# Using sklearn's OneHotEncoder for pipelines
ohe = OneHotEncoder(drop='first', sparse_output=False, handle_unknown='ignore')
encoded = ohe.fit_transform(df[['Embarked']])

# Target encoding (advanced)
# Replace category with mean of target for that category
# Beware leakage — do inside cross-validation folds
df['Pclass_target'] = df.groupby('Pclass')['Survived'].transform('mean')`)}

  ${notes([
    "<code>LabelEncoder</code> — Assigns integer to each category alphabetically. Only use for targets or truly ordinal features.",
    "<code>pd.get_dummies(drop_first=True)</code> — Standard one-hot. <code>drop_first</code> prevents the dummy variable trap (perfect multicollinearity).",
    "<code>handle_unknown='ignore'</code> — Critical for production. If a new category appears at inference time, this returns all zeros instead of crashing.",
    "Target encoding trap — Fitting on full data leaks target info. Use <code>category_encoders.TargetEncoder</code> with CV or smoothing.",
  ])}
`);

S("p1-scaling", "1.5 Feature Scaling", "Part 1 — Data Preprocessing", `
  <h1><span class="eyebrow">Part 1 · Preprocessing</span>Feature Scaling</h1>
  <h3>Intuition</h3>
  <p>Age ranges 0-80. Fare ranges 0-500. Without scaling, distance-based algorithms (KNN, SVM, K-Means) treat Fare as 6× more important than Age — just because its numbers are bigger. Scaling puts features on equal footing.</p>

  <h3>Theory</h3>
  ${math("\\text{StandardScaler: } x_{scaled} = \\frac{x - \\mu}{\\sigma} \\quad (\\text{mean}=0, \\text{std}=1)")}
  ${math("\\text{MinMaxScaler: } x_{scaled} = \\frac{x - x_{min}}{x_{max} - x_{min}} \\quad (\\text{range}=[0,1])")}

  ${py(`from sklearn.preprocessing import StandardScaler, MinMaxScaler, RobustScaler

# Standard Scaler: mean=0, std=1. Default choice.
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)  # use SAME scaler, DO NOT re-fit

# MinMax: [0, 1] range. Good when you need bounded outputs (neural nets).
mm = MinMaxScaler(feature_range=(0, 1))
X_scaled = mm.fit_transform(X_train)

# RobustScaler: uses median + IQR. Best when data has outliers.
rs = RobustScaler()
X_scaled = rs.fit_transform(X_train)`)}

  ${notes([
    "<code>fit_transform</code> on train, <code>transform</code> on test — Fitting on test data leaks info. Scaler learns mu and sigma from train only.",
    "StandardScaler — Default. Makes features zero-mean, unit-variance. Best for linear models, SVMs, KNN.",
    "MinMaxScaler — Bounded to [0,1]. Preferred for neural nets (gradients behave better) and image data.",
    "RobustScaler — Uses median and IQR instead of mean/std. Outliers don't drag the center.",
  ])}

  ${warn("Which models need scaling?", `<p><strong>Need it:</strong> KNN, SVM, Linear/Logistic Regression, K-Means, PCA, Neural Networks.<br><strong>Don't need it:</strong> Decision Trees, Random Forest, XGBoost, Naive Bayes (they use thresholds or probabilities, not distances).</p>`)}
`);

S("p1-outliers", "1.6 Handling Outliers", "Part 1 — Data Preprocessing", `
  <h1><span class="eyebrow">Part 1 · Preprocessing</span>Handling Outliers</h1>
  <h3>Intuition</h3>
  <p>Outliers can wreck models that rely on means (linear regression, K-Means). A single billionaire's income in a salary dataset drags the mean upward and biases the whole model. Trees don't care; linear models do.</p>

  <h3>Detection: IQR method</h3>
  ${math("\\text{Outlier if } x < Q_1 - 1.5 \\cdot IQR \\text{ or } x > Q_3 + 1.5 \\cdot IQR")}
  ${math("IQR = Q_3 - Q_1")}

  ${py(`# Visual detection
sns.boxplot(x=df['Fare'])
plt.show()

# IQR method
Q1 = df['Fare'].quantile(0.25)
Q3 = df['Fare'].quantile(0.75)
IQR = Q3 - Q1
lower = Q1 - 1.5 * IQR
upper = Q3 + 1.5 * IQR

# Strategy 1: Remove
df_clean = df[(df['Fare'] >= lower) & (df['Fare'] <= upper)]

# Strategy 2: Cap (winsorize) — safer, keeps rows
df['Fare'] = df['Fare'].clip(lower=lower, upper=upper)

# Strategy 3: Log transform (for skewed money/count data)
df['Fare_log'] = np.log1p(df['Fare'])  # log(1+x) handles zeros`)}

  ${notes([
    "<code>sns.boxplot</code> — The box shows IQR (Q1 to Q3), whiskers extend 1.5*IQR, dots beyond are outliers. Fastest visual check.",
    "<code>clip(lower, upper)</code> — Caps outliers at bounds instead of removing them. Keeps sample size intact.",
    "<code>np.log1p</code> — log(1+x), handles zeros gracefully. Skewed distributions (income, prices, counts) often become normal after log.",
  ])}

  ${tip("Don't blindly remove outliers", `<p>An outlier might be a real signal. Fraudulent transactions are outliers. Disease cases are outliers. Before dropping, ask: is this noise, or is this exactly what I'm trying to predict?</p>`)}
`);

S("p1-engineering", "1.7 Feature Engineering", "Part 1 — Data Preprocessing", `
  <h1><span class="eyebrow">Part 1 · Preprocessing</span>Feature Engineering</h1>
  <h3>Intuition</h3>
  <p>The biggest gains in ML don't come from fancier models — they come from better features. Feature engineering is where domain knowledge beats brute force. A good feature can take a linear model past a tuned XGBoost.</p>

  ${py(`# --- Extract from existing columns ---
# Title from Name ("Mr.", "Mrs.", "Miss", etc.)
df['Title'] = df['Name'].str.extract(r' ([A-Za-z]+)\\.', expand=False)
df['Title'] = df['Title'].replace(
    ['Dr', 'Rev', 'Col', 'Major', 'Capt'], 'Rare'
)

# --- Combine features ---
df['FamilySize'] = df['SibSp'] + df['Parch'] + 1
df['IsAlone'] = (df['FamilySize'] == 1).astype(int)

# --- Bin continuous to categorical ---
df['AgeGroup'] = pd.cut(
    df['Age'], bins=[0, 12, 18, 60, 100],
    labels=['Child', 'Teen', 'Adult', 'Senior']
)
df['FareBin'] = pd.qcut(df['Fare'], q=4, labels=['Low', 'Med', 'High', 'VHigh'])

# --- Ratios and interactions ---
df['FarePerPerson'] = df['Fare'] / df['FamilySize']

# --- Domain-specific ---
# Deck letter from cabin: "C85" → "C"
df['Deck'] = df['Cabin'].str[0].fillna('Unknown')

# --- Polynomial features (for linear models) ---
from sklearn.preprocessing import PolynomialFeatures
poly = PolynomialFeatures(degree=2, interaction_only=False, include_bias=False)
X_poly = poly.fit_transform(X)`)}

  ${notes([
    "<code>str.extract</code> with regex — pulls titles from names. Titanic Mrs. usually survived; Mr. didn't.",
    "<code>FamilySize</code> — Single engineered feature that summarizes SibSp + Parch + self. More useful than either alone.",
    "<code>pd.cut</code> vs <code>pd.qcut</code> — cut splits by value ranges you define, qcut splits into equal-count buckets (quartiles).",
    "<code>PolynomialFeatures(degree=2)</code> — Creates squares and products: [a, b] → [a, b, a², ab, b²]. Lets linear models capture curves.",
  ])}
`);

S("p1-split", "1.8 Train-Test Split", "Part 1 — Data Preprocessing", `
  <h1><span class="eyebrow">Part 1 · Preprocessing</span>Train-Test Split</h1>
  <h3>Intuition</h3>
  <p>You need untouched data to evaluate the model honestly. Test-set performance is the only thing that matters — training-set performance is meaningless for deployment.</p>

  ${py(`from sklearn.model_selection import train_test_split

X = df.drop('Survived', axis=1)
y = df['Survived']

# Basic 80/20 split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# STRATIFIED (preserves class ratio — use for classification!)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# Three-way split: train / val / test
X_temp, X_test, y_temp, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)
X_train, X_val, y_train, y_val = train_test_split(
    X_temp, y_temp, test_size=0.25, random_state=42, stratify=y_temp
)
# 60/20/20 split`)}

  ${notes([
    "<code>random_state=42</code> — Makes splits reproducible. Without it, every run gives different train/test sets.",
    "<code>stratify=y</code> — Ensures train and test have the same % of each class. Critical for imbalanced data.",
    "Three-way split — Train for fitting, validation for tuning hyperparameters, test for final honest evaluation. Only touch test ONCE.",
  ])}

  ${warn("Don't peek at the test set", `<p>Every time you look at test performance and go back to tune, you slightly overfit to it. By the 20th iteration, your 'test' set is effectively a second validation set. Use CV for tuning, test only at the end.</p>`)}
`);

S("p1-selection", "1.9 Feature Selection", "Part 1 — Data Preprocessing", `
  <h1><span class="eyebrow">Part 1 · Preprocessing</span>Feature Selection</h1>
  <h3>Intuition</h3>
  <p>More features isn't always better. Irrelevant features add noise and slow training. Redundant features (highly correlated pairs) confuse linear models. Drop them.</p>

  ${py(`from sklearn.feature_selection import SelectKBest, f_classif, RFE
from sklearn.ensemble import RandomForestClassifier

# --- 1. Correlation-based (drop redundant) ---
corr = X_train.corr().abs()
upper = corr.where(np.triu(np.ones(corr.shape), k=1).astype(bool))
to_drop = [c for c in upper.columns if (upper[c] > 0.9).any()]
X_train = X_train.drop(columns=to_drop)

# --- 2. Statistical test (keep top K) ---
selector = SelectKBest(score_func=f_classif, k=10)
X_selected = selector.fit_transform(X_train, y_train)
top_features = X_train.columns[selector.get_support()]

# --- 3. Tree-based feature importance ---
rf = RandomForestClassifier(n_estimators=100, random_state=42)
rf.fit(X_train, y_train)
importances = pd.Series(rf.feature_importances_, index=X_train.columns)
importances.sort_values(ascending=False).head(10)

# --- 4. Recursive Feature Elimination ---
rfe = RFE(estimator=rf, n_features_to_select=10)
rfe.fit(X_train, y_train)
selected = X_train.columns[rfe.support_]`)}

  ${notes([
    "<code>np.triu(np.ones(...), k=1)</code> — Creates upper triangle mask. Correlation matrix is symmetric; we only need one half.",
    "<code>SelectKBest(f_classif)</code> — ANOVA F-test for classification, <code>f_regression</code> for regression. Picks features most statistically related to target.",
    "<code>feature_importances_</code> — RF tells you how much each feature contributed to splits. Fast and reliable for tabular data.",
    "RFE — Recursively drops weakest features, refits, repeats. Slow but thorough.",
  ])}
`);

S("p1-pipeline", "1.10 Full Preprocessing Pipeline", "Part 1 — Data Preprocessing", `
  <h1><span class="eyebrow">Part 1 · Preprocessing</span>Full Preprocessing Pipeline</h1>
  <p>Chaining all steps together means you can apply the exact same transformations to new data without manually re-running each step. This is what production pipelines look like.</p>

  ${py(`from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.ensemble import RandomForestClassifier

# Define feature types
numeric_features = ['Age', 'Fare', 'SibSp', 'Parch']
categorical_features = ['Sex', 'Embarked', 'Pclass']

# Numeric pipeline: impute → scale
numeric_pipe = Pipeline([
    ('impute', SimpleImputer(strategy='median')),
    ('scale', StandardScaler())
])

# Categorical pipeline: impute → one-hot
categorical_pipe = Pipeline([
    ('impute', SimpleImputer(strategy='most_frequent')),
    ('onehot', OneHotEncoder(handle_unknown='ignore', drop='first'))
])

# Combine
preprocessor = ColumnTransformer([
    ('num', numeric_pipe, numeric_features),
    ('cat', categorical_pipe, categorical_features)
])

# Full pipeline with model
full_pipe = Pipeline([
    ('prep', preprocessor),
    ('model', RandomForestClassifier(n_estimators=100, random_state=42))
])

full_pipe.fit(X_train, y_train)
print(f'Accuracy: {full_pipe.score(X_test, y_test):.4f}')

# One call handles everything on new data
predictions = full_pipe.predict(new_data)`)}

  ${notes([
    "<code>Pipeline</code> — Chains steps. Each step's output feeds next. Last step is the model.",
    "<code>ColumnTransformer</code> — Applies different pipelines to different column sets. Numeric gets scaling, categorical gets one-hot.",
    "<code>full_pipe.fit(X, y)</code> — Fits every step in order. <code>full_pipe.predict(X)</code> transforms then predicts in one call.",
    "Save with <code>joblib.dump(full_pipe, 'model.pkl')</code> — deployment ready. The scaler, encoder, and model all ride together.",
  ])}
`);

S("p1-imbalanced", "1.11 Imbalanced Data", "Part 1 — Data Preprocessing", `
  <h1><span class="eyebrow">Part 1 · Preprocessing · NEW</span>Imbalanced Data</h1>
  <h3>Intuition</h3>
  <p>If 99% of transactions are legitimate and 1% are fraud, a model that predicts "legitimate" always gets 99% accuracy while catching zero fraud. Standard training on imbalanced data produces useless models. You need to either rebalance the data or change the loss function.</p>

  <h3>Strategies</h3>
  ${table(
    ["Technique", "What it does", "When to use"],
    [
      ["Class weights", "Penalizes minority errors more in loss", "First thing to try — no data change"],
      ["Random oversampling", "Duplicates minority class rows", "Small datasets, risk of overfitting"],
      ["SMOTE", "Synthesizes new minority samples via interpolation", "Tabular data, standard first choice"],
      ["Random undersampling", "Drops majority class rows", "Huge majority, can afford data loss"],
      ["SMOTE + Tomek", "Oversample minority, clean noisy majority", "When boundaries are messy"],
    ]
  )}

  <h3>Implementation</h3>
  ${py(`from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from imblearn.over_sampling import SMOTE, RandomOverSampler
from imblearn.under_sampling import RandomUnderSampler
from imblearn.combine import SMOTETomek
from imblearn.pipeline import Pipeline as ImbPipeline

# --- 1. Class weights (easiest) ---
lr = LogisticRegression(class_weight='balanced')
# Or custom: class_weight={0: 1, 1: 10}
rf = RandomForestClassifier(class_weight='balanced', n_estimators=100)

# --- 2. SMOTE (synthetic minority oversampling) ---
smote = SMOTE(random_state=42, k_neighbors=5)
X_res, y_res = smote.fit_resample(X_train, y_train)
# y_train was 90/10 → y_res is 50/50

# --- 3. Combined pipeline (the RIGHT way) ---
# Note: use imblearn.Pipeline, not sklearn.Pipeline
pipe = ImbPipeline([
    ('scale', StandardScaler()),
    ('smote', SMOTE(random_state=42)),   # only applies during fit, not predict
    ('clf', RandomForestClassifier(random_state=42))
])
pipe.fit(X_train, y_train)

# --- 4. XGBoost's scale_pos_weight ---
import xgboost as xgb
# For binary imbalanced: ratio of negative to positive
scale = (y_train == 0).sum() / (y_train == 1).sum()
model = xgb.XGBClassifier(scale_pos_weight=scale, random_state=42)`)}

  ${notes([
    "<code>class_weight='balanced'</code> — Automatically weights classes inversely proportional to their frequency. Zero data change.",
    "<code>SMOTE</code> — For each minority sample, finds k nearest minority neighbors and creates synthetic points on the line between them. Not just copies.",
    "<code>imblearn.Pipeline</code> — Critical: only applies SMOTE during training. During predict, it's bypassed. Standard sklearn Pipeline would leak.",
    "<code>scale_pos_weight</code> — XGBoost's built-in way. Ratio of neg/pos tells it how much more to penalize positive-class mistakes.",
  ])}

  ${warn("Evaluation metric matters more than resampling", `<p>On imbalanced data, accuracy is a lie. Use <strong>F1-score</strong>, <strong>precision-recall AUC</strong>, or <strong>ROC-AUC</strong>. And never resample the test set — evaluate on the real distribution.</p>`)}
`);

// ============================================================
// PART 2 — ESSENTIAL MATH
// ============================================================

S("p2-linalg", "2.1 Linear Algebra Essentials", "Part 2 — Essential Math", `
  <h1><span class="eyebrow">Part 2 · Math</span>Linear Algebra Essentials</h1>
  <h3>Intuition</h3>
  <p>Every ML algorithm operates on vectors and matrices. Features are vectors, datasets are matrices, model weights are vectors or matrices. You don't need to be a mathematician — you need enough fluency to read equations and debug dimension errors.</p>

  <h3>Core concepts</h3>
  <h4>Vectors</h4>
  <p>A vector is an ordered list of numbers. A data row with 5 features is a 5-dimensional vector.</p>
  ${math("\\vec{x} = [x_1, x_2, x_3, x_4, x_5]")}

  <h4>Dot product</h4>
  <p>The dot product of two vectors equals the sum of element-wise products. It measures similarity. Used in every linear model.</p>
  ${math("\\vec{a} \\cdot \\vec{b} = \\sum_{i=1}^{n} a_i b_i")}

  <h4>Matrix multiplication</h4>
  <p>For matrices A (m×n) and B (n×p), the product is (m×p). The inner dimensions must match. This is the operation at the heart of every neural network forward pass.</p>
  ${math("(AB)_{ij} = \\sum_{k=1}^{n} A_{ik} B_{kj}")}

  <h4>Transpose</h4>
  <p>Flips rows and columns. Written Aᵀ. If A is m×n, Aᵀ is n×m.</p>

  <h4>Identity & inverse</h4>
  <p>Identity matrix I has 1s on diagonal, 0s elsewhere. For square A, the inverse A⁻¹ satisfies A·A⁻¹ = I. Used in the normal equation for linear regression.</p>

  <h4>Eigenvalues & eigenvectors</h4>
  <p>For square matrix A, an eigenvector v satisfies Av = λv where λ is the eigenvalue (a scalar). Eigen-decomposition is the foundation of PCA.</p>
  ${math("A\\vec{v} = \\lambda \\vec{v}")}

  <h3>NumPy in practice</h3>
  ${py(`import numpy as np

# Vectors
a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

# Dot product
np.dot(a, b)        # 32
a @ b               # same: @ is matrix-mul operator

# Matrix
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])

A @ B               # matrix multiplication
A.T                 # transpose
np.linalg.inv(A)    # inverse
np.linalg.det(A)    # determinant
np.linalg.norm(a)   # L2 norm (magnitude)

# Eigendecomposition
eigenvalues, eigenvectors = np.linalg.eig(A)

# Shape and broadcasting
X = np.random.randn(100, 5)   # 100 samples, 5 features
w = np.random.randn(5)        # weights
y_pred = X @ w                # shape: (100,)`)}

  ${tip("Dimension debugging", `<p>Most ML bugs are shape mismatches. Print <code>.shape</code> everywhere. Remember: <code>(m, n) @ (n, p) = (m, p)</code>. The inner dimensions must match and they disappear.</p>`)}
`);

S("p2-calculus", "2.2 Calculus Essentials", "Part 2 — Essential Math", `
  <h1><span class="eyebrow">Part 2 · Math</span>Calculus Essentials</h1>
  <h3>Intuition</h3>
  <p>Training any ML model = minimizing a loss function. Gradients tell you which direction to move the parameters to reduce loss. That's almost all the calculus you need.</p>

  <h4>Derivative</h4>
  <p>Slope of a function at a point. How fast does f(x) change as x changes?</p>
  ${math("f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}")}

  <h4>Partial derivative</h4>
  <p>Derivative with respect to one variable, holding others constant. For a loss L(w1, w2, ..., wn), ∂L/∂w_i tells you how L changes as you nudge only w_i.</p>

  <h4>Gradient</h4>
  <p>Vector of all partial derivatives. Points in the direction of steepest ascent. To minimize, move in the <em>negative</em> gradient direction.</p>
  ${math("\\nabla L = \\left[\\frac{\\partial L}{\\partial w_1}, \\frac{\\partial L}{\\partial w_2}, \\ldots, \\frac{\\partial L}{\\partial w_n}\\right]")}

  <h4>Chain rule</h4>
  <p>For composed functions, multiply derivatives along the chain. This is the entire mechanical basis of backpropagation.</p>
  ${math("\\frac{d}{dx}f(g(x)) = f'(g(x)) \\cdot g'(x)")}

  <h4>Gradient descent</h4>
  <p>The universal ML optimization algorithm.</p>
  ${math("w_{t+1} = w_t - \\alpha \\cdot \\nabla L(w_t)")}
  <p>α is the learning rate. Too big → overshoot and diverge. Too small → painfully slow.</p>

  <h3>Key derivatives to memorize</h3>
  ${table(
    ["Function", "Derivative"],
    [
      ["x^n", "n·x^(n-1)"],
      ["e^x", "e^x"],
      ["ln(x)", "1/x"],
      ["σ(x) = 1/(1+e^(-x))", "σ(x)·(1-σ(x))"],
      ["tanh(x)", "1 - tanh²(x)"],
      ["ReLU(x) = max(0,x)", "1 if x>0, else 0"],
    ]
  )}

  ${py(`import numpy as np

# Gradient of MSE loss w.r.t. weights (linear regression)
# L = (1/n) Σ(Xw - y)²
# dL/dw = (2/n) Xᵀ(Xw - y)

def gradient(X, y, w):
    n = len(y)
    return (2/n) * X.T @ (X @ w - y)

# Gradient descent loop
w = np.zeros(X.shape[1])
lr = 0.01
for epoch in range(1000):
    grad = gradient(X, y, w)
    w = w - lr * grad`)}
`);

S("p2-stats", "2.3 Statistics & Probability", "Part 2 — Essential Math", `
  <h1><span class="eyebrow">Part 2 · Math</span>Statistics & Probability</h1>

  <h4>Mean, median, mode</h4>
  <p>Mean = average. Median = middle value (robust to outliers). Mode = most frequent. If mean &gt;&gt; median, distribution is right-skewed.</p>

  <h4>Variance & standard deviation</h4>
  ${math("\\sigma^2 = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\mu)^2 \\qquad \\sigma = \\sqrt{\\sigma^2}")}
  <p>Std dev is in the same units as the original data — easier to interpret.</p>

  <h4>Normal distribution</h4>
  <p>Bell curve. 68% of values within ±1σ, 95% within ±2σ, 99.7% within ±3σ. Assumption behind many tests and models.</p>

  <h4>Probability basics</h4>
  <ul>
    <li><strong>P(A)</strong> — probability of event A</li>
    <li><strong>P(A|B)</strong> — conditional: probability of A given B happened</li>
    <li><strong>P(A, B)</strong> — joint: probability both happen</li>
    <li><strong>Independence:</strong> P(A, B) = P(A) · P(B) if A and B are independent</li>
  </ul>

  <h4>Bayes' Theorem</h4>
  ${math("P(A|B) = \\frac{P(B|A) \\cdot P(A)}{P(B)}")}
  <p>The foundation of Naive Bayes classifiers and probabilistic reasoning.</p>

  <h4>Example: Titanic Bayes</h4>
  ${py(`# Titanic data
# P(Survived) = 342/891 = 0.384
# P(Female) = 314/891 = 0.352
# P(Female | Survived) = 233/342 = 0.681

# Bayes: P(Survived | Female) = P(F|S) * P(S) / P(F)
#                            = 0.681 * 0.384 / 0.352
#                            = 0.742

# 74.2% survival rate for females! (vs 38.4% overall)`)}

  ${notes([
    "<code>P(Survived) = 0.384</code> — Prior probability. Without knowing anything about the person, 38.4% survived.",
    "<code>P(Female | Survived) = 0.681</code> — Likelihood. Of the survivors, 68.1% were female.",
    "<code>P(Survived | Female) = 0.742</code> — Posterior. Knowing someone is female updates our estimate from 38.4% to 74.2%. Naive Bayes does this for every feature simultaneously.",
  ])}
`);

S("p2-bias-variance", "2.4 Bias-Variance Tradeoff", "Part 2 — Essential Math", `
  <h1><span class="eyebrow">Part 2 · Math</span>Bias-Variance Tradeoff</h1>
  <p>The fundamental tension in ML: simple models underfit (high bias), complex models overfit (high variance). You need the sweet spot.</p>

  ${table(
    ["Symptom", "Problem", "Fix"],
    [
      ["High train error + high test error", "High bias (underfitting)", "More features, complex model, less regularization"],
      ["Low train error + high test error", "High variance (overfitting)", "More data, regularization, simpler model, dropout"],
      ["Low train error + low test error", "Good fit!", "Deploy it"],
    ]
  )}

  ${math("\\text{Expected Error} = \\text{Bias}^2 + \\text{Variance} + \\text{Irreducible Noise}")}

  <p>Visually: bias is how far predictions are from the true value on average. Variance is how much predictions fluctuate between different training sets. Total error is minimized somewhere in between.</p>

  ${tip("Diagnostic shortcut", `<p>Compare train vs test scores. Gap too small and both bad → bias problem (simple model). Gap too large → variance problem (overfitting). See §7.3 on learning curves for formal diagnosis.</p>`)}
`);

S("p2-metrics", "2.5 Evaluation Metrics", "Part 2 — Essential Math", `
  <h1><span class="eyebrow">Part 2 · Math</span>Evaluation Metrics</h1>

  <h3>Regression metrics</h3>
  ${table(
    ["Metric", "Formula", "Use when"],
    [
      ["MSE", "mean((y - ŷ)²)", "Penalize big errors heavily"],
      ["RMSE", "√MSE", "Want same units as target"],
      ["MAE", "mean(|y - ŷ|)", "Robust to outliers"],
      ["R²", "1 - SS_res/SS_tot", "Percent variance explained"],
    ]
  )}

  <h3>Classification metrics</h3>
  <p>All derived from the confusion matrix. TP = true positive, FP = false positive, FN = false negative, TN = true negative.</p>

  ${math("\\text{Precision} = \\frac{TP}{TP + FP} \\quad \\text{(of predicted positives, how many are right?)}")}
  ${math("\\text{Recall} = \\frac{TP}{TP + FN} \\quad \\text{(of actual positives, how many did we catch?)}")}
  ${math("F_1 = 2 \\cdot \\frac{\\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}}")}

  ${py(`from sklearn.metrics import (mean_squared_error, r2_score,
    accuracy_score, classification_report, confusion_matrix,
    precision_score, recall_score, f1_score, roc_auc_score)

# --- Regression ---
mse = mean_squared_error(y_test, y_pred)
rmse = np.sqrt(mse)
r2 = r2_score(y_test, y_pred)
print(f'RMSE: \${rmse*1000:.0f}  R2: {r2:.3f}')

# --- Classification ---
print(classification_report(y_test, y_pred))
# Shows precision, recall, F1 for each class
print(confusion_matrix(y_test, y_pred))
# [[TN, FP], [FN, TP]]

# ROC-AUC (threshold-independent)
y_proba = model.predict_proba(X_test)[:, 1]
auc = roc_auc_score(y_test, y_proba)`)}

  ${notes([
    "<strong>RMSE</strong> — same units as target. $4,200 RMSE on house prices means avg prediction is off by $4,200.",
    "<strong>R²</strong> — 0.85 means model explains 85% of variance. 1.0 = perfect, 0 = no better than predicting the mean.",
    "<strong>Precision</strong> — when model says positive, how often is it right? Low precision = false alarms.",
    "<strong>Recall</strong> — of actual positives, how many did we catch? Low recall = missed cases. Critical for disease/fraud detection.",
    "<strong>F1</strong> — harmonic mean of precision and recall. Single metric when both matter equally.",
    "<strong>ROC-AUC</strong> — area under ROC curve. 0.5 = random, 1.0 = perfect. Threshold-independent.",
  ])}

  ${warn("When accuracy lies", `<p>If 95% of emails are not spam, predicting 'not spam' for everything gives 95% accuracy but catches zero spam. Use precision, recall, F1, or AUC for imbalanced data.</p>`)}
`);

S("p2-regularization", "2.6 Regularization Deep-Dive", "Part 2 — Essential Math", `
  <h1><span class="eyebrow">Part 2 · Math · NEW</span>Regularization Deep-Dive</h1>
  <h3>Intuition</h3>
  <p>Regularization prevents overfitting by penalizing large model weights. The model still tries to fit the data, but pays a price for complexity. Smaller weights → simpler model → better generalization.</p>

  <h3>L2 (Ridge)</h3>
  ${math("L_{ridge} = \\text{MSE} + \\lambda \\sum_{i} w_i^2")}
  <p>Shrinks all weights toward zero, but rarely to exactly zero. Good when most features are somewhat useful.</p>

  <h3>L1 (Lasso)</h3>
  ${math("L_{lasso} = \\text{MSE} + \\lambda \\sum_{i} |w_i|")}
  <p>Drives some weights to exactly zero — automatic feature selection. Good when you suspect many features are irrelevant.</p>

  <h3>Elastic Net</h3>
  ${math("L_{elastic} = \\text{MSE} + \\lambda_1 \\sum|w_i| + \\lambda_2 \\sum w_i^2")}
  <p>Combines both. Gets sparsity of L1 with stability of L2.</p>

  <h3>Why does L1 zero weights but L2 doesn't?</h3>
  <p>Geometric answer: L1's constraint region is a diamond (corners on axes), L2's is a circle. Optimization usually lands at a corner of the diamond → some weights become exactly 0. The circle has no corners.</p>

  <h3>Implementation</h3>
  ${py(`from sklearn.linear_model import Ridge, Lasso, ElasticNet

# Ridge (L2)
ridge = Ridge(alpha=1.0)   # alpha = lambda; higher = more regularization
ridge.fit(X_train_scaled, y_train)

# Lasso (L1) — for feature selection
lasso = Lasso(alpha=0.1)
lasso.fit(X_train_scaled, y_train)
# Inspect which features were zeroed out
sparse_features = np.sum(lasso.coef_ == 0)
print(f'{sparse_features} features zeroed out')

# Elastic Net
enet = ElasticNet(alpha=0.1, l1_ratio=0.5)  # 50/50 L1/L2 mix
enet.fit(X_train_scaled, y_train)

# Choosing alpha with cross-validation
from sklearn.linear_model import RidgeCV, LassoCV
ridge_cv = RidgeCV(alphas=[0.001, 0.01, 0.1, 1, 10, 100])
ridge_cv.fit(X_train_scaled, y_train)
print(f'Best alpha: {ridge_cv.alpha_}')`)}

  <h3>Other regularization techniques</h3>
  <ul>
    <li><strong>Dropout</strong> — neural networks: randomly zero out neurons during training (see §8.2)</li>
    <li><strong>Early stopping</strong> — stop training when validation loss stops improving</li>
    <li><strong>Data augmentation</strong> — more effective training data from transformations (see §10.5)</li>
    <li><strong>Max-depth / min-samples-leaf</strong> — trees: limit complexity directly</li>
    <li><strong>Weight decay</strong> — L2 regularization applied during SGD updates</li>
  </ul>

  ${tip("Always scale before regularizing", `<p>Regularization penalizes weight magnitude. If one feature is in millions and another in 0-1 range, the big-range feature will need a tiny weight to contribute meaningfully — and regularization will over-penalize it. Scale first, always.</p>`)}
`);
// ============================================================
// PART 3 — REGRESSION
// ============================================================

S("p3-linear", "3.1 Linear Regression", "Part 3 — Regression", `
  <h1><span class="eyebrow">Part 3 · Regression</span>Linear Regression</h1>
  ${tip("Dataset: California Housing", `<p>20,640 houses with 8 features: MedInc, HouseAge, AveRooms, AveBedrms, Population, AveOccup, Latitude, Longitude. Target: MedHouseVal ($100k). Available via <code>fetch_california_housing()</code>.</p>`)}

  <h3>Intuition</h3>
  <p>Draw the best-fit line through your data. Each feature gets a weight (coefficient) that says "for every 1 unit increase in this feature, the predicted price changes by this much." Simple, interpretable, fast.</p>

  <h3>Theory & Math</h3>
  ${math("y = w_1 x_1 + w_2 x_2 + \\ldots + b \\quad \\text{(matrix form: } y = XW + b\\text{)}")}
  ${math("\\text{Loss (MSE): } L = \\frac{1}{n} \\sum (y_{pred} - y_{true})^2")}
  ${math("\\text{Normal Equation: } W = (X^T X)^{-1} X^T y")}
  ${math("\\text{Gradient: } \\frac{\\partial L}{\\partial W} = \\frac{2}{n} X^T (XW - y)")}

  <h3>Assumptions</h3>
  <ul>
    <li>Linear relationship between features and target</li>
    <li>No multicollinearity (features not highly correlated with each other)</li>
    <li>Homoscedasticity (constant variance of errors)</li>
    <li>Errors are normally distributed around zero</li>
  </ul>

  <h3>Implementation</h3>
  ${py(`from sklearn.datasets import fetch_california_housing
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import mean_squared_error, r2_score

housing = fetch_california_housing()
X = pd.DataFrame(housing.data, columns=housing.feature_names)
y = housing.target  # median house value in $100k

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42)

model = LinearRegression()
model.fit(X_train, y_train)
y_pred = model.predict(X_test)

print(f'R2: {r2_score(y_test, y_pred):.4f}')
print(f'RMSE: {np.sqrt(mean_squared_error(y_test, y_pred)):.4f}')
# R2: ~0.58, RMSE: ~0.74 ($100k)

# Inspect what the model learned
for feature, coef in zip(X.columns, model.coef_):
    print(f'{feature}: {coef:.4f}')
# MedInc has highest positive coef — income drives price`)}

  ${notes([
    "<code>LinearRegression()</code> uses the normal equation under the hood for small data, gradient descent for big data.",
    "<code>model.coef_</code> — learned weights, one per feature. Positive = increases prediction, negative = decreases.",
    "<code>model.intercept_</code> — the bias term b.",
    "R² = 0.58 means the model explains 58% of price variance. Linear is too simple here — Random Forest gets 0.80+.",
  ])}

  ${tip("Ridge & Lasso", `<p>For regularized linear regression, use <code>Ridge(alpha=1.0)</code> or <code>Lasso(alpha=0.1)</code>. See §2.6 for deep-dive on L1/L2 regularization.</p>`)}
`);

S("p3-poly", "3.2 Polynomial Regression", "Part 3 — Regression", `
  <h1><span class="eyebrow">Part 3 · Regression</span>Polynomial Regression</h1>
  <h3>Intuition</h3>
  <p>If your data curves, a straight line won't fit. Polynomial regression adds x², x³ etc. as new features, letting a linear model draw curves.</p>

  ${math("y = w_0 + w_1 x + w_2 x^2 + w_3 x^3 + \\ldots")}

  ${py(`from sklearn.preprocessing import PolynomialFeatures
from sklearn.pipeline import Pipeline

poly_pipe = Pipeline([
    ('poly', PolynomialFeatures(degree=2, include_bias=False)),
    ('scale', StandardScaler()),
    ('lr', LinearRegression())
])
poly_pipe.fit(X_train, y_train)
y_pred = poly_pipe.predict(X_test)
print(f'R2: {r2_score(y_test, y_pred):.4f}')
# Bumps R2 from ~0.58 to ~0.66`)}

  ${notes([
    "<code>degree=2</code> — adds x_i² and x_i·x_j (interactions). For 8 features, creates 44 total.",
    "<code>include_bias=False</code> — don't add a column of 1s; LinearRegression has its own intercept.",
    "Scale AFTER polynomial expansion — squared values can be huge.",
  ])}

  ${warn("Don't go too high", `<p>Degree 5+ almost always overfits. Degree 2-3 is the sweet spot. If you need more flexibility, use tree models or neural nets instead.</p>`)}
`);

S("p3-dt-reg", "3.3 Decision Tree Regression", "Part 3 — Regression", `
  <h1><span class="eyebrow">Part 3 · Regression</span>Decision Tree Regression</h1>
  <h3>Intuition</h3>
  <p>Split data into regions based on feature thresholds. "If MedInc &gt; 5, predict $400k. If MedInc &lt;= 5 and HouseAge &gt; 30, predict $220k..." Each split reduces variance within regions.</p>

  <h3>Theory</h3>
  <p>At each node, find the feature and threshold that minimize MSE across the two resulting groups. Recurse until max depth or min samples reached.</p>
  ${math("\\text{Split quality: } \\text{MSE}_{parent} - \\left(\\frac{n_L}{n}\\text{MSE}_L + \\frac{n_R}{n}\\text{MSE}_R\\right)")}

  ${py(`from sklearn.tree import DecisionTreeRegressor
from sklearn.tree import plot_tree

dt = DecisionTreeRegressor(max_depth=5, min_samples_leaf=20, random_state=42)
dt.fit(X_train, y_train)
print(f'R2: {dt.score(X_test, y_test):.4f}')
# R2: ~0.62 — better than plain linear

# Visualize
plt.figure(figsize=(20, 10))
plot_tree(dt, feature_names=X.columns, filled=True, max_depth=3)
plt.show()

# Feature importance
for feat, imp in zip(X.columns, dt.feature_importances_):
    print(f'{feat}: {imp:.3f}')`)}

  ${notes([
    "<code>max_depth=5</code> — hard limit on tree depth. Without it, trees overfit badly.",
    "<code>min_samples_leaf=20</code> — leaves must have 20+ samples. Prevents memorizing individual rows.",
    "<code>feature_importances_</code> — how much each feature reduced error across all splits. Free interpretability.",
  ])}

  ${warn("Single trees overfit", `<p>A single tree is rarely production-worthy. Use Random Forest (§3.4) or XGBoost (§3.5). Trees are ensembled for a reason.</p>`)}
`);

S("p3-rf-reg", "3.4 Random Forest Regression", "Part 3 — Regression", `
  <h1><span class="eyebrow">Part 3 · Regression</span>Random Forest Regression</h1>
  <h3>Intuition</h3>
  <p>Train many decision trees, each on a random subset of data and features. Average their predictions. Individual tree variance cancels out, giving stable, accurate predictions without tuning.</p>

  <h3>Theory</h3>
  <p>Two randomness sources: (1) <strong>Bootstrap sampling</strong> — each tree sees a different random subset of training data. (2) <strong>Feature bagging</strong> — at each split, only a random subset of features is considered. Together they make trees uncorrelated.</p>

  ${py(`from sklearn.ensemble import RandomForestRegressor

rf = RandomForestRegressor(
    n_estimators=100,
    max_depth=20,
    min_samples_leaf=5,
    max_features='sqrt',
    n_jobs=-1,
    random_state=42
)
rf.fit(X_train, y_train)
print(f'R2: {rf.score(X_test, y_test):.4f}')
# R2: ~0.81 — jumps from 0.62 with a single tree

# Feature importance
importances = pd.Series(rf.feature_importances_, index=X.columns)
importances.sort_values(ascending=False).plot.barh()
plt.show()`)}

  ${notes([
    "<code>n_estimators=100</code> — number of trees. More = better and slower. Diminishing returns past ~500.",
    "<code>max_features='sqrt'</code> — each split considers sqrt(n_features) random features. Controls decorrelation.",
    "<code>n_jobs=-1</code> — use all CPU cores. Trees are embarrassingly parallel.",
    "No scaling needed — trees split on thresholds, not distances.",
  ])}

  ${tip("When to use RF", `<p>Default go-to for tabular data. Requires almost no tuning, handles missing-ish data, doesn't need scaling, built-in importance. XGBoost beats it at scale but RF is the safer first try.</p>`)}
`);

S("p3-xgb-reg", "3.5 Gradient Boosting (XGBoost)", "Part 3 — Regression", `
  <h1><span class="eyebrow">Part 3 · Regression</span>Gradient Boosting (XGBoost)</h1>
  <h3>Intuition</h3>
  <p>Train trees sequentially. Each new tree corrects the mistakes of the previous ensemble. Unlike RF which averages independent trees, boosting <em>learns from residuals</em>.</p>

  <h3>Theory</h3>
  ${math("F_m(x) = F_{m-1}(x) + \\eta \\cdot h_m(x)")}
  <p>where h_m is a tree fit to the residual errors of F_{m-1}, and η is the learning rate.</p>

  ${py(`from xgboost import XGBRegressor

xgb = XGBRegressor(
    n_estimators=500,
    max_depth=6,
    learning_rate=0.05,
    subsample=0.8,
    colsample_bytree=0.8,
    random_state=42,
    n_jobs=-1,
    early_stopping_rounds=50
)
xgb.fit(X_train, y_train,
        eval_set=[(X_test, y_test)],
        verbose=False)

print(f'R2: {xgb.score(X_test, y_test):.4f}')
# R2: ~0.83 — usually best on tabular data

# Feature importance (gain-based)
xgb.get_booster().get_score(importance_type='gain')`)}

  ${notes([
    "<code>learning_rate=0.05</code> — how much each tree contributes. Lower = more trees needed but better generalization.",
    "<code>subsample=0.8</code> — each tree trains on random 80% of rows. Regularization.",
    "<code>colsample_bytree=0.8</code> — each tree uses random 80% of features.",
    "<code>early_stopping_rounds=50</code> — stop if validation doesn't improve for 50 rounds. Prevents overfitting.",
  ])}

  ${tip("LightGBM alternative", `<p>For &gt;100k rows, LightGBM is 3-10× faster than XGBoost with similar accuracy. Same API, different import: <code>from lightgbm import LGBMRegressor</code>.</p>`)}
`);

S("p3-svr", "3.6 Support Vector Regression", "Part 3 — Regression", `
  <h1><span class="eyebrow">Part 3 · Regression</span>Support Vector Regression</h1>
  <h3>Intuition</h3>
  <p>Find a function where most predictions fall within an epsilon-tube around the true values. Points outside the tube are "support vectors" and define the model. Robust to outliers.</p>

  ${py(`from sklearn.svm import SVR

# Kernel trick for non-linear regression
svr = SVR(kernel='rbf', C=1.0, epsilon=0.1, gamma='scale')
svr.fit(X_train_scaled, y_train)
print(f'R2: {svr.score(X_test_scaled, y_test):.4f}')`)}

  ${notes([
    "<code>kernel='rbf'</code> — radial basis function; captures non-linearity. Use 'linear' for linear SVR.",
    "<code>C</code> — regularization inverse. Higher C = fits training data more tightly.",
    "<code>epsilon</code> — width of the 'no-penalty' tube. Larger = more tolerant of small errors.",
    "SVR requires scaling and is slow on big data (>10k rows).",
  ])}
`);

S("p3-knn-reg", "3.7 KNN Regression", "Part 3 — Regression", `
  <h1><span class="eyebrow">Part 3 · Regression</span>KNN Regression</h1>
  <h3>Intuition</h3>
  <p>To predict a new point, find its K nearest neighbors in the training set and average their target values. No learning involved — just lookup.</p>

  ${py(`from sklearn.neighbors import KNeighborsRegressor

knn = KNeighborsRegressor(n_neighbors=5, weights='distance')
knn.fit(X_train_scaled, y_train)
print(f'R2: {knn.score(X_test_scaled, y_test):.4f}')`)}

  ${notes([
    "<code>n_neighbors=5</code> — odd numbers prevent ties. Too small overfits, too large underfits.",
    "<code>weights='distance'</code> — closer neighbors count more than far ones. Usually better than default 'uniform'.",
    "MUST scale features — distance is geometric.",
    "Slow on big data — computes distance to every training point at inference.",
  ])}
`);

// ============================================================
// PART 4 — CLASSIFICATION
// ============================================================

S("p4-logistic", "4.1 Logistic Regression", "Part 4 — Classification", `
  <h1><span class="eyebrow">Part 4 · Classification</span>Logistic Regression</h1>
  ${tip("Dataset: Breast Cancer Wisconsin", `<p>569 samples, 30 numeric features (mean/std/worst of cell measurements), binary target (malignant=0, benign=1). Available via <code>load_breast_cancer()</code>. Used throughout Part 4.</p>`)}

  <h3>Intuition</h3>
  <p>Linear regression predicts any number. Logistic regression squashes the output through a sigmoid, turning it into a probability between 0 and 1. Predict class 1 if probability &gt; 0.5.</p>

  <h3>Theory</h3>
  ${math("z = w_1 x_1 + \\ldots + w_n x_n + b")}
  ${math("\\sigma(z) = \\frac{1}{1 + e^{-z}}")}
  ${math("\\text{Loss (Log-loss): } L = -\\frac{1}{n} \\sum [y_i \\log(\\hat{y}_i) + (1-y_i)\\log(1-\\hat{y}_i)]")}

  ${py(`from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression

data = load_breast_cancer()
X = pd.DataFrame(data.data, columns=data.feature_names)
y = data.target

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y)

scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s = scaler.transform(X_test)

lr = LogisticRegression(C=1.0, max_iter=1000, random_state=42)
lr.fit(X_train_s, y_train)
print(f'Accuracy: {lr.score(X_test_s, y_test):.4f}')
# ~0.97

# Get probabilities
y_proba = lr.predict_proba(X_test_s)[:, 1]
# Use for ROC-AUC, threshold tuning`)}

  ${notes([
    "<code>C=1.0</code> — inverse of regularization strength. Lower C = more regularization.",
    "<code>max_iter=1000</code> — solver iterations. Increase if you see a convergence warning.",
    "<code>predict_proba</code> — returns [P(class=0), P(class=1)] per sample. Use [:, 1] for positive class probability.",
    "Scale features first — gradient-based solver is sensitive to scale.",
  ])}

  ${tip("Multi-class", `<p>For 3+ classes, use <code>multi_class='multinomial'</code> (softmax) or 'ovr' (one-vs-rest).</p>`)}
`);

S("p4-dt-cls", "4.2 Decision Tree Classification", "Part 4 — Classification", `
  <h1><span class="eyebrow">Part 4 · Classification</span>Decision Tree Classification</h1>
  <h3>Intuition</h3>
  <p>Same structure as regression tree, but split criterion is <em>Gini impurity</em> or <em>entropy</em> — measures how mixed the classes are in a node. Leaves predict the majority class.</p>

  <h3>Theory</h3>
  ${math("\\text{Gini} = 1 - \\sum_i p_i^2 \\qquad \\text{Entropy} = -\\sum_i p_i \\log_2 p_i")}
  <p>Both measure "purity". Gini is faster; entropy is slightly more balanced. Almost always gives same tree.</p>

  ${py(`from sklearn.tree import DecisionTreeClassifier

dt = DecisionTreeClassifier(
    criterion='gini',
    max_depth=5,
    min_samples_leaf=10,
    random_state=42
)
dt.fit(X_train, y_train)
print(f'Accuracy: {dt.score(X_test, y_test):.4f}')

# Predict class probabilities
y_proba = dt.predict_proba(X_test)`)}

  ${notes([
    "Doesn't need scaling — tree splits are threshold-based.",
    "<code>max_depth</code> and <code>min_samples_leaf</code> — main tools to prevent overfitting.",
    "Single tree accuracy usually 90-93%. RF and XGBoost push to 97%+.",
  ])}
`);

S("p4-rf-cls", "4.3 Random Forest Classification", "Part 4 — Classification", `
  <h1><span class="eyebrow">Part 4 · Classification</span>Random Forest Classification</h1>
  <p>Same bagging idea as regression (§3.4). Each tree votes; majority class wins. For probabilities, average tree probabilities.</p>

  ${py(`from sklearn.ensemble import RandomForestClassifier

rf = RandomForestClassifier(
    n_estimators=200,
    max_depth=15,
    min_samples_leaf=3,
    max_features='sqrt',
    class_weight='balanced',
    n_jobs=-1,
    random_state=42
)
rf.fit(X_train, y_train)
print(f'Accuracy: {rf.score(X_test, y_test):.4f}')
# ~0.97+`)}

  ${notes([
    "<code>class_weight='balanced'</code> — auto-weights classes by frequency. Drop if balanced.",
    "Trees are parallel — <code>n_jobs=-1</code> uses all cores.",
    "No scaling needed. Extremely robust out-of-the-box.",
  ])}
`);

S("p4-xgb-cls", "4.4 Gradient Boosting Classification", "Part 4 — Classification", `
  <h1><span class="eyebrow">Part 4 · Classification</span>Gradient Boosting Classification</h1>

  ${py(`from xgboost import XGBClassifier

xgb = XGBClassifier(
    n_estimators=500,
    max_depth=5,
    learning_rate=0.05,
    subsample=0.8,
    colsample_bytree=0.8,
    eval_metric='logloss',
    random_state=42,
    n_jobs=-1,
    early_stopping_rounds=30
)
xgb.fit(X_train, y_train,
        eval_set=[(X_test, y_test)],
        verbose=False)
print(f'Accuracy: {xgb.score(X_test, y_test):.4f}')
# ~0.98

# For imbalanced data
# scale_pos_weight = (negative count) / (positive count)`)}

  ${notes([
    "<code>eval_metric='logloss'</code> — cross-entropy. Use 'auc' for imbalanced data.",
    "Best single-model performance on tabular data.",
    "For multi-class, use <code>objective='multi:softmax'</code>.",
  ])}
`);

S("p4-svm", "4.5 Support Vector Machine", "Part 4 — Classification", `
  <h1><span class="eyebrow">Part 4 · Classification</span>Support Vector Machine</h1>
  <h3>Intuition</h3>
  <p>Find the hyperplane that maximally separates the two classes. The "margin" is the distance from the hyperplane to the nearest points (support vectors). Wider margin = more confident classifier.</p>

  <h3>Kernel trick</h3>
  <p>If data isn't linearly separable, project into higher dimensions where it becomes separable, without explicitly computing the projection. RBF kernel is the magic.</p>

  ${py(`from sklearn.svm import SVC

svm = SVC(
    kernel='rbf',
    C=1.0,
    gamma='scale',
    probability=True,
    random_state=42
)
svm.fit(X_train_s, y_train)
print(f'Accuracy: {svm.score(X_test_s, y_test):.4f}')
# ~0.97

# Number of support vectors (complexity indicator)
print(f'Support vectors: {len(svm.support_)}')`)}

  ${notes([
    "<code>kernel='rbf'</code> — default, works well for most problems. 'linear' for high-dim sparse, 'poly' rarely used.",
    "<code>C</code> — higher = softer margin, fits tighter. Classic overfit control.",
    "<code>gamma</code> — RBF width. 'scale' = 1/(n_features · var(X)). Higher = tighter, more complex boundary.",
    "<code>probability=True</code> — enables predict_proba but 5x slower to fit.",
  ])}

  ${warn("Slow on big data", `<p>SVM training is O(n²) to O(n³). Avoid for &gt;50k rows. Use LinearSVC or SGDClassifier for large scale.</p>`)}
`);

S("p4-knn-cls", "4.6 KNN Classification", "Part 4 — Classification", `
  <h1><span class="eyebrow">Part 4 · Classification</span>KNN Classification</h1>

  ${py(`from sklearn.neighbors import KNeighborsClassifier

knn = KNeighborsClassifier(n_neighbors=5, weights='distance')
knn.fit(X_train_s, y_train)
print(f'Accuracy: {knn.score(X_test_s, y_test):.4f}')`)}

  ${notes([
    "Find K nearest training points, vote by majority class.",
    "Must scale features — distance is geometric.",
    "Slow at inference, fast at training (just stores data).",
    "Good baseline; rarely wins competitions.",
  ])}
`);

S("p4-nb", "4.7 Naive Bayes", "Part 4 — Classification", `
  <h1><span class="eyebrow">Part 4 · Classification</span>Naive Bayes</h1>
  <h3>Intuition</h3>
  <p>Apply Bayes' theorem assuming all features are independent. That assumption is often wrong — but the math still works surprisingly well, especially for text.</p>

  ${math("P(y|x_1, \\ldots, x_n) \\propto P(y) \\prod_i P(x_i|y)")}

  ${py(`from sklearn.naive_bayes import GaussianNB, MultinomialNB

# Gaussian: for continuous features (assumes normal distribution)
nb = GaussianNB()
nb.fit(X_train_s, y_train)
print(f'Accuracy: {nb.score(X_test_s, y_test):.4f}')

# Multinomial: for count data (text, word counts)
# from sklearn.feature_extraction.text import CountVectorizer
# vec = CountVectorizer()
# X_counts = vec.fit_transform(text_corpus)
# nb = MultinomialNB()
# nb.fit(X_counts, y)`)}

  ${notes([
    "GaussianNB — continuous features. Fast baseline.",
    "MultinomialNB — text/count data. Default for spam detection.",
    "BernoulliNB — binary features only.",
    "Despite 'naive' assumption, beats most models on text with TF-IDF.",
  ])}
`);

S("p4-stacking", "4.8 Stacking & Voting", "Part 4 — Classification", `
  <h1><span class="eyebrow">Part 4 · Classification · NEW</span>Stacking & Voting</h1>
  <h3>Intuition</h3>
  <p>Combining multiple models usually beats any single one — they make different mistakes, which cancel out. Two ways: <strong>voting</strong> (average predictions) and <strong>stacking</strong> (train a meta-model on base model predictions).</p>

  <h3>Voting</h3>
  ${py(`from sklearn.ensemble import VotingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier

# Hard voting (majority class)
voting = VotingClassifier(
    estimators=[
        ('lr', LogisticRegression(max_iter=1000)),
        ('rf', RandomForestClassifier(n_estimators=100, random_state=42)),
        ('xgb', XGBClassifier(n_estimators=100, random_state=42, eval_metric='logloss'))
    ],
    voting='hard'
)

# Soft voting (avg probabilities — usually better)
voting_soft = VotingClassifier(
    estimators=[...],
    voting='soft'
)
voting_soft.fit(X_train, y_train)
print(f'Voting Accuracy: {voting_soft.score(X_test, y_test):.4f}')`)}

  <h3>Stacking</h3>
  <p>Base models make predictions. A final "meta-model" learns how to combine them. Usually beats voting.</p>

  ${py(`from sklearn.ensemble import StackingClassifier

stack = StackingClassifier(
    estimators=[
        ('rf', RandomForestClassifier(n_estimators=100, random_state=42)),
        ('xgb', XGBClassifier(n_estimators=100, random_state=42, eval_metric='logloss')),
        ('svm', SVC(kernel='rbf', probability=True, random_state=42))
    ],
    final_estimator=LogisticRegression(),
    cv=5,
    n_jobs=-1
)
stack.fit(X_train_s, y_train)
print(f'Stacking Accuracy: {stack.score(X_test_s, y_test):.4f}')`)}

  ${notes([
    "<code>cv=5</code> — base models trained on 4 folds, predict on 5th. Prevents the meta-model from seeing data the base models trained on.",
    "<code>final_estimator=LogisticRegression()</code> — keep it simple. Complex meta-models overfit to base predictions.",
    "Diversity matters more than individual strength — pick base models with different inductive biases (tree + linear + kernel).",
    "Usually 0.5-2% accuracy gain over the best single model. Worth it for competitions, overkill for most production.",
  ])}

  ${tip("When to stack", `<p>Stacking trades simplicity for 1-2% gain. Worth it on Kaggle; often not worth it in production. Deployment complexity and latency increase. A well-tuned XGBoost is usually enough.</p>`)}
`);
// ============================================================
// PART 5 — UNSUPERVISED
// ============================================================

S("p5-kmeans", "5.1 K-Means Clustering", "Part 5 — Unsupervised", `
  <h1><span class="eyebrow">Part 5 · Unsupervised</span>K-Means Clustering</h1>
  ${tip("Dataset: Mall Customers", `<p>200 customers with Annual Income and Spending Score. Classic dataset for customer segmentation. No target variable — just finding groups.</p>`)}

  <h3>Intuition</h3>
  <p>Place K cluster centers. Assign each point to the nearest center. Move each center to the mean of its assigned points. Repeat until centers stop moving.</p>

  <h3>Algorithm</h3>
  <ol>
    <li>Randomly initialize K cluster centers</li>
    <li>Assign each point to nearest center (Euclidean distance)</li>
    <li>Move each center to the mean of its cluster</li>
    <li>Repeat 2-3 until centers don't move</li>
  </ol>

  ${math("\\text{Objective: } \\min \\sum_{k=1}^{K} \\sum_{x \\in C_k} ||x - \\mu_k||^2")}

  ${py(`from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

# Must scale (K-Means uses distance)
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Elbow method to find optimal K
inertias = []
for k in range(1, 11):
    km = KMeans(n_clusters=k, random_state=42, n_init=10)
    km.fit(X_scaled)
    inertias.append(km.inertia_)

plt.plot(range(1, 11), inertias, 'bo-')
plt.xlabel('K')
plt.ylabel('Inertia (within-cluster sum of squares)')
plt.title('Elbow Method')
plt.show()
# Look for the "elbow" — K where adding more clusters stops helping much

# Fit final model
km = KMeans(n_clusters=5, random_state=42, n_init=10)
km.fit(X_scaled)
labels = km.labels_
centers = km.cluster_centers_

# Evaluate
from sklearn.metrics import silhouette_score
score = silhouette_score(X_scaled, labels)
print(f'Silhouette: {score:.3f}')  # -1 to 1, higher is better`)}

  ${notes([
    "<code>n_init=10</code> — runs 10 different random initializations and keeps the best. K-Means is sensitive to init.",
    "<code>inertia_</code> — total within-cluster sum of squared distances. Lower is tighter clusters.",
    "<code>silhouette_score</code> — how well-separated clusters are. >0.5 is good, >0.7 excellent.",
    "<code>cluster_centers_</code> — the final K points. Profile each to understand what each cluster means.",
  ])}

  ${warn("K-Means limitations", `<p>Assumes spherical, equal-sized clusters. Fails on elongated or irregular shapes (use DBSCAN, §5.3). Sensitive to outliers. Must choose K in advance (use elbow or silhouette).</p>`)}
`);

S("p5-hier", "5.2 Hierarchical Clustering", "Part 5 — Unsupervised", `
  <h1><span class="eyebrow">Part 5 · Unsupervised</span>Hierarchical Clustering</h1>
  <h3>Intuition</h3>
  <p>Start with each point as its own cluster. Repeatedly merge the two closest clusters until everything is one big cluster. The result is a tree (dendrogram) you can cut at any height.</p>

  ${py(`from sklearn.cluster import AgglomerativeClustering
from scipy.cluster.hierarchy import dendrogram, linkage

# Dendrogram (to choose K visually)
Z = linkage(X_scaled, method='ward')
dendrogram(Z, truncate_mode='lastp', p=30)
plt.show()

# Fit with chosen K
hc = AgglomerativeClustering(n_clusters=5, linkage='ward')
labels = hc.fit_predict(X_scaled)`)}

  ${notes([
    "<code>method='ward'</code> — minimizes within-cluster variance. Default and usually best.",
    "Dendrogram — cut at any height to get a different K. Visually choose based on gap heights.",
    "Slower than K-Means: O(n²) memory. Not for >10k points.",
    "No need to pre-specify K — you can decide after seeing the dendrogram.",
  ])}
`);

S("p5-dbscan", "5.3 DBSCAN", "Part 5 — Unsupervised", `
  <h1><span class="eyebrow">Part 5 · Unsupervised</span>DBSCAN</h1>
  <h3>Intuition</h3>
  <p>Density-based clustering. Points with enough neighbors within radius ε form a cluster. Isolated points are labeled noise. No need to specify K, handles irregular shapes.</p>

  ${py(`from sklearn.cluster import DBSCAN

db = DBSCAN(eps=0.5, min_samples=5)
labels = db.fit_predict(X_scaled)

n_clusters = len(set(labels)) - (1 if -1 in labels else 0)
n_noise = (labels == -1).sum()
print(f'{n_clusters} clusters, {n_noise} noise points')`)}

  ${notes([
    "<code>eps</code> — neighborhood radius. Too small → all noise. Too big → one big cluster. Use k-distance plot to choose.",
    "<code>min_samples</code> — min points to form a dense region. Start with 2*n_features.",
    "Label -1 = noise. Built-in anomaly detection.",
    "Great for irregular shapes and outlier detection; struggles with varying densities.",
  ])}
`);

S("p5-pca", "5.4 PCA (Principal Component Analysis)", "Part 5 — Unsupervised", `
  <h1><span class="eyebrow">Part 5 · Unsupervised</span>PCA (Principal Component Analysis)</h1>
  <h3>Intuition</h3>
  <p>Find new axes (principal components) along which the data varies most. Project data onto fewer of these axes to reduce dimensionality with minimal info loss. Used for visualization, speeding up training, removing multicollinearity.</p>

  <h3>Theory</h3>
  ${math("\\text{PCA finds eigenvectors of the covariance matrix } C = \\frac{1}{n}X^T X")}
  <p>Eigenvectors with largest eigenvalues are the directions of greatest variance.</p>

  ${py(`from sklearn.decomposition import PCA

# Always scale before PCA
scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)

# Auto-pick components to keep 95% variance
pca = PCA(n_components=0.95)
X_pca = pca.fit_transform(X_train_s)
print(f'Reduced from {X_train_s.shape[1]} to {X_pca.shape[1]} components')

# Scree plot — how much variance each component captures
plt.plot(range(1, len(pca.explained_variance_ratio_)+1),
         np.cumsum(pca.explained_variance_ratio_), 'bo-')
plt.axhline(y=0.95, color='r', linestyle='--')
plt.xlabel('Components')
plt.ylabel('Cumulative Variance')
plt.show()

# Visualize in 2D
pca_2d = PCA(n_components=2)
X_2d = pca_2d.fit_transform(X_train_s)
plt.scatter(X_2d[:, 0], X_2d[:, 1], c=y_train, cmap='coolwarm')
plt.xlabel('PC1')
plt.ylabel('PC2')
plt.show()`)}

  ${notes([
    "<code>n_components=0.95</code> — automatically picks enough components to preserve 95% of variance.",
    "<code>explained_variance_ratio_</code> — how much info each component keeps. e.g., [0.44, 0.19, 0.10] means PC1=44%, PC2=19%, PC3=10%.",
    "<code>cumsum</code> — cumulative variance. Shows diminishing returns; usually first 3-5 components capture 80%+.",
    "Must scale before PCA — components are variance-based; big-range features would dominate.",
  ])}

  ${tip("When to use PCA", `<p>>50 features, or visualization of high-dim data, or to speed up training, or to remove multicollinearity. Trade-off: loses interpretability (components are linear combos of original features).</p>`)}
`);

// ============================================================
// PART 6 — ALGORITHM SELECTION
// ============================================================

S("p6-problem", "6.1 Problem Type", "Part 6 — Algorithm Selection", `
  <h1><span class="eyebrow">Part 6 · Algorithm Selection</span>Problem Type</h1>
  <p>Your decision framework for choosing the right algorithm for any problem.</p>

  ${table(
    ["Question", "Answer", "Type"],
    [
      ["Have labels (target variable)?", "Yes", "Supervised Learning"],
      ["Have labels?", "No", "Unsupervised Learning"],
      ["Target is continuous?", "Yes → Supervised", "Regression"],
      ["Target is categorical?", "Yes → Supervised", "Classification"],
      ["Want to group similar data?", "Yes → Unsupervised", "Clustering"],
      ["Want to reduce features?", "Yes → Unsupervised", "Dimensionality Reduction"],
      ["Predict sequence over time?", "Yes", "Time Series (Part 11)"],
      ["Text / images?", "Yes", "NLP / CV (Parts 9-10)"],
    ]
  )}
`);

S("p6-regression", "6.2 Regression Decision Tree", "Part 6 — Algorithm Selection", `
  <h1><span class="eyebrow">Part 6 · Algorithm Selection</span>Regression Decision Tree</h1>
  <ul>
    <li><strong>Linear relationship + interpretability</strong> → Linear Regression (+ Ridge/Lasso)</li>
    <li><strong>Slight curve</strong> → Polynomial Regression (degree 2-3)</li>
    <li><strong>Non-linear + best accuracy + tabular</strong> → XGBoost / LightGBM</li>
    <li><strong>Non-linear + good default + less tuning</strong> → Random Forest</li>
    <li><strong>Small data + outliers</strong> → SVR</li>
    <li><strong>Small data + quick baseline</strong> → KNN Regression</li>
    <li><strong>Time series</strong> → ARIMA / Prophet / LSTM (Part 11)</li>
  </ul>
`);

S("p6-classification", "6.3 Classification Decision Tree", "Part 6 — Algorithm Selection", `
  <h1><span class="eyebrow">Part 6 · Algorithm Selection</span>Classification Decision Tree</h1>
  <ul>
    <li><strong>Text data</strong> → Naive Bayes (fast) or TF-IDF + Logistic Regression</li>
    <li><strong>Tabular + best accuracy</strong> → XGBoost / LightGBM</li>
    <li><strong>Tabular + good default</strong> → Random Forest</li>
    <li><strong>Tabular + interpretability</strong> → Logistic Regression or Decision Tree</li>
    <li><strong>Small data + non-linear</strong> → SVM (RBF kernel)</li>
    <li><strong>Quick baseline + small data</strong> → KNN</li>
    <li><strong>Images</strong> → CNN (Part 10)</li>
    <li><strong>Extreme accuracy needed</strong> → Stacking ensemble (§4.8)</li>
  </ul>
`);

S("p6-clustering", "6.4 Clustering Decision Tree", "Part 6 — Algorithm Selection", `
  <h1><span class="eyebrow">Part 6 · Algorithm Selection</span>Clustering Decision Tree</h1>
  <ul>
    <li><strong>Know K + spherical clusters</strong> → K-Means</li>
    <li><strong>Don't know K + want to explore</strong> → Hierarchical (dendrogram)</li>
    <li><strong>Irregular shapes + outlier detection</strong> → DBSCAN</li>
    <li><strong>Very high-dim</strong> → PCA first, then cluster</li>
    <li><strong>Anomaly detection</strong> → Isolation Forest / One-Class SVM / DBSCAN noise</li>
  </ul>
`);

S("p6-cheatsheet", "6.5 Cheat Sheet", "Part 6 — Algorithm Selection", `
  <h1><span class="eyebrow">Part 6 · Algorithm Selection</span>Cheat Sheet</h1>
  ${table(
    ["Scenario", "First Try", "Second Try"],
    [
      ["Predict a price/amount", "Random Forest → XGBoost", "Linear Regression"],
      ["Classify spam/not spam", "Logistic Reg → RF", "Naive Bayes"],
      ["Classify text", "NB + TF-IDF / LR", "Fine-tuned transformer"],
      ["Customer segmentation", "K-Means", "DBSCAN"],
      ["Anomaly detection", "DBSCAN / Isolation Forest", "One-class SVM"],
      ["Too many features", "PCA then your algo", "Lasso (built-in selection)"],
      ["Tiny dataset (<500)", "LR / SVM / KNN", "Naive Bayes"],
      ["Huge dataset (>100k)", "LightGBM", "Random Forest"],
      ["Need interpretability", "Linear/Logistic Reg", "Decision Tree + SHAP"],
      ["Best accuracy", "XGBoost / LightGBM", "Stacking ensemble"],
      ["Imbalanced classes", "XGBoost (scale_pos_weight)", "SMOTE + RF"],
      ["Images", "CNN (transfer learning)", "Vision Transformer"],
      ["Text understanding", "BERT fine-tune", "Few-shot LLM"],
      ["Time series forecast", "Prophet / ARIMA", "LSTM / Temporal Fusion"],
    ]
  )}

  <h3>Scaling requirements</h3>
  ${table(
    ["NEEDS Scaling", "Does NOT Need Scaling"],
    [
      ["KNN (distance-based)", "Decision Tree (threshold-based)"],
      ["SVM / SVR (margin-based)", "Random Forest (tree ensemble)"],
      ["Linear / Logistic Regression (gradient-based)", "XGBoost / LightGBM (tree ensemble)"],
      ["K-Means (distance-based)", "Naive Bayes (probability-based)"],
      ["PCA (variance-based)", ""],
      ["Neural Networks (gradient-based)", ""],
    ]
  )}

  <h3>Data size guidelines</h3>
  ${table(
    ["Dataset Size", "Recommended", "Avoid"],
    [
      ["< 500 rows", "LR, SVM, KNN, Naive Bayes", "Deep learning, XGBoost"],
      ["500 - 10k", "Random Forest, XGBoost, SVM", "Deep learning"],
      ["10k - 100k", "XGBoost, LightGBM, RF", "KNN, SVM (slow)"],
      ["> 100k", "LightGBM, SGD, Neural Nets", "SVM, KNN, single tree"],
    ]
  )}
`);

// ============================================================
// PART 7 — EVALUATION & TUNING
// ============================================================

S("p7-cv", "7.1 Cross-Validation", "Part 7 — Evaluation & Tuning", `
  <h1><span class="eyebrow">Part 7 · Evaluation</span>Cross-Validation</h1>
  <h3>Intuition</h3>
  <p>Don't evaluate on a single train-test split. K-Fold trains K times on different data portions and averages performance. Gives you a stability estimate (std dev) in addition to mean performance.</p>

  ${py(`from sklearn.model_selection import cross_val_score

# 5-fold CV on breast cancer with Random Forest
rfc = RandomForestClassifier(n_estimators=100, random_state=42)
scores = cross_val_score(rfc, X_train_s, y_train, cv=5, scoring='f1')
print(f'F1: {scores.mean():.4f} +/- {scores.std():.4f}')
# Example: F1: 0.9712 +/- 0.0089

# Stratified K-Fold (preserves class balance per fold)
from sklearn.model_selection import StratifiedKFold
skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
scores = cross_val_score(rfc, X, y, cv=skf, scoring='f1')`)}

  ${notes([
    "<code>cv=5</code> — splits data into 5 chunks. Train on 4, test on 1, rotate 5 times. Reports 5 scores.",
    "<code>scoring</code> options: 'accuracy', 'precision', 'recall', 'f1', 'roc_auc', 'neg_mean_squared_error'.",
    "Low std (<0.01) means stable model. High std (>0.05) means sensitive to data split = probable overfitting.",
    "StratifiedKFold for classification — ensures each fold has similar class balance.",
  ])}
`);

S("p7-tuning", "7.2 Hyperparameter Tuning", "Part 7 — Evaluation & Tuning", `
  <h1><span class="eyebrow">Part 7 · Evaluation</span>Hyperparameter Tuning</h1>

  ${py(`from sklearn.model_selection import GridSearchCV, RandomizedSearchCV

# Grid Search: try EVERY combination (exhaustive but slow)
param_grid = {
    'n_estimators': [100, 200, 300],
    'max_depth': [5, 10, 15, None],
    'min_samples_leaf': [1, 5, 10]
}
# 3 * 4 * 3 = 36 combinations * 5 folds = 180 fits

grid = GridSearchCV(
    RandomForestClassifier(random_state=42),
    param_grid, cv=5, scoring='f1', n_jobs=-1
)
grid.fit(X_train, y_train)
print(f'Best params: {grid.best_params_}')
print(f'Best F1: {grid.best_score_:.4f}')
print(f'Test F1: {grid.score(X_test, y_test):.4f}')

# Random Search: sample N random combos (faster, usually as good)
from scipy.stats import randint, uniform
param_dist = {
    'n_estimators': randint(50, 500),
    'max_depth': randint(3, 30),
    'min_samples_leaf': randint(1, 20)
}
rand = RandomizedSearchCV(
    RandomForestClassifier(random_state=42),
    param_dist, n_iter=50, cv=5, scoring='f1',
    n_jobs=-1, random_state=42
)
rand.fit(X_train, y_train)`)}

  ${notes([
    "GridSearchCV — tries every combination. Explodes factorially.",
    "RandomizedSearchCV — samples n_iter random combos. Usually finds ~90% of peak performance in far fewer fits.",
    "<code>n_jobs=-1</code> — parallelize over all cores.",
    "Best params are chosen by CV score — test set remains untouched until final evaluation.",
  ])}

  ${tip("Bayesian optimization", `<p>For expensive models, use Optuna or scikit-optimize. They learn which regions of hyperparameter space are promising and focus search there. Much faster than random for complex tuning.</p>`)}
`);

S("p7-curves", "7.3 Learning & Validation Curves", "Part 7 — Evaluation & Tuning", `
  <h1><span class="eyebrow">Part 7 · Evaluation · NEW</span>Learning & Validation Curves</h1>
  <h3>Intuition</h3>
  <p>Two plots that tell you what's wrong with your model.</p>
  <ul>
    <li><strong>Learning curve:</strong> performance vs training set size. Tells you if more data will help.</li>
    <li><strong>Validation curve:</strong> performance vs one hyperparameter. Tells you the sweet spot for complexity.</li>
  </ul>

  <h3>Learning curve</h3>
  ${py(`from sklearn.model_selection import learning_curve

train_sizes, train_scores, val_scores = learning_curve(
    RandomForestClassifier(random_state=42),
    X, y,
    train_sizes=np.linspace(0.1, 1.0, 10),
    cv=5,
    scoring='f1',
    n_jobs=-1
)

plt.plot(train_sizes, train_scores.mean(axis=1), 'o-', label='Train')
plt.plot(train_sizes, val_scores.mean(axis=1), 'o-', label='Validation')
plt.xlabel('Training samples')
plt.ylabel('F1 Score')
plt.legend()
plt.show()`)}

  <h3>Reading learning curves</h3>
  ${table(
    ["Pattern", "Diagnosis", "Action"],
    [
      ["Both curves low, small gap", "High bias (underfit)", "More features / complex model"],
      ["Train high, val much lower", "High variance (overfit)", "More data / regularize / simpler model"],
      ["Both high, small gap", "Good fit", "Ship it"],
      ["Val still rising at max size", "More data would help", "Collect more data"],
      ["Val flat long before max", "More data won't help", "Change model, not data"],
    ]
  )}

  <h3>Validation curve</h3>
  ${py(`from sklearn.model_selection import validation_curve

param_range = [1, 3, 5, 10, 15, 20, 30]
train_scores, val_scores = validation_curve(
    RandomForestClassifier(random_state=42),
    X, y,
    param_name='max_depth',
    param_range=param_range,
    cv=5,
    scoring='f1',
    n_jobs=-1
)

plt.plot(param_range, train_scores.mean(axis=1), 'o-', label='Train')
plt.plot(param_range, val_scores.mean(axis=1), 'o-', label='Validation')
plt.xlabel('max_depth')
plt.ylabel('F1 Score')
plt.legend()
plt.show()`)}

  <p>The validation curve peaks at the optimal hyperparameter value. Train curve keeps rising (overfitting); validation turns over — that's your sweet spot.</p>
`);

S("p7-interpret", "7.4 Model Interpretability (SHAP)", "Part 7 — Evaluation & Tuning", `
  <h1><span class="eyebrow">Part 7 · Evaluation · NEW</span>Model Interpretability (SHAP)</h1>
  <h3>Why</h3>
  <p>A 98%-accurate black box is useless in regulated industries (defense, healthcare, finance). You need to explain <em>why</em> the model predicted what it did. SHAP (SHapley Additive exPlanations) gives per-prediction attribution rooted in cooperative game theory.</p>

  <h3>Theory (brief)</h3>
  <p>Shapley values come from game theory: fairly distribute a "payout" (the prediction) among "players" (features) based on their marginal contributions across all possible feature orderings. Unique in satisfying fairness axioms (efficiency, symmetry, dummy, additivity).</p>

  ${py(`import shap
# pip install shap

# Tree models have fast exact SHAP
explainer = shap.TreeExplainer(xgb_model)
shap_values = explainer.shap_values(X_test)

# Global feature importance (mean |SHAP|)
shap.summary_plot(shap_values, X_test, plot_type='bar')

# Global: impact + direction per feature
shap.summary_plot(shap_values, X_test)
# Red = high feature value, blue = low
# Right of 0 = pushes prediction up, left = pushes down

# Single prediction explanation
shap.force_plot(
    explainer.expected_value,
    shap_values[0],
    X_test.iloc[0]
)

# Dependence plot — how one feature affects predictions
shap.dependence_plot('MedInc', shap_values, X_test)`)}

  ${notes([
    "<code>TreeExplainer</code> — fast exact SHAP for XGBoost/RF/LightGBM. For other models, use <code>KernelExplainer</code> (slow but model-agnostic) or <code>DeepExplainer</code> for NNs.",
    "<code>summary_plot</code> — global importance sorted by mean |SHAP|. Replaces <code>feature_importances_</code>.",
    "<code>force_plot</code> — explains a single prediction. Each feature either pushes prediction higher (red) or lower (blue).",
    "<code>dependence_plot</code> — shows how a feature's value affects its SHAP value. Reveals non-linear effects.",
  ])}

  <h3>Alternatives</h3>
  <ul>
    <li><strong>LIME</strong> — local linear approximations. Faster than SHAP for a single prediction but less theoretically grounded.</li>
    <li><strong>Partial Dependence Plots</strong> — average effect of a feature. Good for marketing, bad when features interact.</li>
    <li><strong>Permutation Importance</strong> — shuffle a feature, measure accuracy drop. Model-agnostic, straightforward.</li>
  </ul>

  ${tip("Use SHAP for defense/healthcare", `<p>For Lockheed applications where you need to justify predictions (e.g., "why did the model flag this component for maintenance?"), SHAP is the industry standard. Include SHAP plots in any model documentation.</p>`)}
`);

S("p7-calibration", "7.5 Probability Calibration", "Part 7 — Evaluation & Tuning", `
  <h1><span class="eyebrow">Part 7 · Evaluation · NEW</span>Probability Calibration</h1>
  <h3>Intuition</h3>
  <p>When your model says "90% probability," is it actually right 90% of the time? Often no. Tree ensembles, SVMs, and Naive Bayes typically output poorly calibrated probabilities. Calibration fixes this without changing rank ordering (so AUC stays the same).</p>

  <h3>Calibration curves</h3>
  ${py(`from sklearn.calibration import calibration_curve, CalibratedClassifierCV
import matplotlib.pyplot as plt

# Check calibration
prob_true, prob_pred = calibration_curve(y_test, y_proba, n_bins=10)
plt.plot(prob_pred, prob_true, 'o-', label='Model')
plt.plot([0, 1], [0, 1], 'k--', label='Perfect')
plt.xlabel('Predicted probability')
plt.ylabel('Actual frequency')
plt.legend()
plt.show()
# If your line is below diagonal → over-confident
# If above → under-confident

# Calibrate with Platt scaling (sigmoid)
calibrated = CalibratedClassifierCV(rf, method='sigmoid', cv=5)
calibrated.fit(X_train, y_train)

# Or isotonic (non-parametric, needs more data)
calibrated = CalibratedClassifierCV(rf, method='isotonic', cv=5)`)}

  ${notes([
    "<code>method='sigmoid'</code> — Platt scaling. Fits a logistic regression on model outputs. Good default.",
    "<code>method='isotonic'</code> — fits a non-decreasing piecewise function. More flexible, needs >1000 samples.",
    "<code>cv=5</code> — calibrates on held-out folds to prevent the calibrator from fitting noise.",
    "AUC is unchanged after calibration — only the absolute probability values shift.",
  ])}

  ${tip("When calibration matters", `<p>Critical when you set thresholds for decisions (e.g., "flag if probability &gt; 0.8"). Irrelevant if you only care about ranking (e.g., recommendation).</p>`)}
`);
// ============================================================
// PART 8 — DEEP LEARNING
// ============================================================

S("p8-intro", "8.1 DL Fundamentals", "Part 8 — Deep Learning", `
  <h1><span class="eyebrow">Part 8 · Deep Learning · NEW</span>DL Fundamentals</h1>
  <h3>What is deep learning?</h3>
  <p>Neural networks with many layers. Each layer learns progressively more abstract representations. Given enough data and compute, deep nets beat every classical ML algorithm on unstructured data (images, text, audio). On tabular data, XGBoost still usually wins.</p>

  <h3>The neuron</h3>
  <p>A single neuron computes a weighted sum of inputs, adds a bias, passes through a non-linearity (activation function), and outputs a number.</p>
  ${math("y = f(w_1 x_1 + w_2 x_2 + \\ldots + w_n x_n + b)")}
  <p>Stack many of these into layers. Stack many layers. That's a neural network.</p>

  <h3>Activation functions</h3>
  ${table(
    ["Function", "Formula", "When"],
    [
      ["Sigmoid", "1/(1+e^(-x))", "Binary classification output"],
      ["Softmax", "e^xi / Σ e^xj", "Multi-class classification output"],
      ["Tanh", "(eˣ-e⁻ˣ)/(eˣ+e⁻ˣ)", "RNN hidden (rare now)"],
      ["ReLU", "max(0, x)", "Default hidden layer — fast, avoids vanishing gradients"],
      ["Leaky ReLU", "max(0.01x, x)", "When ReLU 'dies' (outputs all zeros)"],
      ["GELU", "~xΦ(x)", "Transformers — smooth variant of ReLU"],
    ]
  )}

  <h3>Forward pass, loss, backward pass</h3>
  <ol>
    <li><strong>Forward:</strong> feed input through layers, get prediction.</li>
    <li><strong>Loss:</strong> measure how wrong the prediction is (MSE, cross-entropy).</li>
    <li><strong>Backward:</strong> compute gradient of loss w.r.t. every weight via chain rule (backprop).</li>
    <li><strong>Update:</strong> shift weights in the negative gradient direction.</li>
  </ol>

  <h3>Loss functions</h3>
  ${table(
    ["Task", "Loss", "Output activation"],
    [
      ["Regression", "MSE", "Linear (none)"],
      ["Binary classification", "Binary Cross-Entropy (BCE)", "Sigmoid"],
      ["Multi-class classification", "Categorical Cross-Entropy", "Softmax"],
      ["Object detection", "Focal loss + box regression", "Varies by head"],
    ]
  )}

  <h3>Optimizers</h3>
  ${table(
    ["Optimizer", "Use when"],
    [
      ["SGD", "Simple baseline; combine with momentum (0.9)"],
      ["Adam", "Default for most tasks — adaptive learning rate per parameter"],
      ["AdamW", "Modern transformers — proper weight decay"],
      ["RMSprop", "RNNs"],
    ]
  )}

  ${tip("Framework choice", `<p>Use <strong>PyTorch</strong>. It's the de facto research and production standard now. TensorFlow/Keras is still fine but losing ground. This guide uses PyTorch throughout Part 8.</p>`)}
`);

S("p8-mlp", "8.2 MLP & Backprop", "Part 8 — Deep Learning", `
  <h1><span class="eyebrow">Part 8 · Deep Learning · NEW</span>MLP & Backpropagation</h1>
  <h3>Multi-Layer Perceptron (MLP)</h3>
  <p>Simplest deep net: input → hidden layers (each a linear transform + activation) → output. Fully connected (every neuron connects to every neuron in next layer).</p>

  <h3>Implementation (PyTorch)</h3>
  ${py(`import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader, TensorDataset

# --- Define model ---
class MLP(nn.Module):
    def __init__(self, input_dim, hidden_dim, output_dim):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(input_dim, hidden_dim),
            nn.ReLU(),
            nn.Dropout(0.3),                    # regularization
            nn.Linear(hidden_dim, hidden_dim),
            nn.ReLU(),
            nn.Dropout(0.3),
            nn.Linear(hidden_dim, output_dim)
        )

    def forward(self, x):
        return self.net(x)

# --- Data ---
X_train_t = torch.FloatTensor(X_train_scaled)
y_train_t = torch.LongTensor(y_train)
train_ds = TensorDataset(X_train_t, y_train_t)
train_loader = DataLoader(train_ds, batch_size=32, shuffle=True)

# --- Train ---
device = 'cuda' if torch.cuda.is_available() else 'cpu'
model = MLP(input_dim=30, hidden_dim=64, output_dim=2).to(device)
criterion = nn.CrossEntropyLoss()
optimizer = optim.Adam(model.parameters(), lr=1e-3, weight_decay=1e-4)

for epoch in range(50):
    model.train()
    total_loss = 0
    for X_batch, y_batch in train_loader:
        X_batch, y_batch = X_batch.to(device), y_batch.to(device)

        optimizer.zero_grad()
        logits = model(X_batch)
        loss = criterion(logits, y_batch)
        loss.backward()
        optimizer.step()
        total_loss += loss.item()

    if epoch % 10 == 0:
        print(f'Epoch {epoch}: loss={total_loss/len(train_loader):.4f}')

# --- Evaluate ---
model.eval()
with torch.no_grad():
    X_test_t = torch.FloatTensor(X_test_scaled).to(device)
    preds = model(X_test_t).argmax(dim=1).cpu().numpy()
acc = (preds == y_test).mean()
print(f'Accuracy: {acc:.4f}')`)}

  ${notes([
    "<code>nn.Linear(in, out)</code> — fully connected layer. Weights shape (out, in), bias (out).",
    "<code>nn.ReLU()</code> — activation. Non-linearity is what makes deep nets more than just stacked linear models.",
    "<code>nn.Dropout(0.3)</code> — randomly zeros 30% of neurons during training. Prevents co-adaptation.",
    "<code>optimizer.zero_grad()</code> — gradients accumulate by default in PyTorch; clear before every backward().",
    "<code>loss.backward()</code> — computes gradients of loss w.r.t. every parameter via autograd.",
    "<code>optimizer.step()</code> — updates weights using computed gradients.",
    "<code>model.eval()</code> + <code>torch.no_grad()</code> — disables dropout/batchnorm training behavior and skips gradient tracking for inference speed.",
  ])}

  <h3>Backpropagation (the math)</h3>
  <p>Chain rule applied mechanically through the computation graph. For a 2-layer net:</p>
  ${math("\\hat{y} = W_2 \\cdot \\text{ReLU}(W_1 x + b_1) + b_2")}
  ${math("\\frac{\\partial L}{\\partial W_2} = \\frac{\\partial L}{\\partial \\hat{y}} \\cdot \\frac{\\partial \\hat{y}}{\\partial W_2}")}
  ${math("\\frac{\\partial L}{\\partial W_1} = \\frac{\\partial L}{\\partial \\hat{y}} \\cdot \\frac{\\partial \\hat{y}}{\\partial h_1} \\cdot \\frac{\\partial h_1}{\\partial W_1}")}
  <p>PyTorch's <code>autograd</code> computes all of this automatically. You never write backprop by hand in practice.</p>

  <h3>Regularization for NNs</h3>
  <ul>
    <li><strong>Dropout</strong> — randomly zero neurons during training (~0.2-0.5).</li>
    <li><strong>Weight decay</strong> — L2 regularization via optimizer (<code>weight_decay=1e-4</code>).</li>
    <li><strong>Batch normalization</strong> — normalize activations within each mini-batch. Speeds training, mild regularization.</li>
    <li><strong>Early stopping</strong> — save checkpoint when val loss is lowest; stop when it stops improving.</li>
    <li><strong>Data augmentation</strong> — for images (§10.5).</li>
  </ul>
`);

S("p8-cnn", "8.3 CNNs", "Part 8 — Deep Learning", `
  <h1><span class="eyebrow">Part 8 · Deep Learning · NEW</span>Convolutional Neural Networks</h1>
  <h3>Intuition</h3>
  <p>Images have structure — nearby pixels are related, features repeat across positions. A fully connected net ignores this. CNNs use small learnable filters that slide across the image, detecting features (edges, textures, then shapes) regardless of where they appear.</p>

  <h3>Key components</h3>
  <ul>
    <li><strong>Convolution layer:</strong> filters slide over input, producing feature maps. Same filter shared across all positions (translation invariance).</li>
    <li><strong>Pooling:</strong> downsample by taking max (or avg) in each window. Reduces resolution, adds slight spatial invariance.</li>
    <li><strong>Flatten + Linear:</strong> end of the conv stack, collapse feature maps into vector for classification.</li>
  </ul>

  <h3>Implementation</h3>
  ${py(`import torch.nn as nn
import torch.nn.functional as F

class SimpleCNN(nn.Module):
    def __init__(self, num_classes=10):
        super().__init__()
        # in_channels=3 for RGB, 1 for grayscale
        self.conv1 = nn.Conv2d(3, 32, kernel_size=3, padding=1)
        self.conv2 = nn.Conv2d(32, 64, kernel_size=3, padding=1)
        self.conv3 = nn.Conv2d(64, 128, kernel_size=3, padding=1)
        self.pool = nn.MaxPool2d(2, 2)
        self.bn1 = nn.BatchNorm2d(32)
        self.bn2 = nn.BatchNorm2d(64)
        self.bn3 = nn.BatchNorm2d(128)
        self.dropout = nn.Dropout(0.3)
        # After 3 pool layers: 32x32 → 4x4
        self.fc1 = nn.Linear(128 * 4 * 4, 256)
        self.fc2 = nn.Linear(256, num_classes)

    def forward(self, x):
        x = self.pool(F.relu(self.bn1(self.conv1(x))))  # 32 -> 16
        x = self.pool(F.relu(self.bn2(self.conv2(x))))  # 16 -> 8
        x = self.pool(F.relu(self.bn3(self.conv3(x))))  # 8 -> 4
        x = x.view(x.size(0), -1)                       # flatten
        x = self.dropout(F.relu(self.fc1(x)))
        return self.fc2(x)

# Training on CIFAR-10
from torchvision import datasets, transforms

transform = transforms.Compose([
    transforms.RandomHorizontalFlip(),
    transforms.RandomCrop(32, padding=4),
    transforms.ToTensor(),
    transforms.Normalize((0.5,)*3, (0.5,)*3)
])

train_set = datasets.CIFAR10('./data', train=True, download=True, transform=transform)
train_loader = DataLoader(train_set, batch_size=128, shuffle=True, num_workers=4)`)}

  ${notes([
    "<code>Conv2d(3, 32, 3)</code> — 32 filters of size 3×3, input has 3 channels (RGB).",
    "<code>padding=1</code> — adds 1 pixel border so output size equals input size (with 3×3 kernel).",
    "<code>MaxPool2d(2, 2)</code> — halves spatial dimensions.",
    "<code>BatchNorm2d</code> — normalizes across the batch for each feature map. Stabilizes training.",
    "Data augmentation (<code>RandomHorizontalFlip</code>, <code>RandomCrop</code>) is free regularization for image data.",
  ])}

  ${tip("For real projects, use transfer learning", `<p>Don't train a CNN from scratch unless you have millions of images. Use a pretrained ResNet/EfficientNet and fine-tune (see §10.5). Gets 95%+ accuracy with tiny datasets.</p>`)}
`);

S("p8-rnn", "8.4 RNNs & LSTMs", "Part 8 — Deep Learning", `
  <h1><span class="eyebrow">Part 8 · Deep Learning · NEW</span>RNNs & LSTMs</h1>
  <h3>Intuition</h3>
  <p>For sequences (text, time series, audio), order matters. RNNs process one timestep at a time, carrying a hidden state forward. LSTMs fix the vanishing gradient problem with gated memory.</p>

  <h3>LSTM mechanics</h3>
  <p>LSTM has three gates: forget (what to remove from memory), input (what to add), output (what to emit). The cell state carries long-term info; the hidden state is the short-term output.</p>

  ${py(`import torch.nn as nn

class LSTMClassifier(nn.Module):
    def __init__(self, input_dim, hidden_dim, num_layers, num_classes):
        super().__init__()
        self.lstm = nn.LSTM(
            input_size=input_dim,
            hidden_size=hidden_dim,
            num_layers=num_layers,
            batch_first=True,
            dropout=0.3,
            bidirectional=True
        )
        self.fc = nn.Linear(hidden_dim * 2, num_classes)  # *2 for bidirectional

    def forward(self, x):
        # x: (batch, seq_len, input_dim)
        out, (hidden, cell) = self.lstm(x)
        # Use last timestep output
        last = out[:, -1, :]
        return self.fc(last)

model = LSTMClassifier(input_dim=10, hidden_dim=64, num_layers=2, num_classes=3)`)}

  ${notes([
    "<code>batch_first=True</code> — input shape (batch, seq, features) instead of (seq, batch, features). Less confusing.",
    "<code>bidirectional=True</code> — processes sequence both forward and backward. Helpful for classification; don't use for autoregressive generation.",
    "<code>out[:, -1, :]</code> — take the final timestep for sequence classification. For sequence labeling (e.g., NER), use the full <code>out</code>.",
    "Gradients can still vanish in LSTMs on very long sequences (>500 steps). Transformers largely replaced LSTMs for NLP.",
  ])}

  ${warn("LSTMs are legacy for NLP", `<p>Transformers beat LSTMs on virtually every NLP task. But for time series forecasting and sensor data (your predictive maintenance use case), LSTMs and GRUs remain competitive and simpler.</p>`)}

  <p>See §11.4 for an LSTM applied to time series forecasting.</p>
`);

S("p8-transformer", "8.5 Transformers", "Part 8 — Deep Learning", `
  <h1><span class="eyebrow">Part 8 · Deep Learning · NEW</span>Transformers</h1>
  <h3>Intuition</h3>
  <p>The architecture that replaced RNNs and powers GPT, BERT, Claude, and basically everything in modern NLP (and increasingly vision). Key idea: <strong>attention</strong> — let every token look at every other token directly, weighted by learned relevance.</p>

  <h3>Self-attention</h3>
  ${math("\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right) V")}
  <p>Q (queries), K (keys), V (values) are linear projections of the input. The softmax produces weights that say "how much should each position attend to each other position?" Multiply by V to get a weighted sum.</p>

  <h3>Why so much better than RNNs?</h3>
  <ul>
    <li><strong>Parallelism:</strong> all tokens processed simultaneously. RNNs are inherently sequential.</li>
    <li><strong>Long-range dependencies:</strong> every token directly connects to every other token (O(1) path length).</li>
    <li><strong>Scalability:</strong> scales gracefully to billions of parameters and trillions of tokens.</li>
  </ul>

  <h3>Architecture components</h3>
  <ul>
    <li><strong>Multi-head attention:</strong> run self-attention h times in parallel with different projections; concatenate. Different heads learn different relations.</li>
    <li><strong>Positional encoding:</strong> attention is order-agnostic by itself; add position info to inputs (sinusoidal or learned).</li>
    <li><strong>Feed-forward:</strong> two linear layers with activation, applied per token.</li>
    <li><strong>Residual + LayerNorm:</strong> around each sub-block for training stability.</li>
  </ul>

  <h3>Encoder vs Decoder</h3>
  ${table(
    ["Type", "Attention", "Example", "Use for"],
    [
      ["Encoder-only", "Bidirectional", "BERT, RoBERTa", "Understanding: classification, NER, embeddings"],
      ["Decoder-only", "Causal (only past)", "GPT, Claude, Llama", "Generation: text completion, chat"],
      ["Encoder-Decoder", "Both", "T5, BART", "Translation, summarization"],
    ]
  )}

  <h3>Minimal transformer block in PyTorch</h3>
  ${py(`import torch.nn as nn

class TransformerBlock(nn.Module):
    def __init__(self, d_model=512, n_heads=8, d_ff=2048, dropout=0.1):
        super().__init__()
        self.attn = nn.MultiheadAttention(d_model, n_heads, dropout=dropout, batch_first=True)
        self.ln1 = nn.LayerNorm(d_model)
        self.ln2 = nn.LayerNorm(d_model)
        self.ff = nn.Sequential(
            nn.Linear(d_model, d_ff),
            nn.GELU(),
            nn.Dropout(dropout),
            nn.Linear(d_ff, d_model)
        )
        self.dropout = nn.Dropout(dropout)

    def forward(self, x, mask=None):
        # Pre-norm variant (more stable)
        a = self.ln1(x)
        attn_out, _ = self.attn(a, a, a, attn_mask=mask, need_weights=False)
        x = x + self.dropout(attn_out)       # residual
        f = self.ln2(x)
        x = x + self.dropout(self.ff(f))     # residual
        return x`)}

  ${notes([
    "<code>nn.MultiheadAttention</code> — does the Q/K/V projections, attention, and output projection internally.",
    "<code>LayerNorm</code> — normalizes across the feature dimension, not the batch. Doesn't need a batch dim, works for any batch size.",
    "Residual connections (<code>x + ...</code>) are critical. Without them, deep transformers don't train.",
    "Pre-norm (LayerNorm before attention) is now standard; original paper used post-norm.",
  ])}

  ${tip("You rarely build transformers from scratch", `<p>Use Hugging Face's <code>transformers</code> library. Covered in §9.4 with a fine-tuning example.</p>`)}
`);
// ============================================================
// PART 9 — NLP
// ============================================================

S("p9-basics", "9.1 Text Preprocessing", "Part 9 — NLP", `
  <h1><span class="eyebrow">Part 9 · NLP · NEW</span>Text Preprocessing</h1>
  <h3>Intuition</h3>
  <p>Raw text needs cleaning before any model can use it. Classical pipelines do heavy preprocessing (lowercase, remove punctuation, stem, remove stopwords). Modern transformer-based pipelines do almost none — they handle raw text.</p>

  <h3>Classical pipeline</h3>
  ${py(`import re
import nltk
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer, WordNetLemmatizer
from nltk.tokenize import word_tokenize

nltk.download('punkt')
nltk.download('stopwords')
nltk.download('wordnet')

def clean_text(text):
    # Lowercase
    text = text.lower()
    # Remove URLs
    text = re.sub(r'http\\S+|www\\S+', '', text)
    # Remove non-alphabetic
    text = re.sub(r'[^a-z\\s]', '', text)
    # Tokenize
    tokens = word_tokenize(text)
    # Remove stopwords
    stop_words = set(stopwords.words('english'))
    tokens = [t for t in tokens if t not in stop_words and len(t) > 2]
    # Lemmatize (better than stemming for interpretability)
    lemmatizer = WordNetLemmatizer()
    tokens = [lemmatizer.lemmatize(t) for t in tokens]
    return ' '.join(tokens)

text = "The quick brown foxes are jumping over the lazy dogs!"
clean_text(text)
# 'quick brown fox jumping lazy dog'`)}

  ${notes([
    "<strong>Stemming</strong> (<code>PorterStemmer</code>) — chops suffixes crudely. 'running' → 'run', 'better' → 'better' (misses).",
    "<strong>Lemmatization</strong> (<code>WordNetLemmatizer</code>) — dictionary-based reduction to base form. Slower, more accurate.",
    "Stopwords removal helps classical models but hurts transformers (they use context).",
    "For transformer models (BERT, GPT), skip all of this — the tokenizer handles it.",
  ])}

  <h3>Tokenization approaches</h3>
  ${table(
    ["Approach", "Example", "When"],
    [
      ["Word-level", "['the','cat','sat']", "Classical models; struggles with rare words"],
      ["Character-level", "['t','h','e',' ','c',...]", "Small vocabularies, rare languages"],
      ["Subword (BPE / WordPiece)", "['play', '##ing', 'is', 'fun']", "Modern standard — balances vocab size and coverage"],
    ]
  )}
`);

S("p9-tfidf", "9.2 TF-IDF & Bag-of-Words", "Part 9 — NLP", `
  <h1><span class="eyebrow">Part 9 · NLP · NEW</span>TF-IDF & Bag-of-Words</h1>
  <h3>Bag-of-Words</h3>
  <p>Ignore word order. Count occurrences of each word. Each document becomes a sparse vector over the vocabulary.</p>

  <h3>TF-IDF</h3>
  <p>Bag-of-words over-weights common words. TF-IDF penalizes words that appear in many documents (they're less informative).</p>
  ${math("\\text{tfidf}(t, d) = \\text{tf}(t, d) \\cdot \\log\\frac{N}{\\text{df}(t)}")}
  <p>where tf is term frequency in document, df is document frequency, N is total docs.</p>

  ${py(`from sklearn.feature_extraction.text import TfidfVectorizer, CountVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline

# Simple BoW
bow = CountVectorizer(max_features=5000, ngram_range=(1, 2))

# TF-IDF (usually better)
tfidf = TfidfVectorizer(
    max_features=10000,
    ngram_range=(1, 2),       # unigrams + bigrams
    min_df=2,                  # ignore words in <2 docs
    max_df=0.95,               # ignore words in >95% of docs
    sublinear_tf=True          # log-scale tf (helps)
)

# Classifier pipeline for text
pipe = Pipeline([
    ('tfidf', TfidfVectorizer(max_features=10000, ngram_range=(1, 2))),
    ('clf', LogisticRegression(C=1.0, max_iter=1000))
])
pipe.fit(X_train_text, y_train)
acc = pipe.score(X_test_text, y_test)
print(f'Accuracy: {acc:.4f}')`)}

  ${notes([
    "<code>ngram_range=(1,2)</code> — include single words AND two-word phrases. 'not good' captures negation that unigrams miss.",
    "<code>min_df=2</code>, <code>max_df=0.95</code> — drop words that are too rare or too common.",
    "<code>sublinear_tf=True</code> — uses log(1+tf) instead of raw tf. Dampens frequent words.",
    "TF-IDF + Logistic Regression is a strong baseline for any text classification task. Beats BERT for small datasets (&lt;1k examples).",
  ])}

  ${tip("Don't skip the baseline", `<p>Before reaching for transformers, always run TF-IDF + Logistic Regression or SVM. It's 1000× faster to train, interpretable, and often within 2-3% of fine-tuned BERT.</p>`)}
`);

S("p9-embeddings", "9.3 Word Embeddings", "Part 9 — NLP", `
  <h1><span class="eyebrow">Part 9 · NLP · NEW</span>Word Embeddings</h1>
  <h3>Intuition</h3>
  <p>BoW/TF-IDF vectors are sparse and huge (vocab-sized). Embeddings are dense, low-dimensional vectors (typically 100-768 dims) where semantically similar words land close together. "King - Man + Woman ≈ Queen" works because of how word2vec learns.</p>

  <h3>Static embeddings: Word2Vec, GloVe, FastText</h3>
  <p>Each word maps to one fixed vector regardless of context. "Bank" (river) and "bank" (money) get the same vector.</p>

  ${py(`from gensim.models import Word2Vec, KeyedVectors
from gensim.downloader import load

# Train your own
sentences = [['the', 'cat', 'sat'], ['dog', 'ran', 'fast'], ...]
model = Word2Vec(sentences, vector_size=100, window=5, min_count=1, sg=1)
# sg=1: skip-gram (better for rare words). sg=0: CBOW (faster).

# Use pretrained GloVe
glove = load('glove-wiki-gigaword-100')
glove.most_similar('king', topn=5)
# [('queen', 0.75), ('prince', 0.73), ...]

glove.most_similar(positive=['king', 'woman'], negative=['man'])
# [('queen', 0.71), ...]

# Get vector for a word
vec = glove['cat']   # shape (100,)`)}

  <h3>Contextual embeddings</h3>
  <p>BERT, GPT, etc. produce a <em>different</em> embedding for each occurrence of a word depending on context. Solved the "bank" polysemy problem and much more. These come from the transformer layers themselves — see §9.4.</p>

  <h3>Sentence embeddings</h3>
  ${py(`# sentence-transformers wraps BERT to produce whole-sentence vectors
from sentence_transformers import SentenceTransformer

model = SentenceTransformer('all-MiniLM-L6-v2')
sentences = ["I love pizza", "Pizza is great", "The sky is blue"]
embeddings = model.encode(sentences)    # shape (3, 384)

# Cosine similarity
from sklearn.metrics.pairwise import cosine_similarity
sim = cosine_similarity(embeddings)
# sim[0,1] high (pizza-related), sim[0,2] low`)}

  ${notes([
    "<code>all-MiniLM-L6-v2</code> — 384-dim, very fast, great quality-speed tradeoff. Go-to for most retrieval tasks.",
    "<code>all-mpnet-base-v2</code> — 768-dim, highest quality. Slower.",
    "Sentence embeddings are the backbone of RAG systems (§9.5).",
  ])}
`);

S("p9-transformers-nlp", "9.4 BERT & GPT (Hugging Face)", "Part 9 — NLP", `
  <h1><span class="eyebrow">Part 9 · NLP · NEW</span>BERT & GPT (Hugging Face)</h1>
  <h3>The ecosystem</h3>
  <p>Hugging Face's <code>transformers</code> library is where everyone gets pretrained models. 500,000+ models available. The same API works for BERT, GPT, Llama, Claude Haiku (via API), almost everything.</p>

  <h3>BERT classification (fine-tuning)</h3>
  ${py(`from transformers import AutoTokenizer, AutoModelForSequenceClassification, Trainer, TrainingArguments
from datasets import Dataset

tokenizer = AutoTokenizer.from_pretrained('bert-base-uncased')
model = AutoModelForSequenceClassification.from_pretrained(
    'bert-base-uncased', num_labels=2
)

# Tokenize
def tokenize(batch):
    return tokenizer(batch['text'], padding='max_length',
                     truncation=True, max_length=128)

ds_train = Dataset.from_dict({'text': X_train, 'label': y_train}).map(tokenize, batched=True)
ds_test = Dataset.from_dict({'text': X_test, 'label': y_test}).map(tokenize, batched=True)

# Fine-tune
args = TrainingArguments(
    output_dir='./out',
    num_train_epochs=3,
    per_device_train_batch_size=16,
    learning_rate=2e-5,
    evaluation_strategy='epoch',
    save_strategy='epoch',
    load_best_model_at_end=True,
)

trainer = Trainer(
    model=model,
    args=args,
    train_dataset=ds_train,
    eval_dataset=ds_test,
    tokenizer=tokenizer
)
trainer.train()
trainer.evaluate()`)}

  <h3>Zero-shot with pipelines</h3>
  ${py(`from transformers import pipeline

# Sentiment
sent = pipeline('sentiment-analysis')
sent("I love this movie!")
# [{'label': 'POSITIVE', 'score': 0.9998}]

# NER
ner = pipeline('ner', aggregation_strategy='simple')
ner("Elon Musk founded SpaceX in 2002.")
# [{'entity': 'PERSON', 'word': 'Elon Musk', ...}, {'entity': 'ORG', 'word': 'SpaceX', ...}]

# Zero-shot classification (no fine-tuning needed)
zs = pipeline('zero-shot-classification')
zs("I need help with my car engine",
   candidate_labels=['automotive', 'cooking', 'politics'])
# [{'label': 'automotive', 'score': 0.87}, ...]

# Summarization
summ = pipeline('summarization', model='facebook/bart-large-cnn')
summ(long_text, max_length=100)

# Generation (GPT-style)
gen = pipeline('text-generation', model='gpt2')
gen("Machine learning is", max_length=50)`)}

  ${notes([
    "<strong>Pipelines</strong> — one-liners for common tasks. Downloads the model automatically.",
    "<strong>Fine-tuning</strong> — adapts a pretrained model to your specific task. Needs labeled data.",
    "<strong>Zero-shot</strong> — no training needed; describe labels in natural language. Lower accuracy but no data required.",
    "<strong>BERT fine-tuning</strong> — 2-5 epochs with learning rate 2e-5 to 5e-5. Low LR is critical; higher destroys pretrained weights.",
  ])}

  ${tip("Distilled models for speed", `<p>For production, consider <code>distilbert-base-uncased</code> (40% smaller, 60% faster, 97% of BERT's performance). Even smaller: <code>microsoft/MiniLM-L12-H384-uncased</code>.</p>`)}
`);

S("p9-rag", "9.5 RAG Systems", "Part 9 — NLP", `
  <h1><span class="eyebrow">Part 9 · NLP · NEW</span>Retrieval-Augmented Generation (RAG)</h1>
  <h3>Intuition</h3>
  <p>LLMs don't know your private docs. They also hallucinate. RAG fixes both: at query time, search your knowledge base for relevant chunks, stuff them into the prompt, let the LLM answer based on retrieved facts.</p>

  <h3>Architecture</h3>
  <ol>
    <li><strong>Ingest:</strong> chunk documents → embed each chunk → store vectors in a vector DB.</li>
    <li><strong>Query:</strong> embed the user's question → retrieve top-K similar chunks → prepend to prompt → call LLM.</li>
    <li><strong>Generate:</strong> LLM answers, grounded in retrieved context.</li>
  </ol>

  <h3>Minimal RAG (LangChain + ChromaDB)</h3>
  ${py(`# pip install langchain langchain-community chromadb sentence-transformers anthropic

from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.document_loaders import PyPDFLoader
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma
from langchain_anthropic import ChatAnthropic
from langchain.chains import RetrievalQA

# --- 1. Load & chunk ---
loader = PyPDFLoader('handbook.pdf')
docs = loader.load()

splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,
    chunk_overlap=50,
    separators=['\\n\\n', '\\n', '. ', ' ']
)
chunks = splitter.split_documents(docs)

# --- 2. Embed & store ---
embeddings = HuggingFaceEmbeddings(model_name='all-MiniLM-L6-v2')
vectordb = Chroma.from_documents(chunks, embeddings, persist_directory='./db')

# --- 3. Query ---
retriever = vectordb.as_retriever(search_kwargs={'k': 4})
llm = ChatAnthropic(model='claude-sonnet-4-5', temperature=0)

qa = RetrievalQA.from_chain_type(
    llm=llm,
    retriever=retriever,
    chain_type='stuff',
    return_source_documents=True
)

result = qa.invoke({'query': 'What is the vacation policy?'})
print(result['result'])
for doc in result['source_documents']:
    print(doc.metadata['page'], doc.page_content[:100])`)}

  <h3>Chunking strategies</h3>
  ${table(
    ["Strategy", "When"],
    [
      ["Fixed-size (500-1000 chars)", "Default; simple and works"],
      ["Recursive (with overlap)", "Better: respects paragraph/sentence boundaries"],
      ["Semantic (LLM-based splits)", "Best quality, slowest to ingest"],
      ["Parent-child retrieval", "Retrieve small chunks but feed full parent docs"],
    ]
  )}

  <h3>Where RAG goes wrong</h3>
  ${table(
    ["Failure mode", "Fix"],
    [
      ["Retriever misses relevant chunks", "Hybrid search (BM25 + vector); rerank with cross-encoder"],
      ["Chunks too small (no context)", "Larger chunks or parent-child retrieval"],
      ["Chunks too big (dilutes relevance)", "Smaller chunks + top-k up to 5-10"],
      ["LLM ignores context", "Better prompts; explicit 'use only provided context'"],
      ["Hallucinates despite RAG", "Add 'I don't know' answers for low-similarity retrievals"],
    ]
  )}

  ${tip("Advanced: hybrid + rerank", `<p>For production RAG: (1) retrieve top-20 via vector search + BM25 keyword search (<code>ensemble_retriever</code>); (2) rerank to top-4 with a cross-encoder like <code>ms-marco-MiniLM-L-6-v2</code>. Cuts hallucination dramatically.</p>`)}
`);
// ============================================================
// PART 10 — COMPUTER VISION
// ============================================================

S("p10-basics", "10.1 CV Fundamentals", "Part 10 — Computer Vision", `
  <h1><span class="eyebrow">Part 10 · Computer Vision · NEW</span>CV Fundamentals</h1>
  <h3>Core tasks</h3>
  ${table(
    ["Task", "Output", "Example"],
    [
      ["Classification", "One label per image", "Dog / cat / bird"],
      ["Object detection", "Boxes + labels", "Locate all cars in street scene"],
      ["Semantic segmentation", "Per-pixel class", "Road vs sidewalk vs building"],
      ["Instance segmentation", "Per-pixel class + instance ID", "Each individual person masked"],
      ["Keypoint / pose", "Coordinates of joints", "Body skeleton estimation"],
      ["Image-to-image", "New image", "Super-resolution, style transfer"],
    ]
  )}

  <h3>Working with images in PyTorch</h3>
  ${py(`from PIL import Image
import torch
from torchvision import transforms

# Load
img = Image.open('photo.jpg').convert('RGB')

# Standard ImageNet preprocessing (required for pretrained models)
preprocess = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])

input_tensor = preprocess(img).unsqueeze(0)   # add batch dim: (1, 3, 224, 224)`)}

  ${notes([
    "<code>ImageNet mean/std</code> — always use these for pretrained models. They were trained with these stats.",
    "<code>Resize(256)</code> + <code>CenterCrop(224)</code> — standard for pretrained models.",
    "<code>unsqueeze(0)</code> — adds batch dimension. Models expect (B, C, H, W) even for a single image.",
    "PIL Image → tensor → (C, H, W). OpenCV uses (H, W, C) — be careful with channel order.",
  ])}
`);

S("p10-cnns", "10.2 CNN Architectures", "Part 10 — Computer Vision", `
  <h1><span class="eyebrow">Part 10 · Computer Vision · NEW</span>CNN Architectures</h1>
  <p>Don't build from scratch. Use pretrained. Here's the rough evolution and when to use each.</p>

  ${table(
    ["Model", "Year", "Idea", "Use when"],
    [
      ["LeNet", "1998", "First CNN", "Historical only"],
      ["AlexNet", "2012", "ImageNet breakthrough", "Historical only"],
      ["VGG", "2014", "Very deep, simple 3×3 conv stacks", "Legacy baselines"],
      ["ResNet-50", "2015", "Skip connections enable very deep nets", "Solid default backbone"],
      ["EfficientNet-B0", "2019", "Scaled width/depth/resolution", "Best accuracy/compute tradeoff"],
      ["ConvNeXt", "2022", "CNN fighting back against transformers", "Modern CNN default"],
      ["Vision Transformer (ViT)", "2020", "Patch-based transformer for images", "Large datasets (>1M)"],
      ["Swin Transformer", "2021", "Hierarchical ViT with shifted windows", "Detection/segmentation backbones"],
    ]
  )}

  <h3>Using pretrained models</h3>
  ${py(`import torchvision.models as models

# Load pretrained ResNet
resnet = models.resnet50(weights=models.ResNet50_Weights.IMAGENET1K_V2)
resnet.eval()

# Or newer, faster
effnet = models.efficientnet_b0(weights=models.EfficientNet_B0_Weights.IMAGENET1K_V1)
convnext = models.convnext_tiny(weights=models.ConvNeXt_Tiny_Weights.IMAGENET1K_V1)

# Classify
with torch.no_grad():
    logits = resnet(input_tensor)
    probs = torch.softmax(logits, dim=1)
    top5 = probs.topk(5)
    # top5.indices = class IDs (0-999 for ImageNet classes)`)}

  ${tip("Use timm for best selection", `<p><code>timm</code> (PyTorch Image Models) has 700+ pretrained models with one-line loading. <code>pip install timm</code>, then <code>timm.create_model('efficientnet_b0', pretrained=True)</code>.</p>`)}
`);

S("p10-detection", "10.3 Object Detection (YOLO / DETR)", "Part 10 — Computer Vision", `
  <h1><span class="eyebrow">Part 10 · Computer Vision · NEW</span>Object Detection (YOLO / DETR)</h1>
  <h3>The task</h3>
  <p>Draw bounding boxes around every object and classify each. Output: list of (class, confidence, x1, y1, x2, y2) for each detected object.</p>

  <h3>Two families</h3>
  ${table(
    ["Family", "Examples", "Speed", "Accuracy"],
    [
      ["Two-stage", "Faster R-CNN, Mask R-CNN", "Slow", "High"],
      ["One-stage", "YOLO (v8, v9, v11), SSD, RetinaNet", "Fast", "High with modern YOLOs"],
      ["Transformer-based", "DETR, Deformable DETR, DINO", "Moderate", "State of the art"],
    ]
  )}

  <h3>YOLO (you only look once)</h3>
  ${py(`# pip install ultralytics
from ultralytics import YOLO

# Inference with pretrained (COCO 80 classes)
model = YOLO('yolov8n.pt')  # n=nano, s=small, m=medium, l=large, x=extra
results = model('street.jpg')

for r in results:
    boxes = r.boxes.xyxy      # bounding box coordinates
    classes = r.boxes.cls     # class IDs
    confs = r.boxes.conf      # confidence scores
    r.show()                  # display annotated image

# Fine-tune on custom data (YOLO format)
# data.yaml describes paths to train/val images and their labels
model.train(
    data='custom_data.yaml',
    epochs=50,
    imgsz=640,
    batch=16,
    device=0  # GPU
)

# Export for deployment
model.export(format='onnx')     # or 'torchscript', 'tensorrt'`)}

  <h3>DETR (Detection Transformer)</h3>
  <p>Reframed detection as a set prediction problem. No hand-designed anchor boxes, no NMS. Uses transformer encoder-decoder with learned object queries.</p>

  ${py(`# Pretrained DETR from Hugging Face
from transformers import DetrImageProcessor, DetrForObjectDetection
import torch

processor = DetrImageProcessor.from_pretrained('facebook/detr-resnet-50')
model = DetrForObjectDetection.from_pretrained('facebook/detr-resnet-50')

inputs = processor(images=img, return_tensors='pt')
with torch.no_grad():
    outputs = model(**inputs)

# Post-process to get boxes
target_sizes = torch.tensor([img.size[::-1]])
results = processor.post_process_object_detection(
    outputs, target_sizes=target_sizes, threshold=0.9
)[0]

for score, label, box in zip(results['scores'], results['labels'], results['boxes']):
    print(f'{model.config.id2label[label.item()]}: {score:.3f} @ {box.tolist()}')`)}

  <h3>Fine-tuning DETR on custom data (SAR imagery example)</h3>
  ${py(`# For your DOTA-trained SAR detection project
from transformers import DetrForObjectDetection, TrainingArguments, Trainer
from transformers import DetrImageProcessor

processor = DetrImageProcessor.from_pretrained('facebook/detr-resnet-50')

# Modify classifier head for your number of classes
model = DetrForObjectDetection.from_pretrained(
    'facebook/detr-resnet-50',
    num_labels=num_dota_classes,        # e.g., 15 for DOTA
    ignore_mismatched_sizes=True        # needed when changing num_labels
)

# Custom dataset returns {'pixel_values': img, 'labels': {'class_labels': ..., 'boxes': ...}}
# See HF docs for exact dataset format

training_args = TrainingArguments(
    output_dir='./detr-sar',
    num_train_epochs=50,
    per_device_train_batch_size=4,
    learning_rate=5e-5,
    weight_decay=1e-4,
    warmup_steps=500,
    save_strategy='epoch',
    evaluation_strategy='epoch',
)

trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=train_ds,
    eval_dataset=val_ds,
    tokenizer=processor
)
trainer.train()`)}

  ${notes([
    "<strong>YOLO</strong> — fastest real-time inference. Ultralytics API is the easiest. Use for speed-critical applications.",
    "<strong>DETR</strong> — cleaner architecture, no anchors/NMS. Slower to converge but beautifully simple. Your portfolio angle.",
    "<strong>DOTA dataset</strong> — aerial imagery with oriented bounding boxes. Use rotated-DETR variants for best results.",
    "<strong>Metric:</strong> mAP (mean Average Precision) at IoU thresholds. mAP@0.5 or mAP@[0.5:0.95] (COCO-style).",
  ])}

  ${tip("For your SAR project", `<p>Rotated detection matters for aerial imagery (buildings/vehicles aren't axis-aligned). Look at Oriented-DETR, RoI Transformer, or mmrotate library. Standard DETR underperforms on DOTA's rotated boxes.</p>`)}
`);

S("p10-segmentation", "10.4 Semantic & Instance Segmentation", "Part 10 — Computer Vision", `
  <h1><span class="eyebrow">Part 10 · Computer Vision · NEW</span>Semantic & Instance Segmentation</h1>
  <h3>Difference</h3>
  <ul>
    <li><strong>Semantic</strong> — every pixel gets a class label. Two adjacent cars are both just 'car'.</li>
    <li><strong>Instance</strong> — each separate object gets its own mask. Car 1, car 2, car 3.</li>
    <li><strong>Panoptic</strong> — combines both. Each pixel has class + instance ID.</li>
  </ul>

  <h3>Classic architectures</h3>
  ${table(
    ["Model", "Task", "Idea"],
    [
      ["U-Net", "Semantic", "Encoder-decoder with skip connections. Medical imaging default."],
      ["DeepLabV3+", "Semantic", "Atrous convolutions for multi-scale context."],
      ["Mask R-CNN", "Instance", "Faster R-CNN + per-RoI mask head."],
      ["Mask2Former", "All three", "Transformer-based; unified architecture."],
      ["SAM (Segment Anything)", "Segmentation", "Foundation model; prompt with points/boxes."],
    ]
  )}

  <h3>Using SAM (Segment Anything) for quick labeling</h3>
  ${py(`# Meta's SAM — zero-shot segmentation
from segment_anything import sam_model_registry, SamPredictor
import cv2, numpy as np

sam = sam_model_registry['vit_h'](checkpoint='sam_vit_h.pth')
sam.to('cuda')
predictor = SamPredictor(sam)

img = cv2.imread('photo.jpg')
img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
predictor.set_image(img_rgb)

# Point prompt
input_point = np.array([[500, 375]])
input_label = np.array([1])   # 1=foreground, 0=background
masks, scores, _ = predictor.predict(
    point_coords=input_point,
    point_labels=input_label,
    multimask_output=True
)
# masks: (3, H, W) — three candidate masks with quality scores`)}

  ${tip("For medical/aerial imagery", `<p>U-Net with a pretrained encoder (ResNet, EfficientNet) from <code>segmentation_models_pytorch</code> is the production workhorse. <code>smp.Unet(encoder_name='resnet34', encoder_weights='imagenet', classes=5)</code>.</p>`)}
`);

S("p10-transfer", "10.5 Transfer Learning", "Part 10 — Computer Vision", `
  <h1><span class="eyebrow">Part 10 · Computer Vision · NEW</span>Transfer Learning</h1>
  <h3>The most important CV technique</h3>
  <p>You almost never train CNNs from scratch. A model pretrained on ImageNet (1.2M labeled images) has learned general visual features — edges, textures, shapes, object parts. Fine-tune the top layer(s) on your small dataset. Reach 95%+ accuracy with 100 labeled images per class.</p>

  <h3>Two strategies</h3>
  ${table(
    ["Strategy", "What you do", "When"],
    [
      ["Feature extraction", "Freeze backbone, train only new classifier head", "Tiny dataset (&lt;1k), target classes similar to ImageNet"],
      ["Fine-tuning", "Unfreeze top layers (or all) with low LR", "Medium-large dataset, domain shift from ImageNet"],
    ]
  )}

  <h3>Code: fine-tune ResNet on your dataset</h3>
  ${py(`import torch.nn as nn
import torchvision.models as models
from torchvision import transforms, datasets

# --- Data with augmentation ---
train_tf = transforms.Compose([
    transforms.Resize(256),
    transforms.RandomCrop(224),
    transforms.RandomHorizontalFlip(),
    transforms.ColorJitter(brightness=0.2, contrast=0.2),
    transforms.ToTensor(),
    transforms.Normalize([0.485,0.456,0.406], [0.229,0.224,0.225])
])
val_tf = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize([0.485,0.456,0.406], [0.229,0.224,0.225])
])

train_ds = datasets.ImageFolder('data/train', transform=train_tf)
val_ds = datasets.ImageFolder('data/val', transform=val_tf)

# --- Load pretrained, replace head ---
model = models.resnet50(weights=models.ResNet50_Weights.IMAGENET1K_V2)

# Feature extraction mode: freeze everything
for param in model.parameters():
    param.requires_grad = False

# Replace classifier with new head (our num_classes)
num_classes = len(train_ds.classes)
model.fc = nn.Linear(model.fc.in_features, num_classes)
# Only model.fc parameters have requires_grad=True now

optimizer = torch.optim.Adam(model.fc.parameters(), lr=1e-3)

# --- After a few epochs, unfreeze layer4 for fine-tuning ---
for name, param in model.named_parameters():
    if 'layer4' in name or 'fc' in name:
        param.requires_grad = True

# Lower LR for fine-tuning the unfrozen parts
optimizer = torch.optim.Adam(
    [p for p in model.parameters() if p.requires_grad],
    lr=1e-4   # 10x lower than head-only training
)`)}

  <h3>Data augmentation (free accuracy)</h3>
  ${py(`# Standard transforms
transforms.RandomHorizontalFlip(),
transforms.RandomRotation(10),
transforms.RandomCrop(224, padding=16),
transforms.ColorJitter(brightness=0.2, contrast=0.2),
transforms.RandomAffine(degrees=10, translate=(0.1, 0.1)),

# Strong augmentation (Albumentations library)
# pip install albumentations
import albumentations as A
from albumentations.pytorch import ToTensorV2

strong_aug = A.Compose([
    A.Resize(256, 256),
    A.RandomResizedCrop(224, 224),
    A.HorizontalFlip(p=0.5),
    A.ShiftScaleRotate(p=0.5),
    A.RandomBrightnessContrast(p=0.5),
    A.CoarseDropout(max_holes=8, max_height=32, max_width=32, p=0.5),  # Cutout
    A.Normalize(),
    ToTensorV2()
])`)}

  ${notes([
    "<code>requires_grad = False</code> — freezes a parameter. Gradient won't be computed; no optimizer update.",
    "<code>model.fc</code> — ResNet's final classifier. Replace with <code>nn.Linear</code> to match your class count.",
    "Different LR for backbone vs head — use smaller LR (1e-4 or 1e-5) for unfrozen pretrained layers.",
    "Augmentation is THE most impactful regularization for vision tasks. More data > better model.",
  ])}

  ${tip("Schedule: head first, then fine-tune", `<p>Phase 1: freeze backbone, train head for ~5 epochs (LR 1e-3). Phase 2: unfreeze some layers, train all with LR 1e-4 for 10-20 epochs. Prevents destroying pretrained features in the first epoch when head weights are random.</p>`)}
`);
// ============================================================
// PART 11 — TIME SERIES
// ============================================================

S("p11-intro", "11.1 Time Series Basics", "Part 11 — Time Series", `
  <h1><span class="eyebrow">Part 11 · Time Series · NEW</span>Time Series Basics</h1>
  <h3>What makes time series different</h3>
  <p>Observations are ordered in time. Each point depends on the past. You cannot shuffle rows. You cannot use future info to predict the past. Train-test split is chronological, never random.</p>

  <h3>Components</h3>
  <ul>
    <li><strong>Trend</strong> — long-term increase/decrease.</li>
    <li><strong>Seasonality</strong> — repeating patterns at fixed intervals (daily, weekly, yearly).</li>
    <li><strong>Cyclical</strong> — repeating patterns without fixed period (business cycles).</li>
    <li><strong>Noise / residual</strong> — what's left after removing above.</li>
  </ul>

  <h3>Stationarity</h3>
  <p>A series is stationary if its statistical properties (mean, variance) don't change over time. Many classical methods require stationary data. If your series isn't, <em>difference</em> it (subtract y_{t-1} from y_t) until it is.</p>

  ${py(`import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from statsmodels.tsa.seasonal import seasonal_decompose
from statsmodels.tsa.stattools import adfuller

# Load time series with datetime index
df = pd.read_csv('sales.csv', parse_dates=['date'], index_col='date')

# Visualize
df['sales'].plot(figsize=(12, 4))
plt.show()

# Decompose
decomp = seasonal_decompose(df['sales'], model='additive', period=12)
decomp.plot(); plt.show()

# Test stationarity (Augmented Dickey-Fuller)
result = adfuller(df['sales'])
print(f'ADF stat: {result[0]:.4f}, p-value: {result[1]:.4f}')
# p < 0.05 → stationary

# Difference to make stationary
df['diff1'] = df['sales'].diff()   # first difference
df['diff2'] = df['diff1'].diff()   # second difference if needed

# Autocorrelation plots
from statsmodels.graphics.tsaplots import plot_acf, plot_pacf
plot_acf(df['sales'].dropna()); plt.show()
plot_pacf(df['sales'].dropna()); plt.show()`)}

  <h3>Feature engineering for time series</h3>
  ${py(`# Lag features
for lag in [1, 7, 14, 30]:
    df[f'lag_{lag}'] = df['sales'].shift(lag)

# Rolling statistics
df['rolling_mean_7'] = df['sales'].rolling(window=7).mean()
df['rolling_std_7'] = df['sales'].rolling(window=7).std()

# Date components
df['dayofweek'] = df.index.dayofweek
df['month'] = df.index.month
df['quarter'] = df.index.quarter
df['is_weekend'] = (df.index.dayofweek >= 5).astype(int)

# Drop rows with NaN from lag creation
df = df.dropna()`)}

  <h3>Train-test split (time series version)</h3>
  ${py(`# NEVER random split time series. Use chronological.
split_idx = int(0.8 * len(df))
train = df.iloc[:split_idx]
test = df.iloc[split_idx:]

# For cross-validation, use TimeSeriesSplit
from sklearn.model_selection import TimeSeriesSplit
tscv = TimeSeriesSplit(n_splits=5)
for train_idx, test_idx in tscv.split(df):
    X_train, X_test = df.iloc[train_idx], df.iloc[test_idx]`)}

  ${warn("Never leak the future", `<p>Compute lag/rolling features using only past values. If you scale with the full dataset's mean/std, you've leaked future info. If you shuffle rows, you've leaked future info. Time series discipline is strict about this.</p>`)}
`);

S("p11-arima", "11.2 ARIMA", "Part 11 — Time Series", `
  <h1><span class="eyebrow">Part 11 · Time Series · NEW</span>ARIMA</h1>
  <h3>Intuition</h3>
  <p>ARIMA = AutoRegressive Integrated Moving Average. Predicts next value from: (AR) a linear combination of past values, (I) after differencing to make it stationary, (MA) plus a linear combination of past errors.</p>

  <h3>Three orders: (p, d, q)</h3>
  <ul>
    <li><strong>p</strong> = AR order: how many past values to use</li>
    <li><strong>d</strong> = differencing order: how many times to difference to reach stationarity</li>
    <li><strong>q</strong> = MA order: how many past forecast errors to use</li>
  </ul>

  ${py(`from statsmodels.tsa.arima.model import ARIMA
from pmdarima import auto_arima

# Option 1: Manual
model = ARIMA(train['sales'], order=(1, 1, 1))
fit = model.fit()
print(fit.summary())

forecast = fit.forecast(steps=len(test))

# Option 2: Auto-ARIMA (grid searches best orders)
auto_model = auto_arima(
    train['sales'],
    seasonal=True, m=12,
    trace=True,
    error_action='ignore',
    suppress_warnings=True,
    stepwise=True
)
print(auto_model.summary())

# Forecast with confidence intervals
forecast, conf_int = auto_model.predict(n_periods=len(test), return_conf_int=True)`)}

  ${notes([
    "<code>auto_arima</code> — use this. Finds good (p, d, q) automatically.",
    "<code>seasonal=True, m=12</code> — for monthly data with yearly seasonality. m=7 for daily with weekly pattern.",
    "ARIMA assumes one variable (univariate). Use SARIMAX for multivariate with exogenous regressors.",
    "Works well for: smooth series, moderate seasonality, 100-10000 data points. Fails on: irregular sampling, structural breaks.",
  ])}

  ${warn("ARIMA limitations", `<p>Assumes linear relationships. Struggles with multiple seasonalities (daily + weekly + yearly). Bad for sparse/intermittent data. For modern use, Prophet or LSTMs usually win.</p>`)}
`);

S("p11-prophet", "11.3 Prophet", "Part 11 — Time Series", `
  <h1><span class="eyebrow">Part 11 · Time Series · NEW</span>Prophet</h1>
  <h3>Intuition</h3>
  <p>Facebook's decomposable model: <code>y(t) = trend + seasonality + holidays + error</code>. Handles missing data, outliers, multiple seasonalities, and holidays out of the box. Built for business forecasting at scale.</p>

  ${py(`# pip install prophet
from prophet import Prophet

# Prophet requires columns named 'ds' (datetime) and 'y' (target)
df_prophet = df.reset_index().rename(columns={'date': 'ds', 'sales': 'y'})

m = Prophet(
    yearly_seasonality=True,
    weekly_seasonality=True,
    daily_seasonality=False,
    changepoint_prior_scale=0.05,     # flexibility of trend changes
    seasonality_prior_scale=10.0
)

# Add US holidays
m.add_country_holidays(country_name='US')

# Fit
m.fit(df_prophet)

# Forecast 90 days out
future = m.make_future_dataframe(periods=90)
forecast = m.predict(future)
# forecast columns: ds, yhat, yhat_lower, yhat_upper, trend, weekly, yearly, ...

# Visualize
m.plot(forecast)
m.plot_components(forecast)
plt.show()`)}

  ${notes([
    "<code>changepoint_prior_scale</code> — how aggressive trend changes are. Higher = more flexible. Default 0.05.",
    "<code>yhat_lower</code>, <code>yhat_upper</code> — built-in uncertainty intervals.",
    "<code>plot_components</code> — breaks forecast into trend/weekly/yearly/holiday. Huge interpretability win.",
    "Add custom regressors with <code>m.add_regressor('temperature')</code> for multivariate forecasting.",
  ])}

  ${tip("When to pick Prophet", `<p>Best default for business forecasting with messy real-world data (holidays, outliers, missing values). Does not shine on clean, short, or highly autoregressive series — ARIMA wins those.</p>`)}
`);

S("p11-lstm-ts", "11.4 LSTMs for Time Series", "Part 11 — Time Series", `
  <h1><span class="eyebrow">Part 11 · Time Series · NEW</span>LSTMs for Time Series</h1>
  <h3>When to reach for LSTMs</h3>
  <p>When you have lots of data (&gt;10k points), complex non-linear dependencies, or multivariate inputs. Simple series — stick with Prophet or ARIMA. LSTMs shine for sensor data, demand forecasting with many features, anomaly detection.</p>

  <h3>Create sequences</h3>
  ${py(`import numpy as np
import torch
import torch.nn as nn
from torch.utils.data import DataLoader, TensorDataset
from sklearn.preprocessing import MinMaxScaler

# Scale (LSTMs are sensitive to scale)
scaler = MinMaxScaler()
values = scaler.fit_transform(df[['sales']].values)

# Create sliding-window sequences
def create_sequences(data, seq_len=30):
    X, y = [], []
    for i in range(len(data) - seq_len):
        X.append(data[i:i+seq_len])
        y.append(data[i+seq_len])
    return np.array(X), np.array(y)

SEQ_LEN = 30
X, y = create_sequences(values, SEQ_LEN)
# X shape: (samples, seq_len, features)
# y shape: (samples, features)

# Chronological split
split = int(0.8 * len(X))
X_train, X_test = X[:split], X[split:]
y_train, y_test = y[:split], y[split:]

# Tensors
X_train_t = torch.FloatTensor(X_train)
y_train_t = torch.FloatTensor(y_train)
train_loader = DataLoader(TensorDataset(X_train_t, y_train_t),
                          batch_size=32, shuffle=False)`)}

  <h3>LSTM forecasting model</h3>
  ${py(`class LSTMForecast(nn.Module):
    def __init__(self, input_dim=1, hidden_dim=64, num_layers=2, output_dim=1):
        super().__init__()
        self.lstm = nn.LSTM(input_dim, hidden_dim, num_layers,
                            batch_first=True, dropout=0.2)
        self.fc = nn.Linear(hidden_dim, output_dim)

    def forward(self, x):
        out, _ = self.lstm(x)
        # Take last timestep
        return self.fc(out[:, -1, :])

device = 'cuda' if torch.cuda.is_available() else 'cpu'
model = LSTMForecast().to(device)
criterion = nn.MSELoss()
optimizer = torch.optim.Adam(model.parameters(), lr=1e-3)

for epoch in range(50):
    model.train()
    total_loss = 0
    for X_batch, y_batch in train_loader:
        X_batch, y_batch = X_batch.to(device), y_batch.to(device)
        optimizer.zero_grad()
        pred = model(X_batch)
        loss = criterion(pred, y_batch)
        loss.backward()
        optimizer.step()
        total_loss += loss.item()
    if epoch % 10 == 0:
        print(f'Epoch {epoch}: loss={total_loss/len(train_loader):.6f}')

# Forecast
model.eval()
with torch.no_grad():
    X_test_t = torch.FloatTensor(X_test).to(device)
    preds = model(X_test_t).cpu().numpy()

# Inverse scale
preds_unscaled = scaler.inverse_transform(preds)
y_test_unscaled = scaler.inverse_transform(y_test)`)}

  ${notes([
    "<code>shuffle=False</code> — critical for time series. Never shuffle.",
    "<code>MinMaxScaler</code> — LSTMs train better on [0,1] scale.",
    "<code>out[:, -1, :]</code> — take last timestep for single-step forecast. For multi-step, either iterate (predict, append, repredict) or output multiple at once.",
    "Inverse scale before computing metrics — errors should be in original units.",
  ])}

  ${tip("Multivariate & attention", `<p>To include exogenous features (temperature, holidays), stack them as extra channels in X: shape becomes (samples, seq_len, n_features). For state-of-the-art, look at Temporal Fusion Transformer (TFT) from the <code>pytorch-forecasting</code> library.</p>`)}
`);

S("p11-predictive", "11.5 Predictive Maintenance", "Part 11 — Time Series", `
  <h1><span class="eyebrow">Part 11 · Time Series · NEW</span>Predictive Maintenance</h1>
  <h3>The problem</h3>
  <p>Industrial equipment generates sensor telemetry (vibration, temperature, pressure, rpm). Instead of scheduled maintenance (waste) or run-to-failure (disaster), predict <em>when</em> a component will fail so you can intervene just in time. This is a core AI/ML use case for aerospace and defense.</p>

  <h3>Two framings</h3>
  ${table(
    ["Approach", "Output", "Model"],
    [
      ["Classification", "Will fail in next N cycles? (binary)", "Random Forest, XGBoost, CNN/LSTM on sensors"],
      ["Regression (RUL)", "Remaining Useful Life in cycles", "LSTM, XGBoost with lag features"],
      ["Anomaly detection", "Score: how unusual is current state?", "Autoencoder, Isolation Forest"],
    ]
  )}

  <h3>NASA C-MAPSS Turbofan Engine dataset</h3>
  <p>Industry-standard PM benchmark. Simulated turbofan engines run to failure, with 21 sensor readings per cycle. FD001 has 100 train engines and 100 test engines. Target: RUL at test cut-off.</p>

  ${py(`import pandas as pd, numpy as np

# Load C-MAPSS FD001
cols = ['unit', 'cycle'] + [f'setting_{i}' for i in range(1,4)] + [f's_{i}' for i in range(1,22)]
train = pd.read_csv('train_FD001.txt', sep='\\s+', header=None, names=cols)
test = pd.read_csv('test_FD001.txt', sep='\\s+', header=None, names=cols)
rul_test = pd.read_csv('RUL_FD001.txt', header=None, names=['RUL'])

# Compute RUL for training data
train['max_cycle'] = train.groupby('unit')['cycle'].transform('max')
train['RUL'] = train['max_cycle'] - train['cycle']
train = train.drop(columns=['max_cycle'])

# Clip RUL (piecewise-linear degradation assumption)
train['RUL'] = train['RUL'].clip(upper=125)

# Drop constant sensors
drop_sensors = ['s_1','s_5','s_6','s_10','s_16','s_18','s_19']
features = [c for c in train.columns if c.startswith('s_') and c not in drop_sensors]

# Scale
from sklearn.preprocessing import MinMaxScaler
scaler = MinMaxScaler()
train[features] = scaler.fit_transform(train[features])
test[features] = scaler.transform(test[features])`)}

  <h3>Sequence model for RUL</h3>
  ${py(`# Build sequences per engine
def build_sequences(df, features, seq_len=30):
    X, y = [], []
    for uid in df['unit'].unique():
        engine = df[df['unit'] == uid]
        if len(engine) < seq_len:
            continue
        sensor_data = engine[features].values
        ruls = engine['RUL'].values
        for i in range(len(engine) - seq_len + 1):
            X.append(sensor_data[i:i+seq_len])
            y.append(ruls[i+seq_len-1])
    return np.array(X), np.array(y)

X_train, y_train = build_sequences(train, features, seq_len=30)

import torch, torch.nn as nn

class RULNet(nn.Module):
    def __init__(self, n_features, hidden=100):
        super().__init__()
        self.lstm1 = nn.LSTM(n_features, hidden, batch_first=True)
        self.lstm2 = nn.LSTM(hidden, 50, batch_first=True)
        self.drop = nn.Dropout(0.2)
        self.fc1 = nn.Linear(50, 50)
        self.fc2 = nn.Linear(50, 1)

    def forward(self, x):
        out, _ = self.lstm1(x)
        out = self.drop(out)
        out, _ = self.lstm2(out)
        out = out[:, -1, :]
        out = torch.relu(self.fc1(out))
        return self.fc2(out).squeeze(-1)

# Standard training loop (see §11.4)
# Metric: RMSE, often reported against a custom scoring fn that penalizes late predictions more`)}

  ${notes([
    "<strong>RUL clipping to 125</strong> — standard C-MAPSS convention. Early in an engine's life, RUL isn't really predictable; cap it.",
    "<strong>Drop constant sensors</strong> — several C-MAPSS sensors never change. Find them with <code>df[features].std() == 0</code>.",
    "<strong>Asymmetric scoring</strong> — in production, predicting RUL = 200 when actual is 50 is much worse than predicting 30. Custom losses weight late predictions heavier.",
    "<strong>Baseline first</strong> — an XGBoost on hand-engineered rolling stats of sensors often gets within 10% of LSTMs with much less code.",
  ])}

  ${tip("Portfolio angle", `<p>For Lockheed, frame this as: sensor data → RUL prediction → maintenance scheduling. Show both XGBoost and LSTM approaches, compare RMSE, discuss asymmetric cost of errors (late &gt;&gt; early). Add SHAP for sensor importance (§7.4). This triple — LSTM, XGBoost baseline, SHAP interpretability — is what defense customers actually want to see.</p>`)}
`);

// ============================================================
// PART 12 — RECOMMENDER SYSTEMS
// ============================================================

S("p12-intro", "12.1 Content vs Collaborative", "Part 12 — Recommender Systems", `
  <h1><span class="eyebrow">Part 12 · Recommender Systems · NEW</span>Content vs Collaborative Filtering</h1>
  <h3>The two families</h3>
  ${table(
    ["Approach", "Based on", "Cold start problem", "Example"],
    [
      ["Content-based", "Item features", "Handles new items well", "Recommend movies with similar genres/directors to ones you liked"],
      ["Collaborative", "User-item interactions", "New items/users are hard", "Users who liked X also liked Y"],
      ["Hybrid", "Both", "Mitigates both cold starts", "Netflix, YouTube"],
    ]
  )}

  <h3>Content-based filtering (simple)</h3>
  ${py(`from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import pandas as pd

# Movies with genres/descriptions
movies = pd.DataFrame({
    'title': ['The Matrix', 'Inception', 'The Notebook', 'Titanic'],
    'description': [
        'sci-fi action hacker virtual reality',
        'sci-fi thriller dream heist',
        'romance drama love letter',
        'romance drama disaster historical'
    ]
})

tfidf = TfidfVectorizer()
matrix = tfidf.fit_transform(movies['description'])
sim = cosine_similarity(matrix)
# sim[0, 1] = similarity between Matrix and Inception

def recommend(title, top_n=3):
    idx = movies[movies['title'] == title].index[0]
    scores = sorted(enumerate(sim[idx]), key=lambda x: -x[1])
    return [movies.iloc[i]['title'] for i, _ in scores[1:top_n+1]]

recommend('The Matrix')
# ['Inception', ...]`)}

  <h3>User-based collaborative filtering</h3>
  ${py(`# User-item rating matrix
# Rows = users, cols = items, values = ratings
user_item = df.pivot_table(index='user_id', columns='movie_id', values='rating').fillna(0)

# User similarity
from sklearn.metrics.pairwise import cosine_similarity
user_sim = cosine_similarity(user_item)

def recommend_for_user(user_idx, top_n=5):
    # Find K most similar users
    similar_users = np.argsort(user_sim[user_idx])[-11:-1][::-1]
    # Items those users rated highly that target user hasn't seen
    target_ratings = user_item.iloc[user_idx]
    unseen = target_ratings[target_ratings == 0].index
    scores = user_item.iloc[similar_users][unseen].mean(axis=0)
    return scores.sort_values(ascending=False).head(top_n)`)}

  ${warn("Scale problems", `<p>User-item matrices can be huge (millions × millions) and 99.9% empty. Standard cosine similarity becomes infeasible. Matrix factorization (§12.2) is the standard fix.</p>`)}
`);

S("p12-matrix", "12.2 Matrix Factorization", "Part 12 — Recommender Systems", `
  <h1><span class="eyebrow">Part 12 · Recommender Systems · NEW</span>Matrix Factorization</h1>
  <h3>Intuition</h3>
  <p>The user-item rating matrix R (m users × n items) is mostly empty. Approximate R ≈ U × Vᵀ where U is (m × k) user-factor matrix and V is (n × k) item-factor matrix, with small k (e.g., 50). Each user and each item gets a k-dim embedding. Rating prediction = dot product. Missing entries are filled in automatically.</p>

  ${math("R \\approx UV^T \\quad \\text{where } U \\in \\mathbb{R}^{m \\times k}, V \\in \\mathbb{R}^{n \\times k}")}

  <h3>With Surprise library (classical)</h3>
  ${py(`# pip install scikit-surprise
from surprise import Dataset, Reader, SVD
from surprise.model_selection import cross_validate

# Data needs: user, item, rating columns
reader = Reader(rating_scale=(1, 5))
data = Dataset.load_from_df(df[['user_id', 'movie_id', 'rating']], reader)

# SVD (Matrix Factorization)
model = SVD(n_factors=50, n_epochs=20, lr_all=0.005, reg_all=0.02)
cross_validate(model, data, measures=['RMSE', 'MAE'], cv=5, verbose=True)

# Train on full data
trainset = data.build_full_trainset()
model.fit(trainset)

# Predict a specific user-item rating
pred = model.predict(uid='user_1', iid='movie_42')
print(pred.est)`)}

  <h3>Deep learning approach (neural collaborative filtering)</h3>
  ${py(`import torch, torch.nn as nn

class NeuralCF(nn.Module):
    def __init__(self, n_users, n_items, emb_dim=32):
        super().__init__()
        self.user_emb = nn.Embedding(n_users, emb_dim)
        self.item_emb = nn.Embedding(n_items, emb_dim)
        self.mlp = nn.Sequential(
            nn.Linear(emb_dim * 2, 64),
            nn.ReLU(),
            nn.Dropout(0.2),
            nn.Linear(64, 1)
        )

    def forward(self, users, items):
        u = self.user_emb(users)
        i = self.item_emb(items)
        x = torch.cat([u, i], dim=1)
        return self.mlp(x).squeeze()`)}

  ${tip("For production recommenders", `<p>Use <strong>implicit</strong> library (ALS) for implicit feedback (clicks, plays) or <strong>LightFM</strong> for hybrid (CF + content features). For modern deep approaches, <strong>PyTorch Geometric</strong> does graph-based recsys and <strong>RecBole</strong> bundles 100+ SOTA methods.</p>`)}
`);
// ============================================================
// PART 13 — MLOps
// ============================================================

S("p13-intro", "13.1 MLOps Overview", "Part 13 — MLOps", `
  <h1><span class="eyebrow">Part 13 · MLOps · NEW</span>MLOps Overview</h1>
  <h3>What MLOps is</h3>
  <p>DevOps for ML. The practice of reliably deploying, updating, and monitoring ML models in production. Addresses problems that don't exist for regular software: data drift, model degradation, reproducibility of training, experiment tracking, feature parity between training and serving.</p>

  <h3>The ML lifecycle</h3>
  <ol>
    <li><strong>Data collection & validation</strong> — schemas, quality checks, labeling.</li>
    <li><strong>Feature engineering</strong> — store in a feature store so training and serving use the same code.</li>
    <li><strong>Experimentation & training</strong> — track runs (MLflow, W&B). Every experiment is versioned.</li>
    <li><strong>Model validation</strong> — test against holdout, check for bias, drift, safety.</li>
    <li><strong>Deployment</strong> — wrap as API or batch pipeline. Containerize.</li>
    <li><strong>Monitoring</strong> — track predictions, drift, latency, errors.</li>
    <li><strong>Retraining</strong> — trigger on drift or schedule. Loop back to step 3.</li>
  </ol>

  <h3>MLOps stack (rough by category)</h3>
  ${table(
    ["Category", "Tools"],
    [
      ["Experiment tracking", "MLflow, Weights & Biases, Comet"],
      ["Data/model versioning", "DVC, Git-LFS, Pachyderm"],
      ["Feature store", "Feast, Tecton, Hopsworks"],
      ["Orchestration", "Airflow, Prefect, Dagster, Kubeflow Pipelines"],
      ["Model serving", "FastAPI + Docker, BentoML, KServe, TorchServe, Triton"],
      ["Monitoring", "Evidently, Arize, WhyLabs, Fiddler"],
      ["End-to-end platforms", "SageMaker, Vertex AI, Databricks, ZenML"],
    ]
  )}

  ${tip("You don't need all of it", `<p>Start with: MLflow + DVC + FastAPI + Docker + a basic monitoring script. You can ship real projects with just that. The heavy platforms are for teams of 10+ MLEs.</p>`)}
`);

S("p13-versioning", "13.2 Data & Model Versioning", "Part 13 — MLOps", `
  <h1><span class="eyebrow">Part 13 · MLOps · NEW</span>Data & Model Versioning</h1>
  <h3>Why</h3>
  <p>Code in git, model weights in... where? If you can't reproduce a model two months later, you can't debug it, can't prove compliance, can't roll back. You need versioning for data, models, and the full training config.</p>

  <h3>MLflow for experiment tracking</h3>
  ${py(`# pip install mlflow
import mlflow
import mlflow.sklearn
from sklearn.ensemble import RandomForestClassifier

mlflow.set_experiment('breast_cancer_classification')

with mlflow.start_run():
    # Hyperparameters
    n_estimators = 200
    max_depth = 10

    mlflow.log_params({
        'n_estimators': n_estimators,
        'max_depth': max_depth,
        'model_type': 'RandomForest'
    })

    model = RandomForestClassifier(
        n_estimators=n_estimators,
        max_depth=max_depth,
        random_state=42
    )
    model.fit(X_train, y_train)

    # Metrics
    train_acc = model.score(X_train, y_train)
    test_acc = model.score(X_test, y_test)
    mlflow.log_metrics({
        'train_acc': train_acc,
        'test_acc': test_acc
    })

    # Artifacts (plots, confusion matrix, etc.)
    mlflow.log_artifact('confusion_matrix.png')

    # Save model with signature for deployment
    mlflow.sklearn.log_model(
        sk_model=model,
        artifact_path='model',
        registered_model_name='BreastCancerClassifier'
    )`)}

  <p>Then: <code>mlflow ui</code> in terminal, browse to localhost:5000, see all runs, compare, filter.</p>

  <h3>DVC for data versioning</h3>
  ${bash(`# Initialize
pip install dvc
dvc init
git add .dvc .dvcignore
git commit -m "init dvc"

# Track a large data file or directory
dvc add data/train.csv
git add data/train.csv.dvc data/.gitignore
git commit -m "track training data"

# Push data to remote storage (S3, GCS, Azure, or SSH)
dvc remote add -d storage s3://my-bucket/dvc-storage
dvc push

# Later, pull
dvc pull

# Create a DVC pipeline for reproducibility
dvc run -n train \\
  -d data/train.csv -d train.py \\
  -o model.pkl \\
  python train.py
# Creates dvc.yaml + dvc.lock. Rerun with 'dvc repro'.`)}

  ${notes([
    "<strong>Git</strong> = code. <strong>DVC</strong> = data + models. Both versioned, both pushed, both rollback-able.",
    "<code>dvc.lock</code> — records exact data hashes. Re-running on the same data produces the same output.",
    "MLflow Model Registry — formalize Staging / Production transitions. Audit trail of which model served when.",
  ])}
`);

S("p13-deploy", "13.3 Deployment Patterns", "Part 13 — MLOps", `
  <h1><span class="eyebrow">Part 13 · MLOps · NEW</span>Deployment Patterns</h1>
  <h3>Serving patterns</h3>
  ${table(
    ["Pattern", "Latency", "Use when"],
    [
      ["Batch", "Hours", "Reports, recommendations computed nightly"],
      ["Real-time API", "10-500ms", "Fraud detection, chatbots, personalization"],
      ["Streaming", "&lt;100ms", "High-throughput event processing (Kafka + model)"],
      ["Edge / on-device", "Depends on device", "Mobile apps, IoT sensors (ONNX, TFLite, CoreML)"],
    ]
  )}

  <h3>Minimal FastAPI + Docker deployment</h3>
  ${py(`# serve.py
from fastapi import FastAPI
from pydantic import BaseModel
import joblib, numpy as np

app = FastAPI(title='Breast Cancer Classifier')
model = joblib.load('model.pkl')
scaler = joblib.load('scaler.pkl')

class Features(BaseModel):
    values: list[float]   # 30 features

@app.get('/health')
def health():
    return {'status': 'ok'}

@app.post('/predict')
def predict(f: Features):
    X = scaler.transform([f.values])
    prob = float(model.predict_proba(X)[0, 1])
    pred = int(prob > 0.5)
    return {
        'prediction': pred,
        'probability': prob,
        'label': 'benign' if pred == 1 else 'malignant'
    }

# uvicorn serve:app --host 0.0.0.0 --port 8000`)}

  ${bash(`# Dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY serve.py model.pkl scaler.pkl ./
EXPOSE 8000
CMD ["uvicorn", "serve:app", "--host", "0.0.0.0", "--port", "8000"]

# Build + run
docker build -t ml-api .
docker run -p 8000:8000 ml-api

# Test
curl -X POST http://localhost:8000/predict \\
  -H "Content-Type: application/json" \\
  -d '{"values": [...30 numbers...]}'`)}

  <h3>Rollout strategies</h3>
  ${table(
    ["Strategy", "Description", "Risk"],
    [
      ["Shadow", "New model predicts in parallel, predictions logged but not served", "None — pure eval"],
      ["Canary", "New model serves 5-10% of traffic initially", "Low — catches issues early"],
      ["A/B", "Split traffic, compare business metrics", "Low — data-driven rollout"],
      ["Blue-green", "Full swap, instant rollback available", "Medium — all-or-nothing"],
    ]
  )}

  ${tip("Model optimization for production", `<p>Before deploying, convert to ONNX (<code>onnxruntime</code>) or TorchScript for 2-5× speedup. Quantize INT8 for further size/speed gains with small accuracy loss. For edge, convert to TFLite or CoreML.</p>`)}
`);

S("p13-monitor", "13.4 Monitoring & Drift", "Part 13 — MLOps", `
  <h1><span class="eyebrow">Part 13 · MLOps · NEW</span>Monitoring & Drift</h1>
  <h3>What to monitor</h3>
  <ul>
    <li><strong>Operational:</strong> latency, throughput, error rate, CPU/memory.</li>
    <li><strong>Data drift:</strong> input feature distributions shifting over time.</li>
    <li><strong>Prediction drift:</strong> output distribution shifting (sometimes precedes data drift detection).</li>
    <li><strong>Concept drift:</strong> relationship between X and y changes — model now wrong.</li>
    <li><strong>Model performance:</strong> if you get eventual labels, compute accuracy/AUC on new data.</li>
  </ul>

  <h3>Data drift detection</h3>
  ${py(`from scipy import stats
import numpy as np
import pandas as pd

# --- Kolmogorov-Smirnov test for numeric features ---
def drift_ks(reference, current, alpha=0.05):
    stat, p = stats.ks_2samp(reference, current)
    return {'drifted': p < alpha, 'stat': stat, 'p': p}

# --- Population Stability Index (PSI) — industry standard ---
def psi(ref, cur, bins=10):
    breakpoints = np.linspace(ref.min(), ref.max(), bins + 1)
    ref_hist = np.histogram(ref, breakpoints)[0] / len(ref)
    cur_hist = np.histogram(cur, breakpoints)[0] / len(cur)
    # avoid log(0)
    ref_hist = np.where(ref_hist == 0, 1e-6, ref_hist)
    cur_hist = np.where(cur_hist == 0, 1e-6, cur_hist)
    return np.sum((cur_hist - ref_hist) * np.log(cur_hist / ref_hist))

# PSI rules of thumb:
# < 0.1: no significant change
# 0.1 - 0.25: moderate drift — investigate
# > 0.25: major drift — retrain`)}

  <h3>Evidently for dashboards</h3>
  ${py(`# pip install evidently
from evidently.report import Report
from evidently.metric_preset import DataDriftPreset, RegressionPreset

report = Report(metrics=[
    DataDriftPreset(),
])
report.run(reference_data=X_train, current_data=X_prod)
report.save_html('drift_report.html')   # open in browser`)}

  <h3>Alerting workflow</h3>
  ${py(`# Logged predictions with features → batch job
# Every N hours, compute drift on recent window
# If PSI > 0.25 for any important feature OR
# If accuracy on recent labels < threshold
# → trigger retraining pipeline (Airflow / GitHub Actions)
# → page on-call with context`)}

  ${warn("You won't always have labels", `<p>In production, ground truth often arrives late (or never). Monitor input drift aggressively as a leading indicator. When labels do arrive, compute performance on aged predictions — a simple delayed evaluation pipeline catches most model degradation.</p>`)}
`);

S("p13-cicd", "13.5 CI/CD for ML", "Part 13 — MLOps", `
  <h1><span class="eyebrow">Part 13 · MLOps · NEW</span>CI/CD for ML</h1>
  <h3>Beyond regular CI/CD</h3>
  <p>Regular CI runs tests on code. ML CI also needs: data validation, model training reproducibility check, performance regression tests, and sometimes retraining as a pipeline step.</p>

  <h3>GitHub Actions example for ML</h3>
  ${py(`# .github/workflows/ml-ci.yml
name: ML CI

on:
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Set up Python
        uses: actions/setup-python@v5
        with:
          python-version: '3.11'

      - name: Install deps
        run: |
          pip install -r requirements.txt
          pip install pytest

      - name: Lint
        run: |
          pip install ruff
          ruff check .

      - name: Unit tests
        run: pytest tests/

      - name: Pull data with DVC
        env:
          AWS_ACCESS_KEY_ID: \${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: \${{ secrets.AWS_SECRET_ACCESS_KEY }}
        run: |
          pip install 'dvc[s3]'
          dvc pull

      - name: Data validation
        run: python tests/validate_data.py

      - name: Train model
        run: python train.py

      - name: Model performance regression test
        run: python tests/test_model_performance.py
        # Fails if test set accuracy drops below baseline

      - name: Build Docker image
        if: github.event_name == 'push' && github.ref == 'refs/heads/main'
        run: docker build -t ml-api:\${{ github.sha }} .`)}

  <h3>Tests you should write</h3>
  ${table(
    ["Test", "Checks"],
    [
      ["Data schema", "Column names, dtypes, ranges present"],
      ["Data quality", "Missing rate, duplicates, leakage"],
      ["Training reproducibility", "Same seed → same weights"],
      ["Performance regression", "Accuracy ≥ baseline on fixed holdout"],
      ["Inference contract", "API input/output schemas"],
      ["Slicing", "Accuracy per subgroup (fairness, subpop)"],
      ["Behavioral (invariance)", "Same input with irrelevant perturbation → same output"],
    ]
  )}

  ${tip("Industry-standard frameworks", `<p>For deeper ML testing, look at <strong>deepchecks</strong> (automated data + model validation suites) and <strong>great_expectations</strong> (pipeline-wide data contracts). Both integrate with CI.</p>`)}
`);

// ============================================================
// PART 14 — PROJECTS & REFERENCE
// ============================================================

S("p14-projects", "14.1 Hands-On Projects", "Part 14 — Projects & Reference", `
  <h1><span class="eyebrow">Part 14 · Projects</span>Hands-On Projects</h1>
  <p>Reading ML is half the battle. Building projects cements everything. Here are project ideas aligned with your Lockheed AI/ML portfolio goals, each pulling on multiple parts of this reference.</p>

  <h3>Beginner (1-2 weekends each)</h3>
  <h4>Project 1: Titanic Survival Classifier</h4>
  <p>Use Part 1 + Part 4. Build a full pipeline (impute → encode → scale → classify). Compare Logistic Regression, Random Forest, XGBoost. Target Kaggle leaderboard top 20%. <strong>Skills:</strong> preprocessing, feature engineering, CV, tuning.</p>

  <h4>Project 2: California Housing Price Prediction</h4>
  <p>Use Part 1 + Part 3 + Part 7. Regression with feature engineering (ratios, bins, geographic). Compare Linear Regression, RF, XGBoost. Add SHAP interpretability. <strong>Skills:</strong> regression, tuning, interpretability.</p>

  <h3>Intermediate (2-3 weekends each)</h3>
  <h4>Project 3: Customer Segmentation</h4>
  <p>Use Part 5. Cluster Mall Customers with K-Means and DBSCAN. Visualize in 2D via PCA. Profile each cluster for marketing recommendations. <strong>Skills:</strong> unsupervised, dimensionality reduction.</p>

  <h4>Project 4: Fake News Classifier</h4>
  <p>Use Part 1 + Part 9. TF-IDF + Logistic Regression baseline. Then fine-tune DistilBERT. Compare results. <strong>Skills:</strong> NLP, text classification, transformer fine-tuning.</p>

  <h3>Portfolio-level (Lockheed-aligned, 4-8 weekends each)</h3>
  <h4>Project 5: Predictive Maintenance (NASA C-MAPSS)</h4>
  <p>Use Parts 1, 7, 11. Build both XGBoost and LSTM models for Remaining Useful Life (RUL) prediction on turbofan engines. Add SHAP for sensor importance. Compare asymmetric cost of errors. <strong>Pitch this directly to Lockheed hiring managers.</strong></p>
  <ul>
    <li>Dataset: NASA C-MAPSS FD001-FD004 (publicly available)</li>
    <li>Metric: RMSE and custom asymmetric score</li>
    <li>Deliverables: Jupyter notebook + one-page report + SHAP visualizations</li>
  </ul>

  <h4>Project 6: Aerial Object Detection on DOTA</h4>
  <p>Use Part 10. Fine-tune DETR (or Oriented R-CNN / Rotated DETR) on the DOTA dataset of satellite imagery for aircraft / vehicles / ships detection. Since DOTA has rotated boxes, investigate rotated-detection variants. <strong>Directly maps to defense applications.</strong></p>

  <h4>Project 7: RAG QA System for Technical Documentation</h4>
  <p>Use Part 9. Build end-to-end RAG using LangChain + ChromaDB + Claude. Ingest aerospace engineering handbooks (NASA technical reports are public). Compare retrieval strategies (dense vs hybrid vs with reranking). <strong>Skills:</strong> NLP, embeddings, vector search, LLM orchestration.</p>

  <h4>Project 8: FairWrench (your B2C app)</h4>
  <p>Production ML in your actual product. OCR mechanic estimates → parse line items → AI evaluates fair pricing. End-to-end: mobile app → API → OCR model → LLM → response. Deploy with MLOps practices (Part 13). This is a <strong>shipping product</strong>, which beats any portfolio project for career leverage.</p>

  <h3>How to present a project</h3>
  ${table(
    ["Element", "What"],
    [
      ["README", "Problem, approach, results, demo gif. First thing recruiters see."],
      ["Notebook", "Narrative: data → model → eval → interpretation. Clean, readable."],
      ["Blog post", "Technical write-up on Medium/personal site. 1000-2000 words."],
      ["Repo hygiene", "Requirements.txt, no secrets, tests, Dockerfile if deployed"],
      ["Results", "Compare to baseline, show honest failure cases."],
    ]
  )}
`);

S("p14-sklearn", "14.2 Sklearn Quick Reference", "Part 14 — Projects & Reference", `
  <h1><span class="eyebrow">Part 14 · Reference</span>Sklearn Quick Reference</h1>
  <h3>Preprocessing</h3>
  ${py(`from sklearn.preprocessing import StandardScaler, MinMaxScaler, OneHotEncoder, LabelEncoder
from sklearn.impute import SimpleImputer, KNNImputer
from sklearn.model_selection import train_test_split, KFold, StratifiedKFold, TimeSeriesSplit
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer`)}

  <h3>Regression</h3>
  ${py(`from sklearn.linear_model import LinearRegression, Ridge, Lasso, ElasticNet
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.svm import SVR
from sklearn.neighbors import KNeighborsRegressor
# External:
# from xgboost import XGBRegressor
# from lightgbm import LGBMRegressor`)}

  <h3>Classification</h3>
  ${py(`from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.svm import SVC
from sklearn.neighbors import KNeighborsClassifier
from sklearn.naive_bayes import GaussianNB, MultinomialNB
from sklearn.ensemble import VotingClassifier, StackingClassifier
# External:
# from xgboost import XGBClassifier
# from lightgbm import LGBMClassifier`)}

  <h3>Unsupervised</h3>
  ${py(`from sklearn.cluster import KMeans, AgglomerativeClustering, DBSCAN
from sklearn.decomposition import PCA, TruncatedSVD
from sklearn.manifold import TSNE`)}

  <h3>Model selection & evaluation</h3>
  ${py(`from sklearn.model_selection import GridSearchCV, RandomizedSearchCV, cross_val_score
from sklearn.metrics import (
    mean_squared_error, mean_absolute_error, r2_score,          # regression
    accuracy_score, precision_score, recall_score, f1_score,     # classification
    classification_report, confusion_matrix, roc_auc_score,      # classification
    silhouette_score, davies_bouldin_score                        # clustering
)
from sklearn.calibration import CalibratedClassifierCV`)}

  <h3>Feature selection</h3>
  ${py(`from sklearn.feature_selection import (
    SelectKBest, f_classif, f_regression,
    RFE, RFECV,
    mutual_info_classif
)`)}

  <h3>Common patterns</h3>
  ${py(`# Pattern: preprocessing + model pipeline
pipe = Pipeline([
    ('prep', ColumnTransformer([
        ('num', StandardScaler(), num_cols),
        ('cat', OneHotEncoder(handle_unknown='ignore'), cat_cols),
    ])),
    ('model', RandomForestClassifier(random_state=42))
])

# Pattern: cross-validated hyperparameter search
grid = GridSearchCV(pipe, param_grid, cv=5, scoring='f1', n_jobs=-1)
grid.fit(X_train, y_train)

# Pattern: save/load model
import joblib
joblib.dump(grid.best_estimator_, 'model.pkl')
loaded = joblib.load('model.pkl')`)}
`);

S("p14-pytorch", "14.3 PyTorch Quick Reference", "Part 14 — Projects & Reference", `
  <h1><span class="eyebrow">Part 14 · Reference · NEW</span>PyTorch Quick Reference</h1>

  <h3>Imports</h3>
  ${py(`import torch
import torch.nn as nn
import torch.nn.functional as F
import torch.optim as optim
from torch.utils.data import Dataset, DataLoader, TensorDataset
from torchvision import datasets, transforms, models`)}

  <h3>Device handling</h3>
  ${py(`device = 'cuda' if torch.cuda.is_available() else 'cpu'
model.to(device)
X = X.to(device)`)}

  <h3>Model skeleton</h3>
  ${py(`class Net(nn.Module):
    def __init__(self):
        super().__init__()
        self.fc1 = nn.Linear(784, 128)
        self.fc2 = nn.Linear(128, 10)

    def forward(self, x):
        x = F.relu(self.fc1(x))
        return self.fc2(x)`)}

  <h3>Training loop template</h3>
  ${py(`def train_epoch(model, loader, criterion, optimizer, device):
    model.train()
    running = 0.0
    for X, y in loader:
        X, y = X.to(device), y.to(device)
        optimizer.zero_grad()
        out = model(X)
        loss = criterion(out, y)
        loss.backward()
        optimizer.step()
        running += loss.item() * X.size(0)
    return running / len(loader.dataset)

def eval_loop(model, loader, device):
    model.eval()
    correct = 0
    with torch.no_grad():
        for X, y in loader:
            X, y = X.to(device), y.to(device)
            out = model(X)
            correct += (out.argmax(1) == y).sum().item()
    return correct / len(loader.dataset)

# Main
optimizer = optim.Adam(model.parameters(), lr=1e-3, weight_decay=1e-4)
criterion = nn.CrossEntropyLoss()
scheduler = optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=50)

for epoch in range(50):
    train_loss = train_epoch(model, train_loader, criterion, optimizer, device)
    val_acc = eval_loop(model, val_loader, device)
    scheduler.step()
    print(f'[{epoch}] loss={train_loss:.4f} val_acc={val_acc:.4f}')`)}

  <h3>Common layers</h3>
  ${py(`# Fully connected
nn.Linear(in_features, out_features)

# Activations
nn.ReLU(), nn.GELU(), nn.LeakyReLU(0.01), nn.Sigmoid(), nn.Tanh()

# Convolutions
nn.Conv2d(in_channels, out_channels, kernel_size, stride=1, padding=0)
nn.MaxPool2d(kernel_size, stride), nn.AvgPool2d(kernel_size, stride)
nn.AdaptiveAvgPool2d((1, 1))   # global average pooling

# Normalization
nn.BatchNorm2d(num_features)
nn.LayerNorm(normalized_shape)

# Regularization
nn.Dropout(p=0.5), nn.Dropout2d(p=0.2)

# Sequence
nn.LSTM(input_size, hidden_size, num_layers, batch_first=True)
nn.GRU(...)
nn.MultiheadAttention(embed_dim, num_heads, batch_first=True)

# Embedding
nn.Embedding(num_embeddings, embedding_dim)`)}

  <h3>Common losses</h3>
  ${py(`nn.CrossEntropyLoss()         # multi-class classification (expects raw logits)
nn.BCEWithLogitsLoss()        # binary classification (logits + sigmoid fused)
nn.MSELoss(), nn.L1Loss()     # regression
nn.NLLLoss()                  # used with LogSoftmax
nn.KLDivLoss()                # distillation
# For imbalanced classes
nn.CrossEntropyLoss(weight=class_weights)`)}

  <h3>Save / load</h3>
  ${py(`# Recommended: save state_dict (just weights)
torch.save(model.state_dict(), 'model.pt')

# Later
model = MyModel()
model.load_state_dict(torch.load('model.pt', map_location=device))
model.eval()

# Full checkpoint for resuming
torch.save({
    'epoch': epoch,
    'model': model.state_dict(),
    'optimizer': optimizer.state_dict(),
    'scheduler': scheduler.state_dict(),
    'loss': best_loss,
}, 'checkpoint.pt')`)}

  <h3>Mixed precision (faster training)</h3>
  ${py(`from torch.amp import autocast, GradScaler

scaler = GradScaler('cuda')
for X, y in loader:
    optimizer.zero_grad()
    with autocast('cuda'):
        out = model(X)
        loss = criterion(out, y)
    scaler.scale(loss).backward()
    scaler.step(optimizer)
    scaler.update()`)}
`);

S("p14-glossary", "14.4 Glossary", "Part 14 — Projects & Reference", `
  <h1><span class="eyebrow">Part 14 · Reference · NEW</span>Glossary</h1>
  ${table(
    ["Term", "Definition"],
    [
      ["<strong>Activation function</strong>", "Non-linear function applied to neuron output (ReLU, sigmoid, tanh, GELU). Enables deep nets to learn non-linear relationships."],
      ["<strong>Attention</strong>", "Mechanism where each element of a sequence weighs other elements by learned relevance. Core of transformers."],
      ["<strong>AUC</strong>", "Area Under the ROC Curve. Threshold-independent classification metric. 0.5 = random, 1.0 = perfect."],
      ["<strong>Backpropagation</strong>", "Algorithm that computes gradients of loss w.r.t. all weights via chain rule, from output back through layers."],
      ["<strong>Batch normalization</strong>", "Normalizes layer inputs within each mini-batch. Stabilizes and speeds training."],
      ["<strong>Bias (statistical)</strong>", "Error from oversimplified model. High bias = underfitting."],
      ["<strong>Bias-variance tradeoff</strong>", "Tension between model complexity (lower bias, higher variance) and simplicity."],
      ["<strong>Bootstrap</strong>", "Sampling with replacement. Basis of Random Forest's per-tree data."],
      ["<strong>Cross-entropy</strong>", "Loss for classification; measures divergence between predicted and true distributions."],
      ["<strong>Cross-validation</strong>", "Evaluation technique: split data into K folds, train on K-1, test on 1, rotate."],
      ["<strong>Drift (data)</strong>", "Input distribution shifts over time. Triggers model degradation."],
      ["<strong>Drift (concept)</strong>", "Relationship between X and y changes. Model becomes wrong."],
      ["<strong>Dropout</strong>", "Regularization: randomly zero neurons during training."],
      ["<strong>Embedding</strong>", "Dense low-dim vector representation of a discrete thing (word, user, item)."],
      ["<strong>Ensemble</strong>", "Combining multiple models (bagging, boosting, stacking) for better performance."],
      ["<strong>Epoch</strong>", "One full pass through the training dataset."],
      ["<strong>F1 score</strong>", "Harmonic mean of precision and recall: 2PR/(P+R)."],
      ["<strong>Feature engineering</strong>", "Creating new input variables from existing ones to help the model learn."],
      ["<strong>Fine-tuning</strong>", "Taking a pretrained model and training further on a specific task."],
      ["<strong>Gradient descent</strong>", "Optimization: update weights in direction opposite to gradient of loss."],
      ["<strong>Hyperparameter</strong>", "Setting you choose before training (vs. weights, which are learned)."],
      ["<strong>Inference</strong>", "Using a trained model to make predictions on new data."],
      ["<strong>Learning rate</strong>", "Step size in gradient descent. Too big diverges, too small is slow."],
      ["<strong>Logit</strong>", "Raw, pre-softmax / pre-sigmoid output of a neural network."],
      ["<strong>Loss function</strong>", "Measures prediction error. Minimized during training."],
      ["<strong>Overfitting</strong>", "Model memorizes training data but fails on new data."],
      ["<strong>Precision</strong>", "Of predicted positives, fraction that were actually positive."],
      ["<strong>Pretraining</strong>", "Training on a large, general dataset before fine-tuning."],
      ["<strong>Recall</strong>", "Of actual positives, fraction the model correctly identified."],
      ["<strong>Regularization</strong>", "Techniques (L1/L2, dropout, etc.) to prevent overfitting."],
      ["<strong>RUL</strong>", "Remaining Useful Life. Predictive maintenance target."],
      ["<strong>SHAP</strong>", "Model-agnostic feature attribution method based on Shapley values."],
      ["<strong>SMOTE</strong>", "Synthetic Minority Over-sampling TEchnique. Generates synthetic minority-class samples."],
      ["<strong>Softmax</strong>", "Converts vector of logits into probability distribution summing to 1."],
      ["<strong>Stationarity</strong>", "Time series property: statistical properties (mean, var) constant over time."],
      ["<strong>Transfer learning</strong>", "Reusing a model trained on one task for another related task."],
      ["<strong>Transformer</strong>", "Architecture based on self-attention; dominant in modern NLP and increasingly CV."],
      ["<strong>Underfitting</strong>", "Model too simple to capture patterns. High bias."],
      ["<strong>Variance (statistical)</strong>", "Error from model's sensitivity to training data fluctuations. High variance = overfitting."],
      ["<strong>Weight decay</strong>", "L2 regularization applied during parameter updates."],
      ["<strong>Zero-shot</strong>", "Model handles a task without being trained on it explicitly."],
    ]
  )}
`);
