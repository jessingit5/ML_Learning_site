// ============================================================
// ML Complete Reference — Exercises + Mini-Projects
// For sections NOT covered by content-dl.js or content-sklearn.js:
//   Part 1 (Preprocessing), Part 2 (Math), Part 7 (Evaluation),
//   Part 9 (NLP), Part 10 (CV), Part 11 (Time Series),
//   Part 12 (Recommenders), Part 13 (MLOps).
// Each section gets 2-3 exercises (mix quick/medium/harder)
// and 1 step-by-step mini-project.
// ============================================================

(function () {

function escHtml(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function py(code) { return `<div class="code-block"><div class="code-block-header"><span class="code-lang">Python</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div><pre><code class="language-python">${escHtml(code)}</code></pre></div>`; }
function bash(code) { return `<div class="code-block"><div class="code-block-header"><span class="code-lang">Bash</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div><pre><code class="language-bash">${escHtml(code)}</code></pre></div>`; }
function tipBox(t, b) { return `<div class="callout tip"><div class="callout-title">${t}</div>${b}</div>`; }

function exercises(items) {
  const body = items.map((ex, i) => {
    const diff = ex.difficulty || 'Quick';
    const badge = diff === 'Quick' ? '5-10 min' : diff === 'Medium' ? '15-25 min' : '30+ min';
    return `
      <div style="margin-bottom: 18px; padding: 14px 16px; background: var(--bg-elev); border-left: 3px solid var(--accent); border-radius: 0 6px 6px 0;">
        <div style="display: flex; gap: 10px; align-items: baseline; margin-bottom: 6px; flex-wrap: wrap;">
          <span style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--accent); font-weight: 700;">EX ${i + 1}</span>
          <span style="font-size: 10px; padding: 2px 6px; background: var(--accent-soft); color: var(--accent); border-radius: 3px; letter-spacing: 0.05em; font-weight: 600;">${badge}</span>
          <strong style="font-size: 14px;">${ex.title}</strong>
        </div>
        <div style="font-size: 13.5px; line-height: 1.5;">${ex.body}</div>
        ${ex.hint ? `<details style="margin-top: 8px;"><summary style="cursor: pointer; font-size: 12px; color: var(--text-muted);">Hint</summary><div style="font-size: 13px; margin-top: 6px; color: var(--text-muted);">${ex.hint}</div></details>` : ''}
      </div>`;
  }).join('');
  return `<h3 style="margin-top: 40px; padding-top: 24px; border-top: 2px dashed var(--border); color: var(--accent);">Exercises</h3>${body}`;
}

function project(p) {
  const steps = p.steps.map((s, i) => `
    <div style="margin-bottom: 16px; padding-left: 40px; position: relative;">
      <div style="position: absolute; left: 0; top: 0; width: 28px; height: 28px; border-radius: 50%; background: var(--accent-2); color: var(--bg); font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center;">${i + 1}</div>
      <div style="padding-top: 4px;"><strong style="font-size: 14px; color: var(--accent-2);">${s.title}</strong></div>
      <div style="font-size: 13.5px; line-height: 1.6; margin-top: 6px;">${s.body}</div>
    </div>`).join('');
  const ext = p.extension ? `<div style="margin-top: 24px; padding: 12px 16px; background: var(--accent-soft); border-radius: 6px; font-size: 13.5px;"><strong style="color: var(--accent);">Stretch goal:</strong> ${p.extension}</div>` : '';
  const intro = p.intro ? `<p style="font-size: 14px; line-height: 1.6; margin-bottom: 18px;">${p.intro}</p>` : '';
  return `
    <h3 style="margin-top: 40px; padding-top: 24px; border-top: 2px dashed var(--border); color: var(--accent-2);">Mini-project — ${p.title}</h3>
    <div style="display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 18px; padding: 12px 16px; background: var(--tip-bg, rgba(100, 200, 180, 0.08)); border-radius: 6px; font-size: 13px;">
      <div><strong>Goal:</strong> ${p.goal}</div>
      <div><strong>Time:</strong> ${p.time}</div>
      <div><strong>Dataset:</strong> ${p.dataset}</div>
    </div>
    ${intro}
    ${steps}
    ${ext}
  `;
}

function append(id, html) {
  if (typeof CONTENT === 'undefined' || !CONTENT.sections[id]) {
    console.warn('content-exercises: section not found:', id);
    return;
  }
  CONTENT.sections[id].html += html;
}

// ============================================================
// PART 1 — DATA PREPROCESSING
// ============================================================

append('p1-loading', exercises([
  { difficulty: 'Quick', title: 'Detect file type and load appropriately',
    body: 'Given a folder with CSV, JSON, parquet, and Excel files, write a function <code>smart_load(path)</code> that detects the extension and returns a DataFrame.',
    hint: 'Use <code>Path(path).suffix</code>; dispatch to <code>pd.read_csv</code>, <code>pd.read_json</code>, <code>pd.read_parquet</code>, <code>pd.read_excel</code>.' },
  { difficulty: 'Quick', title: 'Inspect a new dataset',
    body: 'Download the Titanic dataset from seaborn (<code>sns.load_dataset("titanic")</code>) and produce a one-screen summary: shape, dtypes, head, null counts, and numeric describe. Use a single function.',
    hint: 'Chain <code>df.shape</code>, <code>df.dtypes</code>, <code>df.isna().sum()</code>, <code>df.describe()</code> and print each with a header.' },
  { difficulty: 'Medium', title: 'Streaming load for a large CSV',
    body: 'Simulate "too big for memory" by loading a CSV with <code>chunksize=10000</code>, computing per-chunk means, and aggregating into a single final mean. Verify against loading the full file.',
    hint: 'Track sum and count per chunk, combine at the end: <code>weighted = sum(chunk_sum * chunk_n) / sum(chunk_n)</code>.' }
]));

append('p1-loading', project({
  title: 'Build a robust dataset-ingestion utility',
  goal: 'Create a single-call loader that handles CSVs from anywhere with sensible defaults and diagnostics',
  time: '45-60 min',
  dataset: 'Any messy CSV — try Kaggle\'s "Suicide Rates Overview 1985 to 2016" for a realistic mess',
  intro: 'Every real ML project starts with loading imperfect data. This utility pays you back every project.',
  steps: [
    { title: 'Set up a test harness',
      body: `Create a function signature: <code>load_dataset(path, preview=True, profile=True)</code>. Return a DataFrame. ${py(`from pathlib import Path
import pandas as pd

def load_dataset(path, preview=True, profile=True):
    p = Path(path)
    print(f'Loading: {p.name} ({p.stat().st_size / 1e6:.2f} MB)')
    # TODO: dispatch by extension
    pass`)}` },
    { title: 'Add format dispatch',
      body: `Extend the function to handle <code>.csv</code>, <code>.tsv</code>, <code>.json</code>, <code>.parquet</code>, <code>.xlsx</code>. For CSV, try UTF-8 then fall back to <code>latin-1</code>. Wrap in try/except to print errors clearly.` },
    { title: 'Auto-detect separator',
      body: `CSV files sometimes use <code>;</code> or <code>|</code> as separators. Read the first few bytes, count commas/semicolons/pipes, pick the most frequent. Use <code>pd.read_csv(path, sep=detected_sep)</code>.` },
    { title: 'Add a preview block',
      body: `When <code>preview=True</code>, print: shape, first 3 rows, dtypes. Keep output compact — don't flood the screen.` },
    { title: 'Add profiling',
      body: `When <code>profile=True</code>, print: null count per column, unique count per column, and a flag for columns where <code>unique == len(df)</code> (potential ID columns to drop later).` },
    { title: 'Test on messy data',
      body: `Intentionally break it: pass a broken path, a zero-byte file, an Excel file with mixed sheets. Fix each failure mode. Commit to git.` }
  ],
  extension: 'Add a <code>sample_n</code> parameter that loads only N rows from large files (use <code>nrows</code> for CSV, <code>pd.read_parquet(columns=...)</code> for parquet). Useful for quick prototyping on huge datasets.'
}));

append('p1-missing', exercises([
  { difficulty: 'Quick', title: 'Three imputation strategies side-by-side',
    body: 'Take the Titanic dataset. For the <code>age</code> column, compute mean, median, and KNN imputation (<code>KNNImputer(n_neighbors=5)</code>). Compare distributions with a histogram.',
    hint: 'KNN imputation requires all numeric input — drop or label-encode other columns first.' },
  { difficulty: 'Medium', title: 'MNAR detection',
    body: 'Is missingness related to other features? Create a binary column <code>age_missing = df["age"].isna()</code>. Check if it correlates with <code>survived</code>, <code>pclass</code>, <code>fare</code>. If yes, missingness is NOT random — mean imputation will bias the model.',
    hint: 'Use <code>pd.crosstab</code> or <code>df.groupby("age_missing").mean()</code>.' },
  { difficulty: 'Harder', title: 'Iterative imputation vs. simple',
    body: 'On California Housing, introduce 20% missingness in <code>median_income</code>. Compare <code>SimpleImputer(strategy="mean")</code> vs <code>IterativeImputer()</code> by training an XGBoost regressor on each and measuring test RMSE. Report the difference.',
    hint: '<code>from sklearn.experimental import enable_iterative_imputer</code> first (required import).' }
]));

append('p1-missing', project({
  title: 'Imputation strategy selector',
  goal: 'Decide imputation per column based on data characteristics, not one-size-fits-all',
  time: '45 min',
  dataset: 'Titanic or Ames Housing',
  intro: 'One-size imputation is lazy. Different columns need different strategies.',
  steps: [
    { title: 'Classify each column',
      body: 'For every column with missing data, note: dtype (numeric vs categorical), % missing, and whether it looks MAR vs MNAR (correlation with target).' },
    { title: 'Decision table',
      body: `Build a dict of column → strategy:
<ul>
<li>Numeric, &lt;5% missing → median</li>
<li>Numeric, 5-30% missing, MAR → IterativeImputer or KNN</li>
<li>Numeric, &gt;30% missing → drop column OR treat "missing" as a signal (add <code>_was_missing</code> flag, then impute)</li>
<li>Categorical → most_frequent, or a literal "Unknown" category</li>
</ul>` },
    { title: 'Build a ColumnTransformer',
      body: py(`from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer, KNNImputer

numeric_simple = ['fare']
numeric_knn = ['age']
categorical = ['embarked', 'deck']

preprocessor = ColumnTransformer([
    ('num_simple', SimpleImputer(strategy='median'), numeric_simple),
    ('num_knn', KNNImputer(n_neighbors=5), numeric_knn),
    ('cat', SimpleImputer(strategy='most_frequent'), categorical),
])`) },
    { title: 'Flag columns before imputing',
      body: 'For high-missing columns, add a binary flag column BEFORE imputation so the model can learn "the fact that this was missing was meaningful."' },
    { title: 'Evaluate end-to-end',
      body: 'Wrap imputation + model in a Pipeline. Use 5-fold CV to compare: (a) naive mean imputation everywhere, (b) your per-column strategy. Report the accuracy delta.' }
  ],
  extension: 'Extend with multiple imputation: use <code>IterativeImputer(sample_posterior=True)</code> with different <code>random_state</code> values, train models on each, average predictions. This captures imputation uncertainty.'
}));

append('p1-duplicates', exercises([
  { difficulty: 'Quick', title: 'Exact vs fuzzy duplicates',
    body: 'Create a small DataFrame with 3 rows where 2 are exact dups and 1 has a typo ("Alice" vs "alice"). Use <code>df.duplicated()</code> and then lowercase all strings and re-check.',
    hint: 'Apply <code>df.select_dtypes("object").apply(lambda x: x.str.lower())</code> before checking duplicates.' },
  { difficulty: 'Medium', title: 'Subset duplicates',
    body: 'On Titanic, count duplicates when considering only <code>[name, ticket]</code>. These are likely family members. Create a <code>family_group_id</code> feature from this.',
    hint: '<code>df.groupby(["name", "ticket"]).ngroup()</code>.' }
]));

append('p1-duplicates', project({
  title: 'Deduplicate a messy user record dataset',
  goal: 'Detect and merge near-duplicate records despite typos, case differences, and formatting',
  time: '30-45 min',
  dataset: 'Synthesize your own: create 1000 fake records with ~10% near-duplicates',
  intro: 'Critical for CRMs, mailing lists, and any customer data system.',
  steps: [
    { title: 'Generate synthetic data',
      body: py(`from faker import Faker  # pip install faker
import pandas as pd, random

fake = Faker()
records = []
for _ in range(900):
    records.append({
        'name': fake.name(),
        'email': fake.email(),
        'phone': fake.phone_number(),
    })
# Introduce near-duplicates (~10%)
for _ in range(100):
    base = random.choice(records)
    records.append({
        'name': base['name'].upper(),  # case difference
        'email': base['email'].replace('@', ' @ '),  # formatting
        'phone': base['phone'],
    })
df = pd.DataFrame(records)`) },
    { title: 'Normalize',
      body: 'Lowercase names and emails; strip whitespace; normalize phone to digits only (<code>re.sub(r"\\D", "", phone)</code>).' },
    { title: 'Exact-match dedup on normalized fields',
      body: '<code>df.drop_duplicates(subset=["name_norm", "email_norm"])</code>. Report count before/after.' },
    { title: 'Fuzzy match on remaining',
      body: `Use <code>rapidfuzz</code> (faster than fuzzywuzzy) to find pairs with >85% name similarity. ${py(`from rapidfuzz import fuzz, process
# For each name, find top match in the rest
for idx, name in df['name_norm'].items():
    matches = process.extract(name, df['name_norm'], limit=3, scorer=fuzz.ratio)
    # matches above threshold are likely dups`)}` },
    { title: 'Merge records',
      body: 'For each group of duplicates, keep the most complete row (fewest nulls). Or merge: take non-null values from all rows in the group.' }
  ],
  extension: 'Apply this to your actual Hinge/dating matches CSV export (if you have one) to find accidentally-duplicated profiles across apps.'
}));

append('p1-encoding', exercises([
  { difficulty: 'Quick', title: 'One-hot vs label encoding',
    body: 'On Titanic, encode <code>embarked</code> with (a) <code>LabelEncoder</code>, (b) <code>OneHotEncoder</code>, (c) <code>pd.get_dummies</code>. Compare the shape and meaning.',
    hint: 'LabelEncoder gives 0/1/2 — implies Q > C > S which is false. OneHot gives 3 columns of 0/1.' },
  { difficulty: 'Medium', title: 'Target encoding pitfall',
    body: 'Implement target encoding for <code>embarked</code> → mean survival rate. Train a model. Now use the <em>proper</em> smoothed/out-of-fold target encoding from <code>category_encoders</code>. Compare CV scores.',
    hint: 'Naive target encoding leaks the target; <code>category_encoders.TargetEncoder</code> does proper OOF.' }
]));

append('p1-encoding', project({
  title: 'Encoding strategy for high-cardinality categoricals',
  goal: 'Handle a feature with 100+ categories without exploding dimensionality',
  time: '40 min',
  dataset: 'Kaggle\'s Amazon Employee Access Challenge (8 high-cardinality categorical features)',
  steps: [
    { title: 'Count cardinality',
      body: 'For each column, report unique count. Flag columns with >50 categories — one-hot will explode to thousands of features.' },
    { title: 'Try frequency encoding',
      body: 'Replace each category with its training-set frequency: <code>df["col"].map(df["col"].value_counts(normalize=True))</code>. Train XGBoost, record CV AUC.' },
    { title: 'Try target encoding (properly)',
      body: py(`from category_encoders import TargetEncoder
te = TargetEncoder(cols=['col1', 'col2'], smoothing=10.0)
X_train_enc = te.fit_transform(X_train, y_train)
X_test_enc = te.transform(X_test)`) },
    { title: 'Try CatBoost encoding',
      body: 'CatBoost has built-in ordered target encoding — no leakage risk. Use <code>CatBoostClassifier(cat_features=cat_cols)</code> and skip encoding entirely.' },
    { title: 'Compare all four approaches',
      body: 'CV AUC for: (a) one-hot, (b) frequency, (c) target-encoded + XGBoost, (d) CatBoost native. Report which wins and by how much.' }
  ],
  extension: 'Add a "category collision" test — randomly swap 5% of category labels and see which encoding is most robust to noisy labels.'
}));

append('p1-scaling', exercises([
  { difficulty: 'Quick', title: 'Fit-transform on training only',
    body: 'On California Housing, fit a <code>StandardScaler</code> on <code>X_train</code> only. Apply the same scaler to <code>X_test</code>. Print <code>scaler.mean_</code> and explain why you don\'t refit on test.',
    hint: 'Refitting on test causes data leakage — test scaling should use training statistics only.' },
  { difficulty: 'Medium', title: 'RobustScaler on outlier-heavy data',
    body: 'Inject a few massive outliers into a dataset, then compare <code>StandardScaler</code> vs <code>RobustScaler</code>. Plot the scaled distributions. Train a linear model and compare test MSE.',
    hint: '<code>RobustScaler</code> uses median and IQR, so outliers don\'t dominate the scaling.' }
]));

append('p1-scaling', project({
  title: 'Per-feature scaling strategy',
  goal: 'Choose the right scaler per feature instead of applying one globally',
  time: '30 min',
  dataset: 'California Housing',
  steps: [
    { title: 'Inspect distributions',
      body: 'Histogram each numeric feature. Flag features that are: (a) roughly normal, (b) heavy-tailed/skewed, (c) bounded (e.g., 0-1 ratio).' },
    { title: 'Match scaler to distribution',
      body: 'Normal → StandardScaler. Heavy-tailed → log1p + StandardScaler, or RobustScaler. Bounded → MinMaxScaler (preserves 0 and 1).' },
    { title: 'Build ColumnTransformer',
      body: py(`from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, RobustScaler, FunctionTransformer
import numpy as np

log_robust = Pipeline([('log', FunctionTransformer(np.log1p)), ('scale', RobustScaler())])

preprocessor = ColumnTransformer([
    ('std', StandardScaler(), ['Latitude', 'Longitude']),
    ('robust', RobustScaler(), ['AveOccup']),
    ('log_robust', log_robust, ['Population', 'MedInc']),
])`) },
    { title: 'Benchmark',
      body: 'Fit a linear regression and SVR on: (a) naive StandardScaler, (b) your per-feature approach. Compare test MSE.' }
  ],
  extension: 'Add <code>PowerTransformer(method="yeo-johnson")</code> as an alternative for skewed features. Often beats log1p.'
}));

append('p1-outliers', exercises([
  { difficulty: 'Quick', title: 'Z-score vs IQR',
    body: 'On California Housing\'s <code>AveOccup</code> column, detect outliers using (a) z-score > 3, (b) IQR × 1.5 rule. How many rows differ between the two?',
    hint: '<code>z = (x - x.mean()) / x.std()</code>; <code>q1, q3 = x.quantile([0.25, 0.75])</code>.' },
  { difficulty: 'Medium', title: 'IsolationForest for multivariate',
    body: 'Use <code>IsolationForest(contamination=0.05)</code> on the full feature set. Drop the 5% flagged outliers and compare model performance vs keeping them.',
    hint: 'Multivariate outliers are rows weird in combination, even if each individual value looks fine.' }
]));

append('p1-outliers', project({
  title: 'Outlier triage for a regression problem',
  goal: 'Detect, investigate, and decide per-outlier whether to drop, cap, or keep',
  time: '45 min',
  dataset: 'California Housing',
  intro: 'Outlier removal is a judgment call, not a mechanical step. Dropping real but rare cases biases your model.',
  steps: [
    { title: 'Visual inspection',
      body: 'Boxplot every numeric feature. Scatter the top 3 suspicious features against the target. Extreme points aren\'t automatically outliers — they might be the signal.' },
    { title: 'Flag, don\'t drop',
      body: py(`from sklearn.ensemble import IsolationForest
iso = IsolationForest(contamination=0.03, random_state=42)
df['outlier_flag'] = iso.fit_predict(df[numeric_cols]) == -1`) },
    { title: 'Investigate flagged rows',
      body: 'Look at 5-10 flagged rows manually. Ask: is this a data entry error, a rare but real case, or a different population entirely?' },
    { title: 'Three strategies, compare',
      body: '(a) Keep all — baseline. (b) Drop flagged rows. (c) Winsorize (clip to 1st and 99th percentile). Train XGBoost on each. Report RMSE.' },
    { title: 'Document decision',
      body: 'Write a brief justification in your notebook. "Dropped X rows flagged by IsolationForest because they were &lt;condition&gt;." This is what makes a model defensible in a regulated setting — exactly what Lockheed audits care about.' }
  ],
  extension: 'Try <code>LocalOutlierFactor</code> (density-based) — works better when outliers are clustered.'
}));

append('p1-engineering', exercises([
  { difficulty: 'Quick', title: 'Interaction features',
    body: 'On Titanic, create <code>family_size = sibsp + parch + 1</code> and <code>is_alone = (family_size == 1)</code>. Check if either has stronger correlation with survival than the originals.',
    hint: '<code>df[["family_size", "is_alone", "survived"]].corr()</code>.' },
  { difficulty: 'Medium', title: 'Date feature extraction',
    body: 'Given a <code>transaction_date</code> column, extract: year, month, day-of-week, is_weekend, is_month_end, day-of-year. Measure their individual feature importance in a tree model.',
    hint: '<code>df["date"].dt.dayofweek</code>, <code>.dt.is_month_end</code>, etc.' },
  { difficulty: 'Harder', title: 'Binning as a feature',
    body: 'Bin <code>age</code> in Titanic into quartiles using <code>pd.qcut</code>. Train two models: one with continuous age, one with binned age. Compare AUC.',
    hint: 'Sometimes binning helps tree models less but linear models more, because binning introduces non-linearity.' }
]));

append('p1-engineering', project({
  title: 'Engineer features for your Lockheed predictive-maintenance problem',
  goal: 'Transform raw sensor readings into a feature-rich dataset',
  time: '60-90 min',
  dataset: 'NASA C-MAPSS (FD001)',
  intro: 'This is exactly the kind of feature engineering a defense ML role expects you to do. Portfolio-grade.',
  steps: [
    { title: 'Load and understand',
      body: 'Load <code>train_FD001.txt</code>. Columns are unit_id, cycle, 3 operational settings, and 21 sensor readings. Each row is one cycle of one engine.' },
    { title: 'Compute Remaining Useful Life (RUL)',
      body: py(`# For each engine, max cycle minus current cycle
max_cycles = df.groupby('unit_id')['cycle'].max()
df['RUL'] = df['unit_id'].map(max_cycles) - df['cycle']
# Clip to 125 (standard C-MAPSS trick)
df['RUL'] = df['RUL'].clip(upper=125)`) },
    { title: 'Rolling statistics per engine',
      body: py(`sensor_cols = [f'sensor_{i}' for i in range(1, 22)]
for col in sensor_cols:
    df[f'{col}_roll_mean_5'] = df.groupby('unit_id')[col].transform(lambda s: s.rolling(5, min_periods=1).mean())
    df[f'{col}_roll_std_5'] = df.groupby('unit_id')[col].transform(lambda s: s.rolling(5, min_periods=1).std())`) },
    { title: 'Degradation features',
      body: 'For each sensor, subtract the early-life mean (first 10 cycles per engine) from current value. This captures "how far has this sensor drifted from healthy baseline?" — a physically meaningful feature.' },
    { title: 'Drop dead sensors',
      body: 'Several C-MAPSS sensors are constant (zero variance). <code>df.loc[:, df.std() > 0.01]</code>. Saves tree models from splitting on noise.' },
    { title: 'Train baseline',
      body: 'Split by engine (GroupKFold on unit_id). Train XGBoost regressing RUL. Compare: raw features only vs engineered features. Expect 15-30% MAE reduction.' }
  ],
  extension: 'Add PCA of the sensor matrix as 3 extra features. Captures joint sensor drift patterns that individual sensor stats miss.'
}));

append('p1-split', exercises([
  { difficulty: 'Quick', title: 'Stratified split for imbalanced data',
    body: 'On a synthetic dataset with 95% negatives, compare <code>train_test_split(stratify=y)</code> vs without. Print the class ratio in train and test for both.',
    hint: 'Without stratify, test set ratio can drift significantly, especially for small datasets.' },
  { difficulty: 'Medium', title: 'Time-based split',
    body: 'On a time series, naive random split causes leakage — you train on the future to predict the past. Implement a simple time-based split: last 20% of dates go to test.',
    hint: '<code>cutoff = df["date"].quantile(0.8)</code> then mask.' }
]));

append('p1-split', project({
  title: 'Proper train/val/test split for grouped data',
  goal: 'Avoid leakage when rows within a group are correlated',
  time: '30 min',
  dataset: 'C-MAPSS or any dataset where you have multiple rows per entity (users, patients, machines)',
  steps: [
    { title: 'Identify the group column',
      body: 'In C-MAPSS, it\'s <code>unit_id</code> — all rows for engine 1 must stay together. Otherwise your model sees "some cycles" of engine 1 in training and "other cycles" in test → leakage.' },
    { title: 'GroupShuffleSplit',
      body: py(`from sklearn.model_selection import GroupShuffleSplit

gss = GroupShuffleSplit(n_splits=1, test_size=0.2, random_state=42)
train_idx, test_idx = next(gss.split(X, y, groups=df['unit_id']))`) },
    { title: 'Verify no leakage',
      body: 'Assert the intersection of unit_ids in train and test is empty: <code>assert set(df.loc[train_idx, "unit_id"]) & set(df.loc[test_idx, "unit_id"]) == set()</code>.' },
    { title: 'Compare to naive split',
      body: 'Train two models: one with GroupSplit, one with plain <code>train_test_split</code>. Evaluate both on the same GroupSplit test set. The naive-split model will show unrealistically high performance.' },
    { title: 'Apply to K-fold',
      body: 'For cross-validation, use <code>GroupKFold(n_splits=5)</code> with <code>groups=df["unit_id"]</code>. This is the industry standard for medical, industrial, and user-behavior data.' }
  ],
  extension: 'Combine with time-based: <code>GroupTimeSeriesSplit</code> (from sktime) for rolling-origin CV on grouped time series.'
}));

append('p1-selection', exercises([
  { difficulty: 'Quick', title: 'Variance threshold',
    body: 'Use <code>VarianceThreshold(threshold=0.01)</code> to drop near-constant features. On a dataset of your choice, report the number of features dropped.',
    hint: 'Useful first pass — cheap and removes garbage before more expensive selection.' },
  { difficulty: 'Medium', title: 'Recursive Feature Elimination',
    body: 'Use <code>RFECV(estimator=LogisticRegression(), cv=5)</code> on Breast Cancer. Plot CV score vs number of features. Pick the elbow.',
    hint: 'RFE iteratively removes the weakest feature based on coefficient magnitude.' },
  { difficulty: 'Harder', title: 'Boruta (all-relevant)',
    body: 'Install <code>boruta</code> and run all-relevant feature selection on your dataset. Boruta keeps every feature that outperforms random shadow features — use when you want ALL useful features, not the minimum set.',
    hint: '<code>pip install boruta</code>; different from RFE which finds the minimal set.' }
]));

append('p1-selection', project({
  title: 'Three-way feature selection showdown',
  goal: 'Compare filter, wrapper, and embedded selection on the same problem',
  time: '45 min',
  dataset: 'Breast Cancer Wisconsin (30 features, easy to reason about)',
  steps: [
    { title: 'Baseline — use all features',
      body: 'Train LogisticRegression on all 30 features. Record CV AUC.' },
    { title: 'Filter: mutual information',
      body: py(`from sklearn.feature_selection import SelectKBest, mutual_info_classif
selector = SelectKBest(mutual_info_classif, k=10)
X_filt = selector.fit_transform(X, y)`) },
    { title: 'Wrapper: RFE',
      body: '<code>RFECV(LogisticRegression(), cv=5, min_features_to_select=5)</code>. Let it pick the best number.' },
    { title: 'Embedded: Lasso',
      body: '<code>LassoCV().fit(X_scaled, y)</code> then keep features where <code>coef_ != 0</code>. Automatic selection during training.' },
    { title: 'Compare',
      body: 'For each method: (a) number of features kept, (b) CV AUC with selected features, (c) overlap of selected features. Which method picks the most robust set?' }
  ],
  extension: 'Add SHAP-based selection: train XGBoost, compute mean |SHAP| per feature, keep top k. Often beats both RFE and Lasso on real data.'
}));

append('p1-pipeline', exercises([
  { difficulty: 'Quick', title: 'Pipeline vs manual preprocessing',
    body: 'Take the Titanic preprocessing steps you\'ve written so far and package them into a <code>Pipeline</code>. Fit on train, score on test with a single <code>pipe.score(X_test, y_test)</code>.',
    hint: 'All steps except the final must have <code>fit_transform</code>; final has <code>fit_predict</code>.' },
  { difficulty: 'Medium', title: 'Detect leakage',
    body: 'Deliberately break it: fit a <code>StandardScaler</code> on the FULL dataset (train+test), then split. Show that your "CV score" becomes optimistically biased. Then fix it by moving scaling INSIDE the pipeline.',
    hint: 'Leakage is subtle — sklearn\'s Pipeline prevents this by design if used correctly.' }
]));

append('p1-pipeline', project({
  title: 'Production-ready preprocessing pipeline',
  goal: 'Build a single pickled artifact that reproduces exactly the same preprocessing in production',
  time: '60 min',
  dataset: 'Titanic',
  intro: 'This is the pattern you\'ll use in every real ML system — train-time and serve-time preprocessing must be identical.',
  steps: [
    { title: 'Define column groups',
      body: py(`numeric_features = ['age', 'fare']
categorical_features = ['embarked', 'sex', 'pclass']
passthrough_features = ['sibsp', 'parch']`) },
    { title: 'Build column transformer',
      body: py(`from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.pipeline import Pipeline

numeric_pipe = Pipeline([
    ('imputer', SimpleImputer(strategy='median')),
    ('scaler', StandardScaler()),
])
categorical_pipe = Pipeline([
    ('imputer', SimpleImputer(strategy='most_frequent')),
    ('onehot', OneHotEncoder(handle_unknown='ignore')),
])
preprocessor = ColumnTransformer([
    ('num', numeric_pipe, numeric_features),
    ('cat', categorical_pipe, categorical_features),
], remainder='passthrough')`) },
    { title: 'Full pipeline with model',
      body: py(`from sklearn.ensemble import RandomForestClassifier

pipe = Pipeline([
    ('preprocess', preprocessor),
    ('classifier', RandomForestClassifier(n_estimators=100, random_state=42)),
])
pipe.fit(X_train, y_train)`) },
    { title: 'Save the artifact',
      body: py(`import joblib
joblib.dump(pipe, 'titanic_pipeline.joblib')
# This ONE file contains preprocessing + model, ready to ship`) },
    { title: 'Simulate production inference',
      body: 'Write a function <code>predict(raw_dict)</code> that takes a raw dict, turns it into a DataFrame, loads the pipeline, and returns a prediction. This is what a FastAPI endpoint would call.' }
  ],
  extension: 'Add <code>GridSearchCV</code> wrapping the whole pipeline — tune both preprocessing (e.g., imputation strategy) and model hyperparameters together.'
}));

append('p1-imbalanced', exercises([
  { difficulty: 'Quick', title: 'class_weight vs SMOTE',
    body: 'On a 95:5 imbalanced dataset, compare <code>LogisticRegression(class_weight="balanced")</code> vs SMOTE oversampling. Report F1 on the minority class for both.',
    hint: 'class_weight reweights loss; SMOTE creates synthetic minority points. Different failure modes.' },
  { difficulty: 'Medium', title: 'Threshold tuning',
    body: 'On your imbalanced classifier, plot precision-recall curve. Pick the threshold that maximizes F1. Compare to the default 0.5 threshold.',
    hint: '<code>from sklearn.metrics import precision_recall_curve</code> then pick argmax of F1.' },
  { difficulty: 'Harder', title: 'Cost-sensitive evaluation',
    body: 'Define a business cost function: false negative = $10, false positive = $1. Pick the threshold minimizing total cost on a validation set.' }
]));

append('p1-imbalanced', project({
  title: 'Imbalanced classification: three strategies',
  goal: 'Find which strategy works for a realistically imbalanced problem',
  time: '45 min',
  dataset: 'Credit Card Fraud (Kaggle) — 0.17% fraud rate',
  intro: 'Your FairWrench "bad estimate" detection is likely imbalanced. This project covers the playbook.',
  steps: [
    { title: 'Baseline with no special handling',
      body: 'Train LogisticRegression. Observe high accuracy (~99.8%) but zero recall on fraud. Baseline fails spectacularly on imbalanced data.' },
    { title: 'Strategy A — class_weight',
      body: '<code>LogisticRegression(class_weight="balanced")</code>. Cheap, built-in, often surprisingly strong.' },
    { title: 'Strategy B — SMOTE',
      body: py(`from imblearn.over_sampling import SMOTE
from imblearn.pipeline import Pipeline as ImbPipeline

pipe = ImbPipeline([
    ('scale', StandardScaler()),
    ('smote', SMOTE(random_state=42)),
    ('clf', LogisticRegression()),
])`) },
    { title: 'Strategy C — XGBoost with scale_pos_weight',
      body: '<code>scale_pos_weight = neg_count / pos_count</code>. Built-in class balancing, no data augmentation needed.' },
    { title: 'Evaluate with the RIGHT metrics',
      body: 'Accuracy is useless. Report: precision, recall, F1, ROC AUC, and PR AUC. For rare-event problems, PR AUC is more informative than ROC AUC.' },
    { title: 'Threshold tuning',
      body: 'Pick the best strategy; now tune its decision threshold using cost-sensitive PR curve. In fraud, FN costs 10× more than FP — threshold should be lower than 0.5.' }
  ],
  extension: 'Try the hybrid <code>SMOTEENN</code> (SMOTE oversampling + Edited Nearest Neighbors undersampling) — sometimes outperforms either alone.'
}));

// ============================================================
// PART 2 — ESSENTIAL MATH
// ============================================================

append('p2-linalg', exercises([
  { difficulty: 'Quick', title: 'Implement dot product three ways',
    body: 'Compute dot product of two 1000-dim vectors using: (a) Python loop, (b) NumPy <code>@</code>, (c) NumPy <code>np.dot</code>. Time each. Observe the ~100× speedup from vectorization.',
    hint: 'Use <code>%timeit</code> in Jupyter.' },
  { difficulty: 'Medium', title: 'PCA from scratch',
    body: 'Compute PCA manually: center data, compute covariance matrix, eigendecompose, project onto top-2 eigenvectors. Compare to <code>sklearn.decomposition.PCA</code> output.',
    hint: '<code>np.linalg.eig(cov)</code> returns eigenvalues and eigenvectors; sort by eigenvalue descending.' },
  { difficulty: 'Harder', title: 'Solve linear regression with normal equation',
    body: 'Implement <code>w = (X^T X)^(-1) X^T y</code> using only numpy. Compare coefficients to <code>LinearRegression().coef_</code>. Discuss why we usually use gradient descent instead.',
    hint: 'Normal equation is O(n³) in features — prohibitive for large feature counts. Gradient descent is O(n) per step.' }
]));

append('p2-linalg', project({
  title: 'Image compression via SVD',
  goal: 'Demonstrate dimensionality reduction visually by compressing an image with truncated SVD',
  time: '30-45 min',
  dataset: 'Any image (grayscale works best)',
  intro: 'Makes linear algebra concrete — you literally see information preserved across different rank approximations.',
  steps: [
    { title: 'Load image as matrix',
      body: py(`from PIL import Image
import numpy as np

img = Image.open('photo.jpg').convert('L')  # grayscale
A = np.array(img, dtype=float)
print(A.shape)  # e.g., (600, 800)`) },
    { title: 'Compute SVD',
      body: py(`U, S, Vt = np.linalg.svd(A, full_matrices=False)
print(U.shape, S.shape, Vt.shape)
# S holds singular values in descending order`) },
    { title: 'Reconstruct with rank-k approximation',
      body: py(`def reconstruct(U, S, Vt, k):
    return U[:, :k] @ np.diag(S[:k]) @ Vt[:k, :]

for k in [5, 20, 50, 100]:
    approx = reconstruct(U, S, Vt, k)
    Image.fromarray(approx.clip(0, 255).astype(np.uint8)).save(f'rank_{k}.png')`) },
    { title: 'Measure compression',
      body: 'Original: <code>m × n</code> values. Rank-k: <code>m·k + k + k·n</code> values. Report compression ratio for each k.' },
    { title: 'Plot energy retained',
      body: '<code>cumulative_energy = np.cumsum(S**2) / np.sum(S**2)</code>. Plot. You\'ll see most energy is in the first 20-50 singular values — that\'s why compression works.' }
  ],
  extension: 'Apply to a color image (SVD each channel independently) or to a Fashion-MNIST image batch — shows why this principle underlies PCA and many DL techniques.'
}));

append('p2-calculus', exercises([
  { difficulty: 'Quick', title: 'Numerical gradient',
    body: 'Define <code>f(x) = x^2 + 3x + 1</code>. Compute its derivative at x=5 numerically (central difference) and analytically (2x + 3). Compare.',
    hint: 'Central: <code>(f(x+h) - f(x-h)) / (2h)</code> with <code>h=1e-5</code>.' },
  { difficulty: 'Medium', title: 'Gradient descent by hand',
    body: 'Minimize <code>f(x, y) = x^2 + 2y^2</code> starting from (5, 5). Use <code>lr=0.1</code>. Show the trajectory converges to (0, 0). Plot the path on a contour of <code>f</code>.' },
    { difficulty: 'Harder', title: 'PyTorch autograd for a custom function',
      body: 'Use PyTorch to compute the gradient of <code>f(x) = sin(x) * exp(-x/5)</code> at x=3. Compare to the hand-derived derivative.',
      hint: '<code>x = torch.tensor(3.0, requires_grad=True); y = torch.sin(x) * torch.exp(-x/5); y.backward(); print(x.grad)</code>.' }
]));

append('p2-calculus', project({
  title: 'Implement gradient descent for linear regression',
  goal: 'Derive, implement, and compare hand-rolled gradient descent with sklearn',
  time: '45 min',
  dataset: 'California Housing or synthetic y = 2x + 3 + noise',
  steps: [
    { title: 'Synthesize data',
      body: py(`np.random.seed(42)
X = np.random.rand(100, 1) * 10
y = 2 * X.flatten() + 3 + np.random.randn(100)`) },
    { title: 'Write the loss',
      body: 'MSE: <code>L(w, b) = (1/n) Σ (y_i - (w·x_i + b))^2</code>.' },
    { title: 'Derive gradients',
      body: '<code>dL/dw = -(2/n) Σ x_i (y_i - (w·x_i + b))</code>. Similarly for <code>b</code>.' },
    { title: 'Run GD',
      body: py(`w, b = 0.0, 0.0
lr = 0.01
for step in range(1000):
    y_pred = w * X.flatten() + b
    dw = -(2/len(X)) * (X.flatten() * (y - y_pred)).sum()
    db = -(2/len(X)) * (y - y_pred).sum()
    w -= lr * dw
    b -= lr * db
    if step % 100 == 0: print(f'step {step}: loss={((y - y_pred)**2).mean():.4f}')`) },
    { title: 'Compare to sklearn',
      body: '<code>LinearRegression().fit(X, y)</code> should give <code>coef_ ≈ 2.0</code>, <code>intercept_ ≈ 3.0</code>. Your GD should match within ~1%.' },
    { title: 'Experiment with lr',
      body: 'Try <code>lr=0.001</code> (slow), <code>lr=0.1</code> (fast), <code>lr=1.0</code> (diverges). Plot loss vs step for each.' }
  ],
  extension: 'Add momentum: <code>v = 0.9 * v - lr * grad; w += v</code>. Observe convergence speedup.'
}));

append('p2-stats', exercises([
  { difficulty: 'Quick', title: 'Central Limit Theorem',
    body: 'Sample 1000 means, each from a sample of size 30 from an exponential distribution. Histogram the means. Observe the normal shape despite the source distribution being skewed.',
    hint: '<code>np.mean(np.random.exponential(size=30))</code> inside a list comp.' },
  { difficulty: 'Medium', title: 'Two-sample t-test',
    body: 'Generate two samples from normal distributions with different means. Run <code>scipy.stats.ttest_ind</code>. Interpret the p-value. Then repeat with the same mean — should get high p-value.',
    hint: 'p &lt; 0.05 → reject null of equal means.' },
  { difficulty: 'Harder', title: 'Bootstrap confidence interval',
    body: 'Compute a 95% bootstrap CI for the median of any dataset. Resample 10,000 times with replacement, take the 2.5th and 97.5th percentiles of the resampled medians.',
    hint: 'Non-parametric alternative to assuming normality. Works for any statistic.' }
]));

append('p2-stats', project({
  title: 'A/B test a "model improvement"',
  goal: 'Rigorously decide if a model change is a real improvement, not noise',
  time: '30-45 min',
  dataset: 'Any binary classification task',
  intro: 'Every ML engineer needs this — avoids shipping a "+0.3% AUC" that was actually noise.',
  steps: [
    { title: 'Set up two models',
      body: 'Model A = LogisticRegression. Model B = RandomForest. Same train/test split.' },
    { title: 'Bootstrap AUC',
      body: py(`from sklearn.metrics import roc_auc_score
import numpy as np

def bootstrap_auc(y_true, y_pred, n=1000):
    scores = []
    n_samples = len(y_true)
    for _ in range(n):
        idx = np.random.choice(n_samples, n_samples, replace=True)
        scores.append(roc_auc_score(y_true[idx], y_pred[idx]))
    return np.array(scores)

auc_A = bootstrap_auc(y_test, model_A.predict_proba(X_test)[:, 1])
auc_B = bootstrap_auc(y_test, model_B.predict_proba(X_test)[:, 1])`) },
    { title: 'Compute 95% CI for each',
      body: '<code>np.percentile(auc_A, [2.5, 97.5])</code>. Do the intervals overlap? If yes, the "improvement" might not be real.' },
    { title: 'Paired bootstrap',
      body: 'More powerful: resample once, compute AUC_B - AUC_A on the same resample. If 95% CI of the difference excludes 0, the difference is statistically significant.' },
    { title: 'Report',
      body: 'Write 3-4 sentences: point estimate, 95% CI, and a verdict on whether the improvement is meaningful. Practice writing this precisely.' }
  ],
  extension: 'Apply to your XGBoost tuning — is your "best" model actually different from the runner-up, or within noise?'
}));

append('p2-bias-variance', exercises([
  { difficulty: 'Quick', title: 'Plot underfitting vs overfitting',
    body: 'Fit polynomial regression of degrees 1, 3, 10, 20 on a small noisy dataset. Plot each fit. Observe: degree 1 underfits, degree 20 overfits.' },
  { difficulty: 'Medium', title: 'Bias-variance decomposition empirically',
    body: 'For a regression problem, generate 100 different training sets (bootstrap). Train a model on each. Measure: mean prediction (bias² component) and variance of predictions at each test point.',
    hint: 'High-variance models (deep trees, high-degree poly) predict wildly different things across bootstrap samples.' }
]));

append('p2-bias-variance', project({
  title: 'Demonstrate bias-variance trade-off with a single chart',
  goal: 'Produce the canonical "U-shaped" test error plot',
  time: '30 min',
  dataset: 'Synthetic sinusoidal data',
  steps: [
    { title: 'Generate noisy data',
      body: py(`np.random.seed(0)
X = np.sort(np.random.uniform(0, 1, 50))
y = np.sin(2 * np.pi * X) + np.random.normal(0, 0.2, 50)`) },
    { title: 'Fit polynomial regressions of increasing degree',
      body: 'For degree in 1 to 15, fit <code>PolynomialFeatures(degree) + LinearRegression</code>. Record training MSE and test MSE (hold out 20%).' },
    { title: 'Plot',
      body: 'X-axis: degree. Y-axis: MSE. Two lines: train, test. You\'ll see train MSE monotonically decrease and test MSE form a U-shape.' },
    { title: 'Mark the sweet spot',
      body: 'The test MSE minimum is your optimal complexity. For this problem, usually degree 3-5.' },
    { title: 'Add regularization',
      body: 'Redo with <code>Ridge(alpha=0.1)</code> instead of plain linear regression. Observe: high-degree models no longer overfit as catastrophically — that\'s regularization trading variance for a tiny bit of bias.' }
  ],
  extension: 'Repeat with different noise levels. At high noise, the sweet spot shifts to lower complexity — showing why data quality changes the optimal model.'
}));

append('p2-metrics', exercises([
  { difficulty: 'Quick', title: 'Precision/recall/F1 by hand',
    body: 'Given TP=80, FP=20, FN=30, TN=870, compute precision, recall, F1 by hand. Verify against <code>sklearn.metrics</code>.',
    hint: 'precision = TP/(TP+FP); recall = TP/(TP+FN); F1 = 2·P·R/(P+R).' },
  { difficulty: 'Medium', title: 'When accuracy misleads',
    body: 'Construct a confusion matrix with 99% accuracy that is useless. Explain why in a sentence.',
    hint: 'Predict everything as majority class — on a 99:1 dataset, you get 99% accuracy and 0% recall on the minority.' },
  { difficulty: 'Harder', title: 'Multiclass metrics subtleties',
    body: 'For a 3-class problem, compute: micro-F1, macro-F1, weighted-F1. Explain when each is appropriate.',
    hint: 'Macro = unweighted average (treats all classes equally); micro = pool TP/FP/FN globally (favors large classes); weighted = weighted by support.' }
]));

append('p2-metrics', project({
  title: 'Metric selection for a business problem',
  goal: 'Pick the right metric for a specific business question, not a textbook default',
  time: '30 min',
  dataset: 'Any realistic classification problem',
  steps: [
    { title: 'State the business cost',
      body: 'Write out: "False positive costs X; false negative costs Y." For fraud: FN ≈ $1000, FP ≈ $10. For spam: FN = annoying email, FP = critical email deleted (terrible).' },
    { title: 'Pick a metric',
      body: 'If FN &gt;&gt; FP cost → optimize recall (or a weighted F-beta with β &gt; 1). If FP &gt;&gt; FN → precision. If roughly equal → F1. If probabilities matter → Brier score or log loss.' },
    { title: 'Build a custom metric',
      body: py(`def business_cost(y_true, y_pred, fn_cost=1000, fp_cost=10):
    fn = ((y_true == 1) & (y_pred == 0)).sum()
    fp = ((y_true == 0) & (y_pred == 1)).sum()
    return fn * fn_cost + fp * fp_cost`) },
    { title: 'Use it for threshold tuning',
      body: 'Sweep threshold from 0 to 1, compute business cost at each, pick the minimum. Often NOT 0.5.' },
    { title: 'Report',
      body: 'Document the metric choice and threshold in your model card. Don\'t just report AUC — hiring managers at defense companies care if you can reason about deployment tradeoffs.' }
  ],
  extension: 'Build a cost matrix for multiclass; some errors (e.g., predicting "class 1" when actual is "class 3") cost more than others. Use <code>sklearn.metrics.make_scorer</code> to plug into GridSearchCV.'
}));

append('p2-regularization', exercises([
  { difficulty: 'Quick', title: 'Regularization path',
    body: 'Fit Lasso at <code>alpha</code> = [0.001, 0.01, 0.1, 1, 10]. Plot each coefficient as a line across alpha. You\'ll see coefficients shrink to zero one by one.',
    hint: '<code>for a in alphas: Lasso(alpha=a).fit(X, y).coef_</code>, stack into a matrix, plot each column.' },
  { difficulty: 'Medium', title: 'Elastic Net l1_ratio sweep',
    body: 'Fix alpha; vary <code>l1_ratio</code> from 0 (pure Ridge) to 1 (pure Lasso). Count non-zero coefficients at each point. Observe the gradual transition.' },
  { difficulty: 'Harder', title: 'Polynomial + Lasso for feature discovery',
    body: 'Generate data where <code>y = x₁² + 2·x₁·x₂ + noise</code>. Fit <code>PolynomialFeatures(2) + LassoCV</code>. Verify that Lasso picks ONLY <code>x₁²</code> and <code>x₁·x₂</code>, zeroing other polynomial terms.',
    hint: 'If it doesn\'t pick them cleanly, try with more data and tighter noise.' }
]));

append('p2-regularization', project({
  title: 'Regularization for a sparse high-dimensional problem',
  goal: 'Handle p >> n situations with regularization and recover the "true" sparse signal',
  time: '45 min',
  dataset: 'Synthetic sparse regression',
  intro: 'Common in gene expression, text, and signal processing.',
  steps: [
    { title: 'Generate a sparse problem',
      body: py(`np.random.seed(42)
n, p = 100, 500
X = np.random.randn(n, p)
true_coef = np.zeros(p)
true_coef[:10] = np.random.randn(10)  # only 10 true features
y = X @ true_coef + 0.5 * np.random.randn(n)`) },
    { title: 'Try OLS — watch it fail',
      body: 'OLS is undefined when p &gt; n. scikit-learn will solve but return garbage coefficients. Verify.' },
    { title: 'Ridge',
      body: 'Fit <code>RidgeCV()</code>. Observe: it gives stable coefficients, but doesn\'t zero any — every feature still "contributes."' },
    { title: 'Lasso',
      body: 'Fit <code>LassoCV()</code>. Check how many coefficients are exactly zero. Compare the recovered coefficients to <code>true_coef</code>.' },
    { title: 'Evaluate selection quality',
      body: py(`recovered = np.where(lasso.coef_ != 0)[0]
true_features = np.arange(10)
precision = len(set(recovered) & set(true_features)) / len(recovered)
recall = len(set(recovered) & set(true_features)) / len(true_features)
print(f'precision: {precision:.2f}, recall: {recall:.2f}')`) },
    { title: 'Compare to Elastic Net',
      body: '<code>ElasticNetCV(l1_ratio=[0.1, 0.5, 0.7, 0.9, 0.95, 0.99, 1.0])</code>. With correlated features added, Elastic Net beats Lasso at recovering groups.' }
  ],
  extension: 'Implement <code>adaptive Lasso</code> — weight each feature\'s L1 penalty by 1/|initial_coef|. Gives consistent feature selection under weaker assumptions.'
}));

// ============================================================
// PART 7 — EVALUATION & TUNING
// ============================================================

append('p7-cv', exercises([
  { difficulty: 'Quick', title: 'KFold vs StratifiedKFold',
    body: 'On an imbalanced dataset, run 5-fold CV with both. Print class ratios per fold. StratifiedKFold keeps ratios stable; KFold drifts.',
    hint: '<code>for train_idx, val_idx in kf.split(X, y): print(y[val_idx].mean())</code>.' },
  { difficulty: 'Medium', title: 'Nested CV',
    body: 'Implement nested CV: outer loop for performance estimation, inner loop for hyperparameter tuning. Compare to single-level GridSearchCV — single-level gives biased estimates.',
    hint: 'Outer: 5-fold. Inner: 3-fold GridSearch on training portion. Report mean of outer test scores.' },
  { difficulty: 'Harder', title: 'Time series CV',
    body: 'On a time-ordered dataset, use <code>TimeSeriesSplit(n_splits=5)</code>. Plot the fold indices to visualize rolling-origin validation.',
    hint: 'Each fold expands training set; test set is always in the future.' }
]));

append('p7-cv', project({
  title: 'CV strategy audit for your own project',
  goal: 'Verify your CV strategy matches your data and use case',
  time: '30 min',
  dataset: 'Your own — pick C-MAPSS or FairWrench',
  steps: [
    { title: 'Ask three questions',
      body: '(1) Is your data independent or grouped? (2) Is it time-ordered or random? (3) Is your target balanced?' },
    { title: 'Pick the right splitter',
      body: 'Tabular + independent + balanced → KFold. Tabular + imbalanced → StratifiedKFold. Grouped (users, patients, machines) → GroupKFold. Time series → TimeSeriesSplit. Grouped time series → GroupTimeSeriesSplit (from sktime).' },
    { title: 'Run both — naive and correct',
      body: 'Fit the same model with both. Quantify the optimism bias: naive CV score vs correct CV score vs actual holdout score.' },
    { title: 'Document the choice',
      body: 'In your notebook, write one sentence justifying the splitter. "GroupKFold on unit_id because rows from the same engine share sensor drift patterns."' }
  ],
  extension: 'Build a generic <code>validate_cv_strategy(X, y, groups, splitter)</code> utility that prints fold sizes, class ratios per fold, and any detected leakage (same group in train and test).'
}));

append('p7-tuning', exercises([
  { difficulty: 'Quick', title: 'GridSearchCV for XGBoost',
    body: 'Build a small grid (3 values each for <code>max_depth</code>, <code>learning_rate</code>, <code>n_estimators</code>) and run <code>GridSearchCV(cv=5)</code>. Print <code>best_params_</code>.' },
  { difficulty: 'Medium', title: 'RandomizedSearchCV vs Grid',
    body: 'Same hyperparameters but with continuous distributions (<code>scipy.stats.uniform</code>, <code>randint</code>). Run for 50 iterations. Compare best score and wall time to your grid search.',
    hint: 'RandomizedSearch finds ~90% of peak in far fewer fits — faster to iterate.' },
  { difficulty: 'Harder', title: 'Optuna for Bayesian optimization',
    body: 'Install <code>optuna</code>. Define an <code>objective(trial)</code> function that samples hyperparameters and returns a CV score. Run for 50 trials. Compare to RandomizedSearch.',
    hint: '<code>trial.suggest_float(\"lr\", 1e-4, 1e-1, log=True)</code>, <code>trial.suggest_int(\"depth\", 3, 10)</code>.' }
]));

append('p7-tuning', project({
  title: 'Tune XGBoost with Optuna',
  goal: 'Squeeze the last 1-2% from an XGBoost model using Bayesian optimization',
  time: '60 min',
  dataset: 'California Housing or Credit Card Fraud',
  intro: 'Production-grade tuning — much more efficient than grid/random search for expensive models.',
  steps: [
    { title: 'Install and import',
      body: bash('pip install optuna xgboost') },
    { title: 'Define the objective',
      body: py(`import optuna
from xgboost import XGBRegressor
from sklearn.model_selection import cross_val_score

def objective(trial):
    params = {
        'n_estimators': trial.suggest_int('n_estimators', 100, 2000),
        'max_depth': trial.suggest_int('max_depth', 3, 10),
        'learning_rate': trial.suggest_float('learning_rate', 0.005, 0.3, log=True),
        'subsample': trial.suggest_float('subsample', 0.6, 1.0),
        'colsample_bytree': trial.suggest_float('colsample_bytree', 0.6, 1.0),
        'reg_alpha': trial.suggest_float('reg_alpha', 1e-8, 10.0, log=True),
        'reg_lambda': trial.suggest_float('reg_lambda', 1e-8, 10.0, log=True),
    }
    model = XGBRegressor(**params, random_state=42, n_jobs=-1)
    scores = cross_val_score(model, X_train, y_train, cv=5, scoring='neg_mean_squared_error')
    return -scores.mean()`) },
    { title: 'Run the study',
      body: py(`study = optuna.create_study(direction='minimize')
study.optimize(objective, n_trials=50, show_progress_bar=True)
print(study.best_params)
print(f'Best MSE: {study.best_value:.4f}')`) },
    { title: 'Visualize',
      body: py(`optuna.visualization.plot_optimization_history(study).show()
optuna.visualization.plot_param_importances(study).show()
optuna.visualization.plot_parallel_coordinate(study).show()`) },
    { title: 'Retrain with best params',
      body: 'Fit the final model on the full training set with <code>**study.best_params</code>. Evaluate on test.' }
  ],
  extension: 'Add early pruning: <code>pruner=optuna.pruners.MedianPruner()</code>. Cuts off clearly bad trials early, speeding up optimization 2-3×.'
}));

append('p7-curves', exercises([
  { difficulty: 'Quick', title: 'Learning curve',
    body: 'Use <code>sklearn.model_selection.learning_curve</code> to plot train and val score vs training set size. Identify: is your model bottlenecked by data or by capacity?' },
  { difficulty: 'Medium', title: 'Validation curve',
    body: 'Use <code>validation_curve</code> to vary <code>max_depth</code> of a RandomForest from 1 to 30. Plot train and val. Find the sweet spot where val stops improving.' }
]));

append('p7-curves', project({
  title: 'Diagnose a misbehaving model with curves',
  goal: 'Use learning and validation curves to decide: add data, change model, or tune hyperparameters',
  time: '30 min',
  dataset: 'Any — pick a model that\'s plateauing on one of your projects',
  steps: [
    { title: 'Start with learning curve',
      body: py(`from sklearn.model_selection import learning_curve
train_sizes, train_scores, val_scores = learning_curve(
    model, X, y, cv=5, train_sizes=np.linspace(0.1, 1.0, 10),
    scoring='accuracy', n_jobs=-1
)`) },
    { title: 'Interpret',
      body: '<ul><li>Train high, val low, gap large → <strong>high variance</strong> (overfit). Add data, regularize, simplify model.</li><li>Train low, val low, no gap → <strong>high bias</strong> (underfit). More complex model, more features.</li><li>Both high, gap closing → you\'re good.</li><li>Val still rising at full data → collect more data if possible.</li></ul>' },
    { title: 'Validation curve for the chosen fix',
      body: 'If overfit → sweep regularization (alpha, max_depth). If underfit → sweep complexity.' },
    { title: 'Report',
      body: 'Write the diagnosis in one paragraph: "Learning curve shows X; I applied Y; val score went from A to B."' }
  ],
  extension: 'Add a "data efficiency" plot: val score when trained on 10%, 25%, 50%, 100% of available data. Useful for deciding whether labeling more data is worth it.'
}));

append('p7-interpret', exercises([
  { difficulty: 'Quick', title: 'Feature importance',
    body: 'For a RandomForest, compare <code>feature_importances_</code> (impurity-based) with <code>permutation_importance</code>. Where do they disagree?',
    hint: 'Impurity-based is biased toward high-cardinality features; permutation is more reliable.' },
  { difficulty: 'Medium', title: 'SHAP values',
    body: 'Install <code>shap</code>. Compute SHAP values for 100 test examples from an XGBoost model. Plot <code>shap.summary_plot</code> and <code>shap.waterfall_plot</code> for a single example.',
    hint: '<code>explainer = shap.TreeExplainer(model); shap_values = explainer.shap_values(X_test[:100])</code>.' },
  { difficulty: 'Harder', title: 'Partial dependence with interaction',
    body: 'Plot 2D partial dependence for a feature pair using <code>PartialDependenceDisplay.from_estimator</code>. Look for interaction effects (non-additive patterns).' }
]));

append('p7-interpret', project({
  title: 'SHAP-driven model explanation report',
  goal: 'Explain a model\'s predictions with a report defensible to non-technical stakeholders',
  time: '60-90 min',
  dataset: 'C-MAPSS (your Lockheed predictive-maintenance model)',
  intro: 'Defense customers demand interpretability. This is a portfolio-grade artifact.',
  steps: [
    { title: 'Train a solid XGBoost',
      body: 'Should already have this from §3.5 or the predictive-maintenance project.' },
    { title: 'Global explanation',
      body: py(`import shap
explainer = shap.TreeExplainer(model)
shap_values = explainer.shap_values(X_test)

shap.summary_plot(shap_values, X_test, plot_type='bar')  # top features
shap.summary_plot(shap_values, X_test)  # beeswarm — shows distribution of impacts`) },
    { title: 'Local explanation',
      body: 'Pick 3 specific test examples: one where the model is correct, one where it\'s wrong, one edge case. Generate a waterfall plot for each. Write 2-3 sentences about why the model made that prediction.' },
    { title: 'Feature dependence',
      body: '<code>shap.dependence_plot(\"sensor_11\", shap_values, X_test)</code>. Does the feature effect look monotonic? If not, explain what interaction is causing it.' },
    { title: 'Write the report',
      body: 'Markdown or notebook with: model summary, top 5 features with brief business interpretation, 3 example predictions with local explanations, list of caveats (where the model is uncertain, what data shift would break it).' }
  ],
  extension: 'Do counterfactual analysis — for a wrong prediction, find the smallest feature change that would flip it. Libraries: <code>alibi</code> or <code>dice-ml</code>.'
}));

append('p7-calibration', exercises([
  { difficulty: 'Quick', title: 'Calibration plot',
    body: 'Use <code>CalibrationDisplay.from_estimator</code> to plot a calibration curve for your model. Overlay the ideal diagonal.',
    hint: 'If the curve is below the diagonal, the model is overconfident (predicts 0.9 when actual is 0.7).' },
  { difficulty: 'Medium', title: 'Platt scaling vs isotonic',
    body: 'Wrap a RandomForest in <code>CalibratedClassifierCV(method="sigmoid")</code> vs <code>(method="isotonic")</code>. Compare Brier score (lower is better) before and after.',
    hint: 'RF probabilities are notoriously miscalibrated — big Brier drop after calibration.' }
]));

append('p7-calibration', project({
  title: 'Probability calibration for a real classifier',
  goal: 'Fix miscalibrated probabilities so they are usable for decision-making',
  time: '30 min',
  dataset: 'Any classifier where probabilities matter (fraud, medical, risk)',
  steps: [
    { title: 'Train base model',
      body: 'Fit an XGBoost or RandomForest on your dataset. Get probabilities via <code>predict_proba</code>.' },
    { title: 'Measure miscalibration',
      body: py(`from sklearn.metrics import brier_score_loss
from sklearn.calibration import CalibrationDisplay
import matplotlib.pyplot as plt

proba = model.predict_proba(X_test)[:, 1]
print(f'Brier: {brier_score_loss(y_test, proba):.4f}')
CalibrationDisplay.from_predictions(y_test, proba)
plt.show()`) },
    { title: 'Calibrate',
      body: py(`from sklearn.calibration import CalibratedClassifierCV
calibrated = CalibratedClassifierCV(model, method='isotonic', cv='prefit')
calibrated.fit(X_val, y_val)  # IMPORTANT: use a separate val set, not the training set
proba_cal = calibrated.predict_proba(X_test)[:, 1]`) },
    { title: 'Verify improvement',
      body: 'Brier score should drop. Calibration curve should hug the diagonal more closely.' },
    { title: 'Use in a decision',
      body: 'Pick a threshold based on business cost (e.g., "flag any transaction with P(fraud) > 0.4"). With calibrated probabilities, the threshold MEANS something.' }
  ],
  extension: 'Try Venn-Abers calibration (via <code>venn-abers</code> package) — gives calibrated probability intervals instead of point estimates. Useful for high-stakes decisions.'
}));

// ============================================================
// PART 9 — NLP
// ============================================================

append('p9-basics', exercises([
  { difficulty: 'Quick', title: 'Tokenize three ways',
    body: 'Tokenize "The cat sat on the mat!" using: (a) <code>str.split</code>, (b) <code>nltk.word_tokenize</code>, (c) a BERT tokenizer (<code>transformers.AutoTokenizer</code>). Compare the outputs.',
    hint: 'BERT uses WordPiece and keeps punctuation as separate tokens.' },
  { difficulty: 'Medium', title: 'Preprocessing ablation',
    body: 'On IMDB reviews (short), train <code>TfidfVectorizer + LogisticRegression</code> with: (a) no preprocessing, (b) lowercase, (c) lowercase + stopwords removed, (d) lowercase + stopwords + stemming. Report accuracy.',
    hint: 'Sometimes minimal preprocessing is best — don\'t over-clean for modern methods.' },
  { difficulty: 'Harder', title: 'Custom tokenization for domain text',
    body: 'Write a tokenizer that correctly handles chemical formulas (H2O, Na+) or aerospace part numbers (AS9100D, MIL-STD-810). Default tokenizers break on these.',
    hint: 'Use regex to preserve specific patterns before default splitting.' }
]));

append('p9-basics', project({
  title: 'Build a domain-aware text cleaner for aerospace documents',
  goal: 'A reusable tokenizer that preserves technical codes for your RAG project',
  time: '45 min',
  dataset: 'Any aerospace doc (ASME standards, NASA technical reports)',
  intro: 'Directly applicable to your Lockheed RAG portfolio project.',
  steps: [
    { title: 'Collect sample text',
      body: 'Get 2-3 pages of aerospace technical content. Note all "weird" tokens: part numbers (AS9100D), units (kPa, N/m²), chemical symbols, abbreviations.' },
    { title: 'Define preserve patterns',
      body: py(`import re

PRESERVE = [
    r'[A-Z]{2,}-?\\d+[A-Z]?',   # e.g., AS9100D, MIL-STD-810
    r'\\d+\\s*(kPa|MPa|N/m|psi)',  # units
    r'[A-Z][a-z]?\\d+',           # chemical-like formulas
]
PRESERVE_RE = re.compile('|'.join(f'({p})' for p in PRESERVE))`) },
    { title: 'Substitute-and-tokenize',
      body: 'Replace preserved tokens with placeholders (e.g., <code>__PRESERVE_0__</code>), run standard tokenization, then restore.' },
    { title: 'Compare',
      body: 'Run default <code>word_tokenize</code> vs your custom tokenizer on the same text. Count how many domain-specific tokens you saved from being split.' },
    { title: 'Wrap it in a class',
      body: py(`class AerospaceTokenizer:
    def __init__(self):
        self.preserve_re = PRESERVE_RE
    def tokenize(self, text):
        # ... your logic
        return tokens`) }
  ],
  extension: 'Train a custom tokenizer using <code>tokenizers</code> library (BPE or WordPiece) on your aerospace corpus. Compare vocabulary to a general-purpose tokenizer.'
}));

append('p9-tfidf', exercises([
  { difficulty: 'Quick', title: 'Inspect TF-IDF output',
    body: 'Fit <code>TfidfVectorizer(max_features=20)</code> on a small corpus. Print <code>vectorizer.get_feature_names_out()</code> and the resulting matrix. Verify: common words get low IDF, rare words get high IDF.' },
  { difficulty: 'Medium', title: 'Tune TF-IDF for classification',
    body: 'Sweep <code>max_features</code>, <code>min_df</code>, <code>ngram_range</code> on a sentiment task. Find the best combo. Does adding bigrams help? Trigrams?',
    hint: '<code>ngram_range=(1,2)</code> captures "not good"; <code>(1,3)</code> rarely helps and blows up memory.' },
  { difficulty: 'Harder', title: 'TF-IDF vs counts for Naive Bayes',
    body: 'MultinomialNB expects counts, not TF-IDF. Verify: fit MultinomialNB on <code>CountVectorizer</code> output vs <code>TfidfVectorizer</code>. One usually wins — which and why?',
    hint: 'Counts align with the Multinomial assumption; TF-IDF\'s normalization subtly violates it.' }
]));

append('p9-tfidf', project({
  title: 'TF-IDF + LogReg baseline for any text classification',
  goal: 'A reliable, interpretable baseline every NLP project should have',
  time: '30-45 min',
  dataset: '20 Newsgroups (sklearn built-in) or IMDB',
  intro: 'Still competitive with BERT on small datasets. Always run this first.',
  steps: [
    { title: 'Load data',
      body: py(`from sklearn.datasets import fetch_20newsgroups
cats = ['sci.space', 'rec.autos', 'comp.graphics']
train = fetch_20newsgroups(subset='train', categories=cats)
test = fetch_20newsgroups(subset='test', categories=cats)`) },
    { title: 'Build pipeline',
      body: py(`from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

pipe = Pipeline([
    ('tfidf', TfidfVectorizer(max_features=10000, ngram_range=(1,2), min_df=2)),
    ('clf', LogisticRegression(C=1.0, max_iter=1000)),
])
pipe.fit(train.data, train.target)
print(f'Test acc: {pipe.score(test.data, test.target):.3f}')`) },
    { title: 'Inspect top features per class',
      body: py(`import numpy as np
feature_names = pipe.named_steps['tfidf'].get_feature_names_out()
coefs = pipe.named_steps['clf'].coef_
for i, cat in enumerate(train.target_names):
    top = np.argsort(coefs[i])[-10:][::-1]
    print(cat, [feature_names[j] for j in top])`) },
    { title: 'Tune C with CV',
      body: '<code>GridSearchCV</code> over <code>clf__C: [0.01, 0.1, 1, 10]</code>. Report best accuracy.' },
    { title: 'Error analysis',
      body: 'Pick 5 misclassified examples. Read them. Is the model wrong or the label ambiguous? Often a meaningful signal for where to improve.' }
  ],
  extension: 'Add <code>class_weight=\"balanced\"</code> if you have skewed classes. Try <code>LinearSVC</code> — often 1-2% better than LogReg on TF-IDF.'
}));

append('p9-embeddings', exercises([
  { difficulty: 'Quick', title: 'Sentence similarity',
    body: 'Use <code>sentence-transformers</code>\' <code>all-MiniLM-L6-v2</code> to embed 5 sentences. Compute pairwise cosine similarity. Verify semantically similar sentences get high scores.',
    hint: py(`from sentence_transformers import SentenceTransformer, util
model = SentenceTransformer('all-MiniLM-L6-v2')
emb = model.encode(sentences)
sim = util.cos_sim(emb, emb)`) },
  { difficulty: 'Medium', title: 'Semantic search',
    body: 'Given a query "What is the warranty period?" and a list of 100 FAQ entries, embed all, find top-3 most similar. Compare to keyword search (TF-IDF).',
    hint: 'Semantic search finds paraphrases; keyword search misses them.' },
  { difficulty: 'Harder', title: 'Embedding clustering for topic discovery',
    body: 'Embed ~1000 documents, cluster embeddings with HDBSCAN. Inspect 2-3 clusters and name them manually based on their content.',
    hint: '<code>umap-learn</code> first for dimensionality reduction; HDBSCAN doesn\'t handle 384-dim vectors well directly.' }
]));

append('p9-embeddings', project({
  title: 'Build a semantic search engine',
  goal: 'Create a search system where "battery died" matches "won\'t start"',
  time: '60 min',
  dataset: 'Any FAQ dataset, customer support, or documentation — for your FairWrench app, use auto repair Q&A',
  intro: 'Core tech behind modern search, also foundation of RAG.',
  steps: [
    { title: 'Collect a corpus',
      body: 'Need ~100-1000 documents (FAQ entries, paragraphs of docs, product descriptions). Store as a list of strings.' },
    { title: 'Embed the corpus',
      body: py(`from sentence_transformers import SentenceTransformer
model = SentenceTransformer('all-MiniLM-L6-v2')
corpus_embeddings = model.encode(corpus, show_progress_bar=True, convert_to_tensor=True)`) },
    { title: 'Implement search function',
      body: py(`from sentence_transformers import util

def search(query, top_k=5):
    query_emb = model.encode(query, convert_to_tensor=True)
    hits = util.semantic_search(query_emb, corpus_embeddings, top_k=top_k)[0]
    return [(corpus[h['corpus_id']], h['score']) for h in hits]

for result, score in search("my car won't start"):
    print(f'{score:.3f}: {result[:80]}')`) },
    { title: 'Compare to TF-IDF',
      body: 'Build a TF-IDF baseline with cosine similarity. For queries using exact keywords → both find it. For paraphrases ("can\'t crank the engine" vs "engine won\'t start") → semantic wins.' },
    { title: 'Hybrid approach',
      body: 'Combine: score = 0.5 × semantic + 0.5 × TF-IDF. Often beats either alone.' },
    { title: 'Persist embeddings',
      body: '<code>torch.save(corpus_embeddings, "embeddings.pt")</code>. Avoid recomputing on every startup.' }
  ],
  extension: 'Add FAISS (<code>pip install faiss-cpu</code>) for sub-second search over 100k+ documents. Standard for production semantic search.'
}));

append('p9-transformers-nlp', exercises([
  { difficulty: 'Quick', title: 'Zero-shot classification',
    body: 'Use the <code>transformers</code> pipeline for zero-shot classification. Classify 5 sentences into custom labels (e.g., "complaint", "compliment", "question") without any training data.',
    hint: py(`from transformers import pipeline
clf = pipeline("zero-shot-classification", model="facebook/bart-large-mnli")
clf("This product is amazing!", candidate_labels=["complaint", "compliment", "question"])`) },
  { difficulty: 'Medium', title: 'Fine-tune DistilBERT on sentiment',
    body: 'Fine-tune <code>distilbert-base-uncased</code> on IMDB. Use the Hugging Face <code>Trainer</code>. Train 2 epochs. Report test accuracy.',
    hint: 'Use <code>TrainingArguments(learning_rate=2e-5, per_device_train_batch_size=16, num_train_epochs=2)</code>. Should hit 90%+.' },
  { difficulty: 'Harder', title: 'Named entity recognition',
    body: 'Use a pretrained NER model (<code>dslim/bert-base-NER</code>) via pipeline. Extract entities from 5 news headlines. Then fine-tune on a custom dataset (CoNLL-2003 if available).' }
]));

append('p9-transformers-nlp', project({
  title: 'Fine-tune DistilBERT for custom text classification',
  goal: 'Production-grade text classifier beating your TF-IDF baseline',
  time: '90 min (requires GPU)',
  dataset: 'Your choice — IMDB sentiment, AG News, or your own',
  intro: 'The standard pattern for text classification in 2025+.',
  steps: [
    { title: 'Install and load',
      body: bash('pip install transformers datasets accelerate') + py(`from datasets import load_dataset
from transformers import AutoTokenizer, AutoModelForSequenceClassification, Trainer, TrainingArguments

ds = load_dataset('imdb')
model_name = 'distilbert-base-uncased'
tokenizer = AutoTokenizer.from_pretrained(model_name)`) },
    { title: 'Tokenize',
      body: py(`def tokenize(batch):
    return tokenizer(batch['text'], truncation=True, padding='max_length', max_length=256)

ds_tok = ds.map(tokenize, batched=True)
ds_tok.set_format('torch', columns=['input_ids', 'attention_mask', 'label'])`) },
    { title: 'Load model',
      body: py(`model = AutoModelForSequenceClassification.from_pretrained(model_name, num_labels=2)`) },
    { title: 'Train',
      body: py(`args = TrainingArguments(
    output_dir='./results',
    learning_rate=2e-5,
    per_device_train_batch_size=16,
    per_device_eval_batch_size=32,
    num_train_epochs=2,
    eval_strategy='epoch',
    save_strategy='epoch',
    load_best_model_at_end=True,
    fp16=True,  # mixed precision — 2× faster on modern GPUs
)

trainer = Trainer(
    model=model,
    args=args,
    train_dataset=ds_tok['train'].shuffle(seed=42).select(range(5000)),  # subset for speed
    eval_dataset=ds_tok['test'].select(range(1000)),
    tokenizer=tokenizer,
)
trainer.train()`) },
    { title: 'Evaluate',
      body: py(`metrics = trainer.evaluate()
print(metrics)
# Should hit ~90-92% accuracy on IMDB subset`) },
    { title: 'Save and inference',
      body: py(`trainer.save_model('./sentiment-distilbert')

# Load and predict
from transformers import pipeline
clf = pipeline('sentiment-analysis', model='./sentiment-distilbert', tokenizer='./sentiment-distilbert')
print(clf("This movie was fantastic!"))`) }
  ],
  extension: 'Track with <code>wandb</code> for experiment tracking. Compare learning rate schedulers: linear (default) vs cosine vs constant. Usually cosine wins for fine-tuning.'
}));

append('p9-rag', exercises([
  { difficulty: 'Medium', title: 'Build a minimal RAG',
    body: 'Index 20 Wikipedia pages. For a user question, retrieve top-3 chunks, feed them + question to an LLM (Claude or GPT). Compare answer quality vs asking the LLM directly without context.',
    hint: 'Use LangChain\'s <code>RecursiveCharacterTextSplitter</code> for chunking; ChromaDB for vector storage.' },
  { difficulty: 'Harder', title: 'Hybrid search',
    body: 'Extend your RAG: combine vector search with BM25. Use reciprocal rank fusion to merge. Test on queries with exact keywords (part numbers) where vector search often misses.' },
  { difficulty: 'Harder', title: 'Rerank with cross-encoder',
    body: 'Retrieve top-20 with bi-encoder, then rerank with a cross-encoder (<code>ms-marco-MiniLM-L-6-v2</code>). Often improves final retrieval quality significantly.' }
]));

append('p9-rag', project({
  title: 'Aerospace document RAG (Lockheed portfolio project)',
  goal: 'Production-grade RAG over technical aerospace documents',
  time: '3-4 hours (build in phases)',
  dataset: '10-30 aerospace PDFs (NASA tech reports, ASME standards, etc.)',
  intro: 'This is THE portfolio project for your Lockheed application. Shows you can build enterprise RAG — exactly what defense needs.',
  steps: [
    { title: 'Phase 1 — Ingestion',
      body: py(`from langchain.document_loaders import PyPDFLoader, DirectoryLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter

loader = DirectoryLoader('./aerospace_pdfs/', glob='**/*.pdf', loader_cls=PyPDFLoader)
docs = loader.load()

splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=100,
    separators=['\\n\\n', '\\n', '. ', ' '],  # prefer natural boundaries
)
chunks = splitter.split_documents(docs)
print(f'{len(chunks)} chunks from {len(docs)} pages')`) },
    { title: 'Phase 2 — Index with ChromaDB',
      body: py(`from langchain.embeddings import HuggingFaceEmbeddings
from langchain.vectorstores import Chroma

embeddings = HuggingFaceEmbeddings(model_name='all-MiniLM-L6-v2')
vectorstore = Chroma.from_documents(chunks, embeddings, persist_directory='./chroma_db')
vectorstore.persist()`) },
    { title: 'Phase 3 — LLM with local Ollama',
      body: py(`from langchain.llms import Ollama
from langchain.chains import RetrievalQA

llm = Ollama(model='llama3.1:8b')
qa = RetrievalQA.from_chain_type(
    llm=llm,
    chain_type='stuff',
    retriever=vectorstore.as_retriever(search_kwargs={'k': 4}),
    return_source_documents=True,
)

result = qa({'query': 'What are the AS9100D quality requirements for supplier approval?'})
print(result['result'])
for src in result['source_documents']:
    print('---', src.metadata['source'], src.metadata.get('page'))`) },
    { title: 'Phase 4 — Add hybrid search',
      body: py(`from langchain.retrievers import BM25Retriever, EnsembleRetriever

bm25 = BM25Retriever.from_documents(chunks)
bm25.k = 4
vector_ret = vectorstore.as_retriever(search_kwargs={'k': 4})

ensemble = EnsembleRetriever(retrievers=[bm25, vector_ret], weights=[0.4, 0.6])
qa.retriever = ensemble`) },
    { title: 'Phase 5 — Evaluation',
      body: 'Write 20 test questions with expected answers. Manually score responses. Track: (a) answer quality 1-5, (b) source attribution correct, (c) hallucination flag. Aim for &gt;80% correct attribution.' },
    { title: 'Phase 6 — Wrap in FastAPI',
      body: py(`from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()
class Query(BaseModel): text: str

@app.post('/query')
def query(q: Query):
    result = qa({'query': q.text})
    return {'answer': result['result'], 'sources': [s.metadata for s in result['source_documents']]}`) }
  ],
  extension: 'Add a reranker with <code>sentence-transformers/CrossEncoder</code> — retrieve top-20 with vector, rerank to top-4 with cross-encoder. Usually improves quality 10-15%. Mention this in your Lockheed writeup.'
}));

// ============================================================
// PART 10 — COMPUTER VISION
// ============================================================

append('p10-basics', exercises([
  { difficulty: 'Quick', title: 'Load and display',
    body: 'Load an image with PIL, convert to NumPy, print shape. Also load with <code>torchvision.transforms.ToTensor()</code> and note channel order difference (PIL: HWC uint8; torch: CHW float).' },
  { difficulty: 'Medium', title: 'Augmentation pipeline',
    body: 'Build a torchvision transform: resize → random horizontal flip → random rotation → normalize with ImageNet stats. Apply to one image 10 times. Visualize the augmented versions.',
    hint: py(`from torchvision import transforms
tf = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.RandomHorizontalFlip(),
    transforms.RandomRotation(15),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
])`) }
]));

append('p10-basics', project({
  title: 'Image augmentation sensitivity study',
  goal: 'Quantify how much augmentation improves your model',
  time: '45 min',
  dataset: 'CIFAR-10 (built into torchvision)',
  steps: [
    { title: 'Train without augmentation',
      body: 'Baseline: ResNet-18 (torchvision pretrained=False, just architecture) trained 5 epochs on CIFAR-10 with only ToTensor + Normalize. Record test accuracy.' },
    { title: 'Add basic augmentation',
      body: 'Add <code>RandomCrop(32, padding=4)</code> and <code>RandomHorizontalFlip</code>. Retrain 5 epochs. Compare test accuracy.' },
    { title: 'Add advanced',
      body: 'Add <code>ColorJitter</code>, <code>RandomErasing</code>, <code>TrivialAugmentWide</code>. Retrain. Compare.' },
    { title: 'Observe',
      body: 'Expect: baseline ~70%, basic ~78%, advanced ~82%. Augmentation is one of the cheapest wins in CV.' },
    { title: 'Plot',
      body: 'Train accuracy vs val accuracy for each config. With augmentation, train is lower (harder task) but val is higher (better generalization).' }
  ],
  extension: 'Try <code>albumentations</code> library — much faster than torchvision, more augmentations, and plays well with bounding boxes for detection.'
}));

append('p10-cnns', exercises([
  { difficulty: 'Quick', title: 'Count parameters',
    body: 'Load <code>torchvision.models.resnet18</code>. Count total parameters. Compare to resnet50 and resnet152. Observe the depth-parameter tradeoff.',
    hint: '<code>sum(p.numel() for p in model.parameters())</code>.' },
  { difficulty: 'Medium', title: 'Transfer learning in 50 lines',
    body: 'Load pretrained ResNet-18, replace the last layer for a 10-class problem, fine-tune on CIFAR-10 or a small custom dataset. Report test accuracy.' },
  { difficulty: 'Harder', title: 'Grad-CAM visualization',
    body: 'Pick a trained CNN. For a misclassified image, use Grad-CAM to highlight what regions the model focused on. Identify why it failed.',
    hint: '<code>pip install grad-cam</code>; or implement from scratch — it\'s ~20 lines.' }
]));

append('p10-cnns', project({
  title: 'Transfer learning for a custom image classifier',
  goal: 'Fine-tune a pretrained CNN for your own 2-10 class problem',
  time: '60-90 min',
  dataset: 'Whatever you want — dogs/cats, your own phone photos labeled into 3 categories, anything',
  steps: [
    { title: 'Prepare data',
      body: py(`from torchvision.datasets import ImageFolder
from torchvision import transforms
from torch.utils.data import DataLoader

train_tf = transforms.Compose([
    transforms.Resize(256), transforms.RandomCrop(224),
    transforms.RandomHorizontalFlip(), transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
])
train_ds = ImageFolder('./data/train/', transform=train_tf)
train_loader = DataLoader(train_ds, batch_size=32, shuffle=True, num_workers=4)`) },
    { title: 'Load pretrained model',
      body: py(`import torch
from torchvision import models
import torch.nn as nn

model = models.resnet18(weights='IMAGENET1K_V1')
num_classes = len(train_ds.classes)
model.fc = nn.Linear(model.fc.in_features, num_classes)
model = model.cuda()`) },
    { title: 'Phase 1 — Freeze backbone',
      body: py(`for param in model.parameters():
    param.requires_grad = False
for param in model.fc.parameters():
    param.requires_grad = True

optimizer = torch.optim.Adam(model.fc.parameters(), lr=1e-3)
# Train for 5 epochs — only the head learns`) },
    { title: 'Phase 2 — Unfreeze everything',
      body: py(`for param in model.parameters():
    param.requires_grad = True
optimizer = torch.optim.Adam(model.parameters(), lr=1e-4)
# Lower LR — don\'t destroy pretrained weights
# Train for 10 more epochs`) },
    { title: 'Evaluate',
      body: 'Plot confusion matrix on the test set. Inspect any systematically wrong class — often a sign of labeling issues or insufficient data.' },
    { title: 'Deploy',
      body: 'Save: <code>torch.save(model.state_dict(), \"model.pt\")</code>. Write a <code>predict(img_path)</code> function that loads, transforms, and returns the predicted class.' }
  ],
  extension: 'Try <code>timm</code> library — huge zoo of pretrained models (EfficientNet, ConvNeXt, Swin). Compare 3-4 architectures on the same data.'
}));

append('p10-detection', exercises([
  { difficulty: 'Quick', title: 'Run pretrained YOLO',
    body: 'Install <code>ultralytics</code>, load YOLOv8n, run inference on one image. Examine the output format: boxes, classes, confidence scores.' },
  { difficulty: 'Medium', title: 'Fine-tune YOLO on custom data',
    body: 'Label 20-50 images using LabelImg or Roboflow in YOLO format. Fine-tune YOLOv8n for 30 epochs. Report mAP@0.5.',
    hint: py(`from ultralytics import YOLO
model = YOLO('yolov8n.pt')
results = model.train(data='custom.yaml', epochs=30, imgsz=640)`) },
  { difficulty: 'Harder', title: 'Evaluate on your own data',
    body: 'Write an evaluation script that computes precision, recall, and mAP by comparing predictions to ground truth. Don\'t rely only on the framework output — understand the metric.' }
]));

append('p10-detection', project({
  title: 'DOTA aerial object detection (Lockheed portfolio)',
  goal: 'Fine-tune a modern detector on satellite/aerial imagery with oriented bounding boxes',
  time: '4-6 hours (multi-session)',
  dataset: 'DOTA v1.5 (or v2.0) — aerial object detection',
  intro: 'Your SAR/DOTA project for Lockheed. Shows defense-relevant CV capability.',
  steps: [
    { title: 'Get DOTA',
      body: 'Download from <code>captain-whu.github.io/DOTA</code>. It\'s large (~35GB train) — use a subset if storage is tight. Split into patches of 1024×1024 (standard approach).' },
    { title: 'Decide: axis-aligned or oriented?',
      body: 'Default YOLO gives axis-aligned boxes — underperforms on rotated objects. Options: (a) YOLOv8-OBB (oriented bounding boxes, Ultralytics), (b) MMRotate with Oriented R-CNN, (c) rotated-YOLO variants. For a first pass, YOLOv8-OBB is easiest.' },
    { title: 'Fine-tune YOLOv8-OBB',
      body: py(`from ultralytics import YOLO
model = YOLO('yolov8n-obb.pt')  # nano-sized for first runs
results = model.train(
    data='DOTAv1.yaml',
    epochs=50,
    imgsz=1024,
    batch=8,
    device=0,
    patience=10,
)`) },
    { title: 'Evaluate with DOTA mAP',
      body: 'DOTA uses a custom oriented-IoU metric. Use their <code>DOTA_devkit</code> or MMRotate\'s evaluation. Aim for mAP@0.5 &gt; 0.6 on nano, &gt; 0.7 on medium.' },
    { title: 'Error analysis',
      body: 'For each class, examine false positives and false negatives. Small objects (ships, vehicles) usually underperform — consider image tiling at higher resolution.' },
    { title: 'Write the readme',
      body: 'Portfolio README with: architecture choice justification, training curves, mAP by class, 3-4 example predictions, known limitations, and improvement ideas. Defense companies read these carefully.' }
  ],
  extension: 'Try <code>DETR</code> family (Oriented-DETR from research code) for a more modern baseline — transformers have become the SOTA for many detection tasks.'
}));

append('p10-segmentation', exercises([
  { difficulty: 'Quick', title: 'Try Segment Anything (SAM)',
    body: 'Load SAM, give a point prompt on an image, get a mask. Try box prompt instead. Observe how SAM is foundation-model zero-shot for any object.',
    hint: '<code>pip install segment-anything</code>; download the checkpoint.' },
  { difficulty: 'Medium', title: 'Fine-tune a U-Net for binary segmentation',
    body: 'Binary mask prediction on a small dataset (cars from satellite, or any binary mask task). Use <code>segmentation-models-pytorch</code> for a ready U-Net.',
    hint: '<code>pip install segmentation-models-pytorch</code>; IoU is the right metric.' }
]));

append('p10-segmentation', project({
  title: 'Pixel-level road extraction from aerial imagery',
  goal: 'Train a segmentation model on a realistic binary mask task',
  time: '2-3 hours',
  dataset: 'Massachusetts Roads Dataset or DeepGlobe Road Extraction',
  steps: [
    { title: 'Load and prepare',
      body: 'Each sample is (image, binary_mask). Split into 256×256 tiles. Use <code>albumentations</code> for joint image/mask augmentation.' },
    { title: 'Define model',
      body: py(`import segmentation_models_pytorch as smp

model = smp.Unet(
    encoder_name='resnet34',
    encoder_weights='imagenet',
    classes=1,
    activation=None,
)`) },
    { title: 'Combined loss',
      body: py(`loss = smp.losses.DiceLoss(mode='binary') * 0.5 + smp.losses.SoftBCEWithLogitsLoss() * 0.5
# Dice handles class imbalance (most pixels are non-road); BCE stabilizes training`) },
    { title: 'Train',
      body: 'Adam optimizer, lr=1e-3, 30-50 epochs with early stopping on val IoU. Monitor IoU specifically — accuracy lies for imbalanced pixel tasks.' },
    { title: 'Visualize',
      body: 'Plot: input image, ground truth mask, predicted mask overlaid. Identify systematic failure modes (thin roads? intersections?).' }
  ],
  extension: 'Try the same with SAM fine-tuned via LoRA on your dataset — recent research shows SAM adapts well to specific segmentation tasks with very few labels.'
}));

append('p10-transfer', exercises([
  { difficulty: 'Quick', title: 'Feature extraction vs fine-tuning',
    body: 'Take a tiny dataset (50 images per class). Compare: (a) freeze backbone, train only head, (b) full fine-tune. Which wins on small data?',
    hint: 'Usually (a). Full fine-tuning needs more data to avoid overfitting the backbone.' },
  { difficulty: 'Medium', title: 'Layer-wise learning rate',
    body: 'Implement discriminative fine-tuning: lower LR for early layers, higher for late layers. Train and compare to uniform LR.',
    hint: py(`optimizer = torch.optim.Adam([
    {'params': model.layer1.parameters(), 'lr': 1e-5},
    {'params': model.layer4.parameters(), 'lr': 1e-4},
    {'params': model.fc.parameters(), 'lr': 1e-3},
])`) }
]));

append('p10-transfer', project({
  title: 'Domain-specific pretraining for aerospace imagery',
  goal: 'Show that domain pretraining beats ImageNet for aerial/satellite tasks',
  time: '2-3 hours (requires GPU)',
  dataset: 'Compare: (a) ImageNet-pretrained ResNet, (b) Satlas/SatMAE-pretrained model',
  intro: 'Addresses a nuance Lockheed will appreciate — off-the-shelf pretraining has limits for specialized domains.',
  steps: [
    { title: 'Define the downstream task',
      body: 'Pick a small aerial classification task: building classification from DOTA crops, or land use from EuroSAT (10 classes, small, fast).' },
    { title: 'Baseline: ImageNet pretrain',
      body: 'Train ResNet-50 (IMAGENET1K_V2 weights), replace head for your classes. Fine-tune 10 epochs. Record test accuracy.' },
    { title: 'Challenger: satellite pretrain',
      body: 'Use a model from <code>satlaspretrain</code> (Allen Institute) or SatMAE. Load the encoder, attach a head, fine-tune same number of epochs. Compare.' },
    { title: 'Low-data regime',
      body: 'Repeat with only 10% of training data. Domain-pretrained models usually show a bigger gap on low data — a key selling point for defense where labels are expensive.' },
    { title: 'Document',
      body: 'Write a report with: accuracy plots, parameter counts, inference latency, and a clear recommendation. This maps directly to how defense customers choose backbones.' }
  ],
  extension: 'Try CLIP-based zero-shot classification. Often surprisingly strong on natural-ish imagery, less so on SAR/IR. Comparing CLIP vs domain models is a nuanced finding.'
}));

// ============================================================
// PART 11 — TIME SERIES
// ============================================================

append('p11-intro', exercises([
  { difficulty: 'Quick', title: 'Stationarity test',
    body: 'Generate a trending time series and a stationary one. Run ADF test (<code>statsmodels.tsa.stattools.adfuller</code>) on both. Interpret p-values.',
    hint: 'p &lt; 0.05 → reject unit root → stationary.' },
  { difficulty: 'Medium', title: 'Decompose a seasonal series',
    body: 'Use <code>seasonal_decompose</code> on airline passenger data. Visualize trend, seasonal, residual. Confirm residual is noise-like.',
    hint: py(`from statsmodels.tsa.seasonal import seasonal_decompose
result = seasonal_decompose(series, period=12, model='multiplicative')
result.plot()`) },
  { difficulty: 'Harder', title: 'Rolling features for ML',
    body: 'Given a 1D time series, build features: lag 1, 7, 30; rolling mean over 7 days; rolling std over 30 days. Use these with XGBoost for 1-step ahead forecasting.' }
]));

append('p11-intro', project({
  title: 'Exploratory analysis of a new time series',
  goal: 'A repeatable EDA workflow for any time series you\'re handed',
  time: '45 min',
  dataset: 'Any time series — airline passengers, stock data, your own sensor data',
  steps: [
    { title: 'Plot the raw series',
      body: 'Look for: trend, seasonality, structural breaks, outliers, missing timestamps.' },
    { title: 'Check sampling regularity',
      body: py(`import pandas as pd
df.index = pd.to_datetime(df.index)
print(df.index.is_monotonic_increasing)  # should be True
print(df.index.freq)  # should be set, e.g., 'D' for daily`) },
    { title: 'ADF for stationarity',
      body: 'If non-stationary, try differencing once and test again.' },
    { title: 'ACF and PACF',
      body: py(`from statsmodels.graphics.tsaplots import plot_acf, plot_pacf
plot_acf(series, lags=40)
plot_pacf(series, lags=40)`) },
    { title: 'Seasonal decomposition',
      body: 'Extract trend and seasonal. Note the dominant period(s).' },
    { title: 'Train/test split',
      body: 'Always time-ordered split — last 20% of dates for test. Never shuffle.' },
    { title: 'Baseline forecasts',
      body: 'Set baselines before any fancy model: (a) last value, (b) mean of last 7, (c) seasonal naive (same value last week/month). Measure MAE/RMSE.' }
  ],
  extension: 'Automate this with <code>sktime</code>\'s <code>ForecastingHorizon</code> and <code>NaiveForecaster</code> — standard baselines in 10 lines.'
}));

append('p11-arima', exercises([
  { difficulty: 'Quick', title: 'auto_arima',
    body: 'Use <code>pmdarima.auto_arima</code> on airline passenger data. Print the selected (p, d, q)(P, D, Q, m) order. Forecast 12 steps ahead.',
    hint: 'Let it choose seasonal: <code>seasonal=True, m=12</code>.' },
  { difficulty: 'Medium', title: 'Residual analysis',
    body: 'After fitting ARIMA, plot residuals. Run Ljung-Box test. If residuals show autocorrelation, the model missed structure.' },
  { difficulty: 'Harder', title: 'ARIMA vs seasonal ETS',
    body: 'Fit both ARIMA and ETS (exponential smoothing state space) on the same series. Compare AIC. Interpret which is preferred.',
    hint: 'statsmodels\' <code>ETSModel</code> for ETS.' }
]));

append('p11-arima', project({
  title: 'Forecast monthly sales with ARIMA',
  goal: 'A complete ARIMA workflow with proper diagnostics and prediction intervals',
  time: '60 min',
  dataset: 'Airline passengers, your own monthly data, or Kaggle\'s Store Sales',
  steps: [
    { title: 'Load and plot',
      body: 'Identify trend and seasonal period. For airlines, trend is up, seasonal is 12.' },
    { title: 'Check stationarity',
      body: 'ADF test on raw. If non-stationary, difference once; test again. Note <code>d</code>.' },
    { title: 'Seasonal differencing',
      body: 'If seasonal component present, difference at lag 12: <code>series.diff(12)</code>. Note <code>D</code>.' },
    { title: 'auto_arima selection',
      body: py(`import pmdarima as pm
model = pm.auto_arima(
    train, seasonal=True, m=12,
    stepwise=True, suppress_warnings=True, trace=True,
)
print(model.summary())`) },
    { title: 'Forecast with intervals',
      body: py(`forecast, conf_int = model.predict(n_periods=len(test), return_conf_int=True)`) },
    { title: 'Evaluate',
      body: 'MAE, RMSE, MAPE. Compare to a seasonal naive baseline. ARIMA should beat it — if not, your seasonality is hard to capture and you need Prophet or LSTM.' },
    { title: 'Diagnose residuals',
      body: '<code>model.plot_diagnostics(figsize=(12, 8))</code>. Check: residuals are white noise (ACF flat), normally distributed, no heteroskedasticity.' }
  ],
  extension: 'Add exogenous regressors: <code>auto_arima(train, X=external_features)</code>. Includes things like promotions, holidays, or weather.'
}));

append('p11-prophet', exercises([
  { difficulty: 'Quick', title: 'Prophet in 10 lines',
    body: 'Fit Prophet on any time series with date column <code>ds</code> and value <code>y</code>. Forecast 30 periods. Plot.',
    hint: py(`from prophet import Prophet
m = Prophet().fit(df)
future = m.make_future_dataframe(periods=30)
m.predict(future)`) },
  { difficulty: 'Medium', title: 'Custom holidays',
    body: 'Add custom holidays relevant to your domain (company events, product launches, etc.). Measure the impact on forecast accuracy.' },
  { difficulty: 'Harder', title: 'Changepoint tuning',
    body: 'Sweep <code>changepoint_prior_scale</code> from 0.001 to 0.5. Observe how the trend becomes more/less flexible. Use CV to pick the right value.',
    hint: 'Use Prophet\'s <code>cross_validation</code> for rolling-origin evaluation.' }
]));

append('p11-prophet', project({
  title: 'Business forecast with Prophet and holidays',
  goal: 'Beat ARIMA on messy real-world data with multiple seasonalities',
  time: '60 min',
  dataset: 'Any business time series — sales, web traffic, etc.',
  steps: [
    { title: 'Prepare data',
      body: py(`import pandas as pd
df = pd.read_csv('sales.csv')
df = df.rename(columns={'date': 'ds', 'sales': 'y'})
df['ds'] = pd.to_datetime(df['ds'])`) },
    { title: 'Baseline Prophet',
      body: py(`from prophet import Prophet
m = Prophet()
m.fit(train)
forecast = m.predict(m.make_future_dataframe(periods=90))
m.plot(forecast)
m.plot_components(forecast)  # see trend, weekly, yearly separately`) },
    { title: 'Add country holidays',
      body: py(`m = Prophet()
m.add_country_holidays(country_name='US')
m.fit(train)`) },
    { title: 'Tune via CV',
      body: py(`from prophet.diagnostics import cross_validation, performance_metrics

cv = cross_validation(m, initial='365 days', period='30 days', horizon='90 days')
metrics = performance_metrics(cv)
print(metrics[['horizon', 'mape']].tail())`) },
    { title: 'Tune changepoint_prior_scale',
      body: 'Try 0.01, 0.05 (default), 0.1, 0.5. Rerun CV. Pick the one with lowest MAPE at your target horizon.' },
    { title: 'Compare to ARIMA',
      body: 'Fit ARIMA on same data, forecast same horizon. Which is better on THIS data? Prophet usually wins when you have multiple seasonalities or messy data; ARIMA wins on clean univariate.' }
  ],
  extension: 'Add regressors — weather, promotions, or your own domain features. Use <code>m.add_regressor(\"col\")</code>.'
}));

append('p11-lstm-ts', exercises([
  { difficulty: 'Medium', title: 'LSTM for one-step forecasting',
    body: 'Build a PyTorch LSTM that takes 30 lagged values and predicts the next. Train on any time series. Compare MAE to a seasonal naive baseline.' },
  { difficulty: 'Harder', title: 'Multi-step with direct vs iterative',
    body: 'Implement both: (a) iterative (predict 1 step, feed back, repeat 12×), (b) direct (model outputs 12-step vector). Compare test MAE. Which degrades less at long horizons?',
    hint: 'Iterative compounds error; direct is usually better for long horizons.' }
]));

append('p11-lstm-ts', project({
  title: 'Multivariate sensor forecasting with LSTM',
  goal: 'Predict future sensor readings from multiple correlated inputs',
  time: '2-3 hours (GPU recommended)',
  dataset: 'C-MAPSS or any multivariate sensor data',
  steps: [
    { title: 'Prepare windows',
      body: py(`import torch
import numpy as np

def create_windows(X, y, window=30):
    Xs, ys = [], []
    for i in range(len(X) - window):
        Xs.append(X[i:i+window])
        ys.append(y[i+window])
    return np.array(Xs), np.array(ys)`) },
    { title: 'Scale per-feature',
      body: 'StandardScaler over features. For time series, scale on train, transform on test — no peeking at future.' },
    { title: 'Define LSTM',
      body: py(`import torch.nn as nn
class LSTMForecaster(nn.Module):
    def __init__(self, n_features, hidden=64, layers=2):
        super().__init__()
        self.lstm = nn.LSTM(n_features, hidden, num_layers=layers, batch_first=True, dropout=0.1)
        self.head = nn.Linear(hidden, 1)
    def forward(self, x):
        out, _ = self.lstm(x)
        return self.head(out[:, -1, :])  # last timestep only`) },
    { title: 'Train',
      body: 'Adam, lr=1e-3, MSE loss, 50 epochs with early stopping on val MAE. Gradient clipping (<code>torch.nn.utils.clip_grad_norm_</code>) to avoid explosions.' },
    { title: 'Compare baselines',
      body: 'Baselines: (a) seasonal naive, (b) XGBoost on lagged features, (c) Prophet. LSTM should beat all on multivariate non-linear data — if it doesn\'t, simpler wins.' },
    { title: 'Attention visualization',
      body: 'Extend the LSTM with a single attention layer. Plot attention weights — shows which past timesteps mattered for each prediction.' }
  ],
  extension: 'Try a Temporal Fusion Transformer (<code>pytorch-forecasting</code>) — SOTA for multi-horizon multi-series forecasting. Beats LSTM on many benchmarks.'
}));

append('p11-predictive', exercises([
  { difficulty: 'Medium', title: 'RUL from raw sensors',
    body: 'On C-MAPSS FD001, compute RUL for every cycle. Train XGBoost to predict RUL. Report MAE and the C-MAPSS custom score.' },
  { difficulty: 'Harder', title: 'Anomaly-based alternative',
    body: 'Train an autoencoder only on "healthy" data (first 50 cycles of each engine). Use reconstruction error as an anomaly score. Plot over time — you should see the error rise as the engine degrades.' }
]));

append('p11-predictive', project({
  title: 'End-to-end predictive maintenance (Lockheed portfolio)',
  goal: 'The triple model portfolio artifact — XGBoost + LSTM + SHAP',
  time: '6-8 hours (multi-session)',
  dataset: 'NASA C-MAPSS FD001 + FD002',
  intro: 'Your flagship Lockheed portfolio project. Do this well and you have a demo-able artifact for every defense ML interview.',
  steps: [
    { title: 'Feature engineering',
      body: 'Per-engine rolling stats, degradation vs baseline, drop dead sensors. (See §1.7 project.)' },
    { title: 'Model 1 — XGBoost baseline',
      body: 'Tabular, engineered features, GroupKFold on <code>unit_id</code>. Tune with Optuna. Target: MAE &lt; 15 cycles on FD001.' },
    { title: 'Model 2 — LSTM sequential',
      body: 'Use 30-cycle windows, multivariate sensor inputs, predict RUL. Expect similar MAE to XGBoost on FD001; LSTM may win on FD002 (more complex dynamics).' },
    { title: 'Asymmetric scoring',
      body: py(`def cmapss_score(y_true, y_pred):
    d = y_pred - y_true
    return np.sum(np.where(d < 0, np.exp(-d/13) - 1, np.exp(d/10) - 1))
# Late predictions (d > 0) penalized more than early — industry-standard metric`) },
    { title: 'SHAP interpretation',
      body: 'Apply SHAP to XGBoost. For 3 engines: (a) normal, (b) failing fast, (c) failing slow — show which features drive each prediction. This is how defense customers expect to audit models.' },
    { title: 'Ensemble',
      body: 'Average XGBoost and LSTM predictions. Usually improves 2-5% over the best single model.' },
    { title: 'Write the README',
      body: 'Executive summary, architecture diagram, training curves, MAE + CMAPSS score vs baselines, SHAP examples, deployment considerations, known failure modes. 2-3 pages, professional. This is your portfolio piece.' },
    { title: 'Bonus: FastAPI deployment',
      body: 'Wrap the ensemble in a FastAPI endpoint. <code>POST /predict_rul</code> takes sensor history, returns RUL + confidence. Docker container. This is the "production-ready" signal.' }
  ],
  extension: 'Add change-point detection: flag the cycle when the engine transitions from "healthy" to "degrading." This is hugely valuable for maintenance scheduling and a differentiated feature.'
}));

// ============================================================
// PART 12 — RECOMMENDERS
// ============================================================

append('p12-intro', exercises([
  { difficulty: 'Quick', title: 'Popularity baseline',
    body: 'On MovieLens 100k, recommend the top-10 most-rated movies to every user. Compute precision@10. This is your floor.' },
  { difficulty: 'Medium', title: 'Content-based',
    body: 'For movies, use genre as features. For each user, compute their preference profile (weighted sum of genres they rated highly). Recommend movies with similar profiles.' }
]));

append('p12-intro', project({
  title: 'Hybrid movie recommender',
  goal: 'Recommender that handles cold start via content and warm users via collaborative filtering',
  time: '2-3 hours',
  dataset: 'MovieLens 100k',
  steps: [
    { title: 'Load MovieLens',
      body: py(`import pandas as pd
ratings = pd.read_csv('ml-100k/u.data', sep='\\t', names=['user', 'movie', 'rating', 'ts'])
movies = pd.read_csv('ml-100k/u.item', sep='|', encoding='latin-1', header=None)`) },
    { title: 'Split users',
      body: 'Classify users: cold (&lt; 5 ratings), warm (5-50), hot (&gt; 50). Each gets a different strategy.' },
    { title: 'Cold: content-based',
      body: 'Onboarding — ask user to pick 3 favorite genres. Recommend top-rated movies matching.' },
    { title: 'Warm/hot: collaborative filtering',
      body: py(`from surprise import SVD, Dataset, Reader

reader = Reader(rating_scale=(1, 5))
data = Dataset.load_from_df(ratings[['user', 'movie', 'rating']], reader)
trainset = data.build_full_trainset()
algo = SVD(n_factors=50, reg_all=0.02)
algo.fit(trainset)`) },
    { title: 'Score routing',
      body: '<code>def recommend(user_id): if is_cold(user_id): return content_based(user_id) else: return cf_based(user_id)</code>. Log which branch fires.' },
    { title: 'Evaluate',
      body: 'Use ranking metrics (NDCG@10, MAP) not just RMSE. RMSE on ratings doesn\'t tell you if top-10 are relevant.' }
  ],
  extension: 'Add a two-tower neural model (<code>tensorflow-recommenders</code>) for a modern baseline. Often beats classical SVD on big data.'
}));

append('p12-matrix', exercises([
  { difficulty: 'Medium', title: 'SVD vs ALS',
    body: 'On MovieLens, compare <code>surprise.SVD</code> (explicit ratings) and <code>implicit.als.AlternatingLeastSquares</code> (implicit feedback). Which ranks better?' },
  { difficulty: 'Harder', title: 'Neural CF',
    body: 'Implement Neural Collaborative Filtering in PyTorch: user embedding × item embedding, concatenate, pass through MLP. Train. Compare to SVD.' }
]));

append('p12-matrix', project({
  title: 'ALS recommender for implicit feedback',
  goal: 'Produce personalized top-N recommendations from click/view data (no ratings)',
  time: '90 min',
  dataset: 'MovieLens 100k (treat ratings &gt; 3 as "liked")',
  steps: [
    { title: 'Convert to implicit',
      body: 'Implicit feedback is what you have in production — clicks, views, purchases. Ratings are rare. Binarize: <code>liked = rating &gt; 3</code>.' },
    { title: 'Build sparse matrix',
      body: py(`from scipy.sparse import csr_matrix
user_item = csr_matrix(
    (np.ones(len(liked)), (liked['user'], liked['movie'])),
    shape=(n_users, n_items),
)`) },
    { title: 'Fit ALS',
      body: py(`import implicit
als = implicit.als.AlternatingLeastSquares(factors=50, regularization=0.01, iterations=15)
als.fit(user_item)`) },
    { title: 'Recommend for a user',
      body: py(`ids, scores = als.recommend(user_id=42, user_items=user_item[42], N=10)
# Returns top-10 item_ids with scores`) },
    { title: 'Evaluate with held-out',
      body: 'Split users\' interactions: 80% for training, 20% held out. Check if held-out items appear in top-N. Metric: <strong>Recall@10</strong>.' },
    { title: 'Cold-start fallback',
      body: 'For new users, fallback to popularity. Document this — ALS can\'t recommend for users with zero history.' }
  ],
  extension: 'Add BPR (Bayesian Personalized Ranking) via <code>implicit.bpr</code>. Trains on pairs (liked_item, disliked_item) — often better ranking than ALS for personalization.'
}));

// ============================================================
// PART 13 — MLOPS
// ============================================================

append('p13-intro', exercises([
  { difficulty: 'Quick', title: 'Reproducibility checklist',
    body: 'Take any notebook you\'ve written. Identify every source of non-determinism: random state, library versions, data snapshot, hardware. Fix each.',
    hint: '<code>np.random.seed</code>, <code>torch.manual_seed</code>, <code>torch.backends.cudnn.deterministic = True</code>. Pin library versions in <code>requirements.txt</code>.' },
  { difficulty: 'Medium', title: 'Environment from scratch',
    body: 'Create a <code>conda env create -f env.yml</code> file for one of your projects. Have a friend try to reproduce your results from scratch. Fix everything that broke.' }
]));

append('p13-intro', project({
  title: 'Containerize one of your ML projects',
  goal: 'Dockerize a model + API so it runs the same anywhere',
  time: '60 min',
  dataset: 'Any trained model you have',
  steps: [
    { title: 'Pin requirements',
      body: py(`# requirements.txt — only what you import, with versions
fastapi==0.115.0
uvicorn==0.32.0
scikit-learn==1.5.2
numpy==1.26.4
joblib==1.4.2`) },
    { title: 'Write Dockerfile',
      body: py(`FROM python:3.11-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY model.joblib app.py ./

EXPOSE 8000
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]`) },
    { title: 'Build and run',
      body: bash(`docker build -t my-ml-api:latest .
docker run -p 8000:8000 my-ml-api:latest
curl -X POST http://localhost:8000/predict -d '{"features": [1.0, 2.0]}'`) },
    { title: 'Verify',
      body: 'From the host, POST to the endpoint. Kill the container, run on a different machine — should work identically.' },
    { title: 'Push to registry',
      body: '<code>docker tag my-ml-api:latest your-dockerhub/my-ml-api:v1.0.0; docker push ...</code>. Makes it runnable anywhere.' }
  ],
  extension: 'Add multi-stage build to shrink image size: build stage with full dependencies, final stage with only runtime. Can cut image from 2GB to 300MB.'
}));

append('p13-versioning', exercises([
  { difficulty: 'Quick', title: 'Git LFS for model artifacts',
    body: 'Add Git LFS to a repo. Track <code>*.joblib</code> and <code>*.pt</code>. Push a model file. Verify it stores in LFS not the main repo.' },
  { difficulty: 'Medium', title: 'MLflow experiment tracking',
    body: 'Wrap any training script with <code>mlflow.start_run()</code>. Log params, metrics, the model. Start <code>mlflow ui</code> and inspect.',
    hint: '<code>mlflow.log_param</code>, <code>mlflow.log_metric</code>, <code>mlflow.sklearn.log_model</code>.' }
]));

append('p13-versioning', project({
  title: 'MLflow-tracked training pipeline',
  goal: 'Every experiment becomes reproducible and comparable',
  time: '60 min',
  dataset: 'Any ML project you have',
  steps: [
    { title: 'Install and initialize',
      body: bash('pip install mlflow') + py(`import mlflow
mlflow.set_tracking_uri('file:./mlruns')  # or a remote server
mlflow.set_experiment('my-experiment')`) },
    { title: 'Instrument training',
      body: py(`with mlflow.start_run():
    params = {'n_estimators': 100, 'max_depth': 5}
    mlflow.log_params(params)

    model = RandomForestClassifier(**params).fit(X_train, y_train)
    acc = model.score(X_test, y_test)
    mlflow.log_metric('test_accuracy', acc)
    mlflow.sklearn.log_model(model, 'model')

    # Log artifacts
    mlflow.log_artifact('plots/confusion_matrix.png')`) },
    { title: 'Run multiple experiments',
      body: 'Vary hyperparameters across 10-20 runs. Each becomes a separate MLflow entry.' },
    { title: 'Compare in UI',
      body: bash('mlflow ui --port 5000') + 'Open <code>http://localhost:5000</code>. Sort runs by metric, compare params side by side.' },
    { title: 'Register the best',
      body: py(`# Promote best run\'s model to registry
best_run = mlflow.search_runs(order_by=['metrics.test_accuracy DESC']).iloc[0]
mlflow.register_model(f'runs:/{best_run.run_id}/model', 'my-best-model')`) },
    { title: 'Load from registry',
      body: py(`model = mlflow.pyfunc.load_model('models:/my-best-model/latest')
predictions = model.predict(X_new)`) }
  ],
  extension: 'Add DVC for dataset versioning — pairs well with MLflow. Your model version, code version, and data version all become reproducible together.'
}));

append('p13-deploy', exercises([
  { difficulty: 'Medium', title: 'FastAPI prediction endpoint',
    body: 'Load a saved model, wrap in FastAPI with a POST endpoint accepting JSON features. Test with <code>curl</code>.' },
  { difficulty: 'Harder', title: 'Batch vs streaming',
    body: 'Extend the endpoint to handle both single-record and batch (array of records) requests. Measure throughput difference.' }
]));

append('p13-deploy', project({
  title: 'Production-ready model API',
  goal: 'A FastAPI service with validation, errors, logging, and health checks',
  time: '90 min',
  dataset: 'Any of your trained models',
  steps: [
    { title: 'Project structure',
      body: `<pre>app/
  __init__.py
  main.py          # FastAPI app
  schemas.py       # Pydantic models
  model.py         # Model loading
  config.py        # Settings via pydantic-settings
tests/
  test_api.py
model.joblib
Dockerfile
requirements.txt</pre>` },
    { title: 'Pydantic input validation',
      body: py(`from pydantic import BaseModel, Field

class PredictionInput(BaseModel):
    age: float = Field(..., ge=0, le=120)
    fare: float = Field(..., ge=0)
    pclass: int = Field(..., ge=1, le=3)

class PredictionOutput(BaseModel):
    prediction: int
    probability: float
    model_version: str`) },
    { title: 'Model loading at startup',
      body: py(`from contextlib import asynccontextmanager
from fastapi import FastAPI

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.model = joblib.load('model.joblib')
    yield
    # cleanup if needed

app = FastAPI(lifespan=lifespan, title='ML API')`) },
    { title: 'Endpoints',
      body: py(`@app.get('/health')
def health(): return {'status': 'ok'}

@app.post('/predict', response_model=PredictionOutput)
def predict(inp: PredictionInput):
    x = [[inp.age, inp.fare, inp.pclass]]
    pred = app.state.model.predict(x)[0]
    prob = app.state.model.predict_proba(x)[0, 1]
    return PredictionOutput(prediction=int(pred), probability=float(prob), model_version='v1.0')`) },
    { title: 'Structured logging',
      body: 'Use <code>structlog</code>. Log each prediction with input hash, prediction, latency. Log errors with stacktrace.' },
    { title: 'Tests',
      body: py(`from fastapi.testclient import TestClient

def test_predict_valid(client):
    r = client.post('/predict', json={'age': 25, 'fare': 100.0, 'pclass': 1})
    assert r.status_code == 200
    assert 0 <= r.json()['probability'] <= 1

def test_predict_invalid(client):
    r = client.post('/predict', json={'age': -5, 'fare': 100.0, 'pclass': 1})
    assert r.status_code == 422  # validation error`) },
    { title: 'Load test',
      body: 'Use <code>locust</code> or <code>wrk</code>. Measure p50, p95, p99 latency at various QPS. Typical goal: p95 &lt; 100ms for tabular.' }
  ],
  extension: 'Add Prometheus metrics endpoint (<code>prometheus-fastapi-instrumentator</code>). Expose latency histograms, prediction distribution, error rates. Pairs with Grafana for dashboards.'
}));

append('p13-monitor', exercises([
  { difficulty: 'Medium', title: 'Distribution drift detection',
    body: 'For each feature, compute training distribution. In production, compute rolling stats. Alert if KS test p-value drops below 0.01 between train and recent prod.',
    hint: '<code>scipy.stats.ks_2samp(train_feature, prod_feature)</code>.' },
  { difficulty: 'Harder', title: 'Performance drift with delayed labels',
    body: 'Simulate: predictions happen today, labels arrive 30 days later. Build a pipeline that computes rolling AUC on delayed labels and alerts if it drops by 3%+.' }
]));

append('p13-monitor', project({
  title: 'Model monitoring dashboard',
  goal: 'Detect distribution drift and performance degradation before they become incidents',
  time: '90 min',
  dataset: 'Any deployed model — simulate drift by shifting some feature distributions',
  steps: [
    { title: 'Log every prediction',
      body: py(`import pandas as pd
log_df = pd.DataFrame(columns=['ts', 'feature_1', 'feature_2', ..., 'prediction'])
# In production: append to log on each call`) },
    { title: 'Daily distribution check',
      body: 'Batch job: compute mean, std, histogram of each feature over last 24h. Compare to reference (training set statistics).' },
    { title: 'KS test per feature',
      body: py(`from scipy.stats import ks_2samp
for feat in features:
    stat, p = ks_2samp(reference[feat], recent[feat])
    if p < 0.01:
        alert(f'Drift detected in {feat}: p={p:.4f}')`) },
    { title: 'Use evidently for dashboards',
      body: py(`from evidently.report import Report
from evidently.metric_preset import DataDriftPreset

report = Report(metrics=[DataDriftPreset()])
report.run(reference_data=reference, current_data=recent)
report.save_html('drift_report.html')`) },
    { title: 'Prediction distribution',
      body: 'Track: fraction of predictions above threshold, mean confidence, probability histogram. Sudden changes often signal drift.' },
    { title: 'Latency monitoring',
      body: 'Log inference latency per request. Alert on p99 spike — often a sign of infrastructure issues.' }
  ],
  extension: 'Set up shadow deployment — run candidate model alongside production on real traffic, compare distributions, but only return production\'s result. Safe way to validate a new model before flipping.'
}));

append('p13-cicd', exercises([
  { difficulty: 'Medium', title: 'GitHub Actions for tests',
    body: 'Set up a workflow that runs <code>pytest</code> on every push. Fail the PR if any test fails.' },
  { difficulty: 'Harder', title: 'Automated retraining',
    body: 'Write a workflow that runs weekly: pulls latest data, retrains model, evaluates against production version, promotes if improvement &gt; 1%.' }
]));

append('p13-cicd', project({
  title: 'Full CI/CD for an ML model',
  goal: 'Every commit triggers tests; successful merges auto-deploy',
  time: '2-3 hours',
  dataset: 'Any model + API you have containerized',
  steps: [
    { title: 'Test suite',
      body: 'Three layers: unit tests (model predictions on known inputs), integration tests (API endpoints), data tests (schema, ranges of recent data). <code>pytest</code> all three.' },
    { title: 'GitHub Actions — on push',
      body: py(`# .github/workflows/ci.yml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: {python-version: '3.11'}
      - run: pip install -r requirements.txt
      - run: pytest tests/ -v`) },
    { title: 'Build image on tag',
      body: 'On <code>v*</code> tag: build Docker image, push to registry. Separate workflow.' },
    { title: 'Deploy to staging',
      body: 'After build: deploy to a staging environment (Railway, Render, Fly.io). Run smoke tests.' },
    { title: 'Manual promotion to prod',
      body: 'Require human approval via GitHub Environments before prod deploy. This matters — you want a human in the loop for ML.' },
    { title: 'Rollback plan',
      body: 'Keep last 3 production images. Rollback = deploy previous tag. Document the procedure.' }
  ],
  extension: 'Add automated model evaluation in CI: on each PR, retrain on a fixed seed, compare to baseline metrics. Block merge if accuracy drops more than tolerance. This catches "fix broke something" very early.'
}));

// ============================================================
console.log('content-exercises: loaded');
// ============================================================

})();
