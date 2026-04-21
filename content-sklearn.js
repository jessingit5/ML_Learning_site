// ============================================================
// ML Complete Reference — Sklearn usage + Exercises + Projects
// Augments Parts 3, 4, 5 (ML algorithm sections) with:
//   • sklearn usage template + key parameters
//   • 2-3 exercises per section (mix quick/harder)
//   • 1 step-by-step mini-project per section
// ============================================================

(function () {

function py(code) {
  return `<div class="code-block"><div class="code-block-header"><span class="code-lang">Python</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div><pre><code class="language-python">${escHtml(code)}</code></pre></div>`;
}
function escHtml(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function tipBox(t, b) { return `<div class="callout tip"><div class="callout-title">${t}</div>${b}</div>`; }

function skHeader() {
  return `<h3 style="margin-top: 40px; padding-top: 24px; border-top: 2px dashed var(--border); color: var(--accent-2);">sklearn usage & key parameters</h3>`;
}

function paramTable(rows) {
  return `<div class="table-wrap"><table>
    <thead><tr><th>Parameter</th><th>What it does</th><th>Typical values / how to tune</th></tr></thead>
    <tbody>${rows.map(r => `<tr><td><code>${r[0]}</code></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody>
  </table></div>`;
}

function exercises(items) {
  let body = items.map((ex, i) => {
    const difficulty = ex.difficulty || 'Quick';
    const badge = difficulty === 'Quick' ? '5-10 min' : difficulty === 'Medium' ? '15-25 min' : '30+ min';
    return `
      <div style="margin-bottom: 18px; padding: 14px 16px; background: var(--bg-elev); border-left: 3px solid var(--accent); border-radius: 0 6px 6px 0;">
        <div style="display: flex; gap: 10px; align-items: baseline; margin-bottom: 6px;">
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
  let steps = p.steps.map((s, i) => `
    <div style="margin-bottom: 14px; padding-left: 34px; position: relative;">
      <div style="position: absolute; left: 0; top: 0; width: 26px; height: 26px; border-radius: 50%; background: var(--accent); color: white; font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center;">${i + 1}</div>
      <strong style="font-size: 14px;">${s.title}</strong>
      <div style="font-size: 13.5px; margin-top: 4px;">${s.body}</div>
    </div>`).join('');

  return `
    <h3 style="margin-top: 40px; padding-top: 24px; border-top: 2px dashed var(--border); color: var(--accent-2);">Mini-project: ${p.title}</h3>
    <div style="padding: 14px 16px; background: var(--tip-bg); border-radius: 6px; margin-bottom: 16px; font-size: 13px;">
      <strong>Goal:</strong> ${p.goal} &nbsp;·&nbsp; <strong>Time:</strong> ${p.time} &nbsp;·&nbsp; <strong>Dataset:</strong> ${p.dataset}
    </div>
    ${p.intro ? `<p>${p.intro}</p>` : ''}
    <h4>Steps</h4>
    ${steps}
    ${p.extension ? `<div style="margin-top: 16px; padding: 12px 14px; background: var(--bg-elev); border-left: 3px solid var(--accent-2); border-radius: 0 6px 6px 0; font-size: 13px;"><strong style="color: var(--accent-2);">Stretch goal:</strong> ${p.extension}</div>` : ''}
  `;
}

function append(id, html) {
  if (!CONTENT.sections[id]) { console.warn(`[content-sklearn] Section not found: ${id}`); return; }
  CONTENT.sections[id].html += html;
}

// ============================================================
// PART 3 — REGRESSION
// ============================================================

// §3.1 Linear Regression
append('p3-linear', skHeader() + `
  ${py(`from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split

# Standard template
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

pipe = Pipeline([
    ('scaler', StandardScaler()),
    ('model', LinearRegression())
])
pipe.fit(X_train, y_train)

# Access learned parameters
model = pipe.named_steps['model']
print('Coefficients:', model.coef_)
print('Intercept:', model.intercept_)
print('R² on test:', pipe.score(X_test, y_test))`)}
  ${paramTable([
    ['fit_intercept', 'Whether to fit a bias term (β₀)', 'True (default) — almost always leave on'],
    ['positive', 'Force coefficients to be non-negative', 'False default. True when domain requires (e.g. regressing on proportions)'],
    ['n_jobs', 'Parallel jobs for the X matrix operations', '-1 to use all cores on large data'],
  ])}
  ${tipBox("Which variant to use?", `<p><code>LinearRegression</code> is OLS — no regularization. Use <code>Ridge</code>/<code>Lasso</code>/<code>ElasticNet</code> when features are correlated or when <code>n_features</code> approaches <code>n_samples</code>. See §2.6 for the decision logic.</p>`)}
` + exercises([
  { difficulty: 'Quick', title: 'Coefficient interpretation', body: `Fit LinearRegression on California Housing. Print coefficients with feature names. Which feature has the largest positive impact on price? Which has the largest negative?`, hint: `After pipe.fit, use <code>list(zip(feature_names, model.coef_))</code> sorted by abs value.` },
  { difficulty: 'Quick', title: 'Scaling sensitivity', body: `Fit LinearRegression WITHOUT scaling. Compare R² and coefficients to the scaled version. R² is identical — why?`, hint: `OLS is invariant to feature scaling (coefficients rescale perfectly). Scaling only matters for regularized variants or interpretability.` },
  { difficulty: 'Medium', title: 'Residual analysis', body: `After fitting, compute residuals on the training set. Plot residuals vs predicted values. A random cloud = good. A fan/trumpet shape = heteroscedasticity (variance growing with prediction). What does your residual plot suggest?`, hint: `<code>residuals = y_train - pipe.predict(X_train); plt.scatter(pipe.predict(X_train), residuals)</code>.` },
]) + project({
  title: 'California Housing regression — baseline to beat',
  goal: 'Establish an R² baseline on California Housing you can benchmark every later model against',
  time: '40 minutes',
  dataset: 'sklearn.datasets.fetch_california_housing (20640 samples, 8 features)',
  steps: [
    { title: 'Load and inspect', body: `<code>from sklearn.datasets import fetch_california_housing; data = fetch_california_housing(as_frame=True)</code>. Check shapes, missing values, describe().` },
    { title: 'Split', body: `<code>train_test_split(X, y, test_size=0.2, random_state=42)</code>.` },
    { title: 'Build pipeline', body: `<code>Pipeline([('scaler', StandardScaler()), ('lr', LinearRegression())])</code>. Fit on train.` },
    { title: 'Evaluate', body: `Compute R², MAE, RMSE on test set. Expected R² ~0.60 for plain linear regression on this dataset.` },
    { title: 'Compare to dumb baselines', body: `DummyRegressor(strategy='mean') as floor. LinearRegression should beat it meaningfully. If not, something is wrong.` },
    { title: 'Save results', body: `Create a results dictionary: <code>results = {'LinearRegression': {'R²': 0.60, 'RMSE': ..., 'MAE': ...}}</code>. You'll append to this as you try other models in later sections.` },
  ],
  extension: 'Add polynomial features (degree=2) to the pipeline. Does R² improve? By how much? If yes, but training is slow — see §3.2.'
}));

// §3.2 Polynomial Regression
append('p3-poly', skHeader() + `
  ${py(`from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import LinearRegression, LassoCV
from sklearn.pipeline import Pipeline
import numpy as np

# Polynomial features + Lasso (selects which interactions matter)
pipe = Pipeline([
    ('poly', PolynomialFeatures(degree=2, include_bias=False, interaction_only=False)),
    ('scaler', StandardScaler()),
    ('lasso', LassoCV(cv=5, alphas=np.logspace(-4, 1, 50), max_iter=10000, n_jobs=-1))
])
pipe.fit(X_train, y_train)

# Inspect surviving features
feat_names = pipe.named_steps['poly'].get_feature_names_out(X.columns)
coefs = pipe.named_steps['lasso'].coef_
nonzero = [(n, c) for n, c in zip(feat_names, coefs) if c != 0]
print(f'{len(nonzero)} of {len(coefs)} polynomial features kept')`)}
  ${paramTable([
    ['degree', 'Polynomial degree (2 = squares + pairwise interactions)', '2 almost always. 3 for rare curvature-heavy data. Never 4+.'],
    ['include_bias', 'Include a column of ones', 'False when using with LinearRegression (fit_intercept handles it)'],
    ['interaction_only', 'Skip squared terms — only cross-terms x_i·x_j', 'True when you suspect interactions but not curvature'],
  ])}
` + exercises([
  { difficulty: 'Quick', title: 'Feature explosion count', body: `On 10 original features, how many features does degree=2 produce (including bias)? What about degree=3? Verify with PolynomialFeatures.`, hint: `deg 2: 1 + 10 + 10 + C(10,2) = 66. deg 3: grows fast — ~286.` },
  { difficulty: 'Medium', title: 'Degree selection via CV', body: `For California Housing, train PolynomialFeatures(d) + LinearRegression for d in [1,2,3]. Plot train and validation R² vs degree. Find where validation R² starts dropping (overfitting).`, hint: `Use <code>cross_val_score</code> with 5 folds. At d=3 without regularization, validation R² collapses.` },
  { difficulty: 'Harder', title: 'Regularized vs unregularized', body: `With degree=2, compare plain LinearRegression to LassoCV. Not just on R², but on number of non-zero coefficients. How many polynomial features does Lasso eliminate?`, hint: `Lasso typically zeros 50-80% of degree-2 features — most polynomial terms are noise.` },
]) + project({
  title: 'Polynomial features for auto repair cost prediction',
  goal: 'Build a non-linear regression on synthetic-ish FairWrench-style data',
  time: '60 minutes',
  dataset: 'Synthetic: mileage, year, labor_hours → cost (with non-linear relationships)',
  intro: `Build a dataset that mimics auto repair pricing. Polynomial features will capture non-obvious interactions like "old cars with high mileage cost exponentially more."`,
  steps: [
    { title: 'Generate dataset', body: `<code>mileage = rng.uniform(10000, 200000, 1000)</code>, <code>age = rng.integers(1, 20, 1000)</code>, <code>hours = rng.uniform(0.5, 8, 1000)</code>. Target: <code>cost = 30*hours + 0.0003*mileage + 5*age + 0.001*mileage*age + noise</code>. The mileage×age interaction is the non-linearity.` },
    { title: 'Linear baseline', body: `Train plain LinearRegression. Record R² — should be ~0.85-0.90.` },
    { title: 'Add polynomial features', body: `Pipeline with PolynomialFeatures(degree=2), StandardScaler, LassoCV. Retrain.` },
    { title: 'Compare R²', body: `Polynomial should lift R² to 0.97+ because the mileage×age term now has an explicit feature.` },
    { title: 'Inspect selected features', body: `Print features with nonzero Lasso coefficients. You should see "mileage age" (the interaction) among them.` },
    { title: 'Interpret for FairWrench', body: `In a markdown cell, explain: a linear model would underprice old+high-mileage jobs. Polynomial captures the compound effect. For real FairWrench data, collect age+mileage together — interactions between them matter more than you'd think.` },
  ],
  extension: 'Try interaction_only=True. What changes? It drops pure squared terms (age² gone) while keeping cross-terms. Usually matters less than you think.'
}));

// §3.3 Decision Tree Regression
append('p3-dt-reg', skHeader() + `
  ${py(`from sklearn.tree import DecisionTreeRegressor, plot_tree
import matplotlib.pyplot as plt

tree = DecisionTreeRegressor(
    max_depth=6,              # limit depth to prevent overfitting
    min_samples_leaf=20,      # smooth predictions
    random_state=42
)
tree.fit(X_train, y_train)
print('Train R²:', tree.score(X_train, y_train))
print('Test R²:', tree.score(X_test, y_test))

# Visualize (for small trees)
fig, ax = plt.subplots(figsize=(20, 10))
plot_tree(tree, feature_names=X.columns, filled=True, fontsize=8, ax=ax)

# Feature importance
importances = pd.Series(tree.feature_importances_, index=X.columns).sort_values()
importances.plot.barh()`)}
  ${paramTable([
    ['max_depth', 'Maximum tree depth. None = grow until pure.', '5-15 for regression. Primary overfitting control.'],
    ['min_samples_leaf', 'Min samples per leaf', '5-50. Larger = smoother predictions. 20 is a safe default.'],
    ['min_samples_split', 'Min samples to split a node', '2 (default). Rarely needs tuning.'],
    ['max_features', 'Features considered per split', 'None (use all) — for single trees. RF is where this matters.'],
    ['criterion', 'Split quality metric', '"squared_error" default; "friedman_mse" or "absolute_error" rarely better'],
    ['random_state', 'Reproducibility seed', 'Always set to 42 or fixed integer'],
  ])}
` + exercises([
  { difficulty: 'Quick', title: 'Depth effect', body: `Train trees with max_depth ∈ [2, 5, 10, None]. Record train and test R² for each. At what depth does overfitting start (train keeps improving, test degrades)?`, hint: `Usually around depth 10-15 for this size dataset.` },
  { difficulty: 'Medium', title: 'Visualize the tree', body: `Train a shallow tree (max_depth=3) on California Housing. Use <code>plot_tree</code> to visualize. Read the top 2 splits — do they make domain sense?`, hint: `Top split is usually <code>MedInc</code> (median income) — that's the strongest predictor of house price.` },
  { difficulty: 'Harder', title: 'Extrapolation failure', body: `Tree regression can't extrapolate. Fit a tree on y = 2x + noise for x ∈ [0, 10]. Predict on x ∈ [15, 20]. What do you get? Why? Compare to LinearRegression.`, hint: `Tree predicts a constant (the average y of the rightmost training leaf). Linear extrapolates correctly. Critical for forecasting.` },
]) + project({
  title: 'Auto repair time prediction — interpretable model',
  goal: 'Train a decision tree where every decision is explainable to a skeptical mechanic',
  time: '50 minutes',
  dataset: 'Synthetic FairWrench-like data (or UCI Auto MPG)',
  steps: [
    { title: 'Generate or load', body: `Either generate synthetic like §3.2 project, or use UCI Auto MPG dataset.` },
    { title: 'Train shallow tree', body: `max_depth=4, min_samples_leaf=30. Shallow enough to visualize, deep enough to be useful.` },
    { title: 'Visualize', body: `<code>plot_tree</code> with feature_names and filled=True. Save as PNG.` },
    { title: 'Extract decision rules', body: `<code>from sklearn.tree import export_text; print(export_text(tree, feature_names=list(X.columns)))</code>. Human-readable rules.` },
    { title: 'Test against deeper tree', body: `Train max_depth=None (unlimited). Test R²? Train R² ≈ 1.0 (memorized) vs shallow tree's better generalization.` },
    { title: 'For FairWrench: trust argument', body: `Write a 100-word explanation of why a shallow interpretable tree might be preferred in a user-facing app, even if slightly less accurate than XGBoost. (Trust, explainability, regulatory defensibility.)` },
  ],
  extension: 'Replace single tree with RandomForest. Compare R². How much do you lose in interpretability for how much accuracy gain?'
}));

// §3.4 Random Forest Regression
append('p3-rf-reg', skHeader() + `
  ${py(`from sklearn.ensemble import RandomForestRegressor

rf = RandomForestRegressor(
    n_estimators=200,         # number of trees
    max_depth=None,           # let trees go deep (ensemble controls overfitting)
    min_samples_leaf=5,
    max_features='sqrt',      # 'sqrt' for classification, 1.0 or ~0.33 for regression
    n_jobs=-1,
    random_state=42,
    oob_score=True            # out-of-bag score (free validation)
)
rf.fit(X_train, y_train)

print('OOB R²:', rf.oob_score_)         # unbiased validation estimate
print('Test R²:', rf.score(X_test, y_test))

# Feature importance
importances = pd.Series(rf.feature_importances_, index=X.columns).sort_values()
importances.plot.barh()`)}
  ${paramTable([
    ['n_estimators', 'Number of trees', '100-500. Diminishing returns past 500. More = slower but never worse.'],
    ['max_depth', 'Max depth per tree', 'None (grow fully) is typical. Ensemble averaging controls overfitting.'],
    ['max_features', 'Features considered per split', '1.0 or "sqrt" for regression. Lower = more decorrelation.'],
    ['min_samples_leaf', 'Min samples per leaf', '1-20. Increase for smoother predictions on noisy data.'],
    ['bootstrap', 'Sample rows with replacement', 'True always. False disables the "bagging" that gives RF its name.'],
    ['n_jobs', 'Parallel tree building', '-1 always — RF is embarrassingly parallel'],
    ['oob_score', 'Use out-of-bag samples for validation', 'True for small/medium data — free CV estimate'],
  ])}
  ${tipBox("oob_score is a free lunch", `<p>Each tree only sees ~63% of the training data (bootstrap sampling). The other 37% are "out-of-bag" for that tree — effectively a held-out set. Set <code>oob_score=True</code> and <code>rf.oob_score_</code> gives you an unbiased validation estimate without needing a separate CV loop. Huge time saver on small/medium data.</p>`)}
` + exercises([
  { difficulty: 'Quick', title: 'Estimator count sweep', body: `Train RF with n_estimators ∈ [10, 50, 100, 200, 500, 1000]. Plot oob_score vs n_estimators. At what point do you hit diminishing returns?`, hint: `Usually flattens around 200-300. Going to 1000 rarely helps more than 0.01 R².` },
  { difficulty: 'Medium', title: 'Feature importance vs permutation importance', body: `Compute <code>rf.feature_importances_</code> (impurity-based) AND <code>sklearn.inspection.permutation_importance</code>. Which features rank differently? Why can impurity-based importance be misleading?`, hint: `Impurity-based favors high-cardinality numeric features. Permutation is more honest because it measures actual impact on predictions.` },
  { difficulty: 'Harder', title: 'RF vs single deep tree', body: `Train a single DecisionTreeRegressor(max_depth=None, min_samples_leaf=1) and a RandomForestRegressor(n_estimators=200, same leaf params). Compare test R². RF should win by 5-15%.`, hint: `The single tree memorizes training data. RF averages out the memorization noise via bagging and feature sampling.` },
]) + project({
  title: 'California Housing with Random Forest',
  goal: 'Beat your linear regression baseline from §3.1 using Random Forest',
  time: '60 minutes',
  dataset: 'California Housing',
  steps: [
    { title: 'Reload from §3.1', body: `Use the same train/test split. Do NOT re-split — you want apples-to-apples comparison with linear regression R².` },
    { title: 'Train vanilla RF', body: `<code>RandomForestRegressor(n_estimators=200, n_jobs=-1, oob_score=True, random_state=42)</code>. No tuning yet.` },
    { title: 'Record baseline R²', body: `Should be ~0.80, vs ~0.60 for linear regression. Huge lift without any tuning.` },
    { title: 'Tune on grid', body: `Small grid via GridSearchCV: <code>max_depth ∈ [10, 20, None]</code>, <code>max_features ∈ ['sqrt', 0.5, 1.0]</code>, <code>min_samples_leaf ∈ [1, 5, 20]</code>. 3-fold CV (RF is slow).` },
    { title: 'Test tuned model', body: `Expect small lift (1-2%) from tuning. RF default params are already strong.` },
    { title: 'Feature importance analysis', body: `Plot feature importances. Compare to linear regression coefficients. MedInc should dominate. Are there surprises?` },
    { title: 'Update results dictionary', body: `Add RF to your results dict. Begin to see the accuracy ordering: LinearReg &lt; DecisionTree &lt; RandomForest &lt; (XGBoost, next section).` },
  ],
  extension: 'Try ExtraTreesRegressor (more randomness in splits). Slightly lower variance, sometimes 0.5-1% better.'
}));

// §3.5 XGBoost
append('p3-xgb-reg', skHeader() + `
  ${py(`from xgboost import XGBRegressor
from sklearn.model_selection import train_test_split

# pip install xgboost

X_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.2, random_state=42)

xgb = XGBRegressor(
    n_estimators=1000,         # set high, rely on early stopping
    learning_rate=0.05,
    max_depth=6,
    min_child_weight=5,
    subsample=0.8,
    colsample_bytree=0.8,
    reg_alpha=0,               # L1
    reg_lambda=1,              # L2
    random_state=42,
    n_jobs=-1,
    tree_method='hist',        # fast histogram-based; use 'gpu_hist' for GPU
    early_stopping_rounds=50
)

xgb.fit(X_train, y_train, eval_set=[(X_val, y_val)], verbose=False)

print('Best iteration:', xgb.best_iteration)
print('Val R²:', xgb.score(X_val, y_val))`)}
  ${paramTable([
    ['n_estimators', 'Max boosting rounds', 'Set high (1000+), let early_stopping_rounds truncate'],
    ['learning_rate (η)', 'Step size per tree', '0.01-0.1. Lower = more trees needed but better generalization'],
    ['max_depth', 'Tree depth', '3-8. Start at 6. Deeper overfits fast in boosting.'],
    ['min_child_weight', 'Min sum of hessian per leaf (complexity control)', '1-10. Higher = more conservative'],
    ['subsample', 'Row sampling per tree', '0.7-0.9 for regularization'],
    ['colsample_bytree', 'Column sampling per tree', '0.7-0.9'],
    ['reg_alpha', 'L1 regularization (sparsity)', '0 default. Try 0.1-10 if overfitting'],
    ['reg_lambda', 'L2 regularization', '1 default. Raise to 5-10 if overfitting'],
    ['early_stopping_rounds', 'Stop if val hasn\'t improved in N rounds', '50 typical. REQUIRED to use effectively'],
    ['tree_method', 'Algorithm', '"hist" for speed, "gpu_hist" if you have GPU'],
  ])}
  ${tipBox("Tuning order that actually works", `<p>(1) Fix <code>learning_rate=0.05</code>, set <code>n_estimators=1000</code> with early stopping. (2) Tune <code>max_depth</code> and <code>min_child_weight</code> on a 3×3 grid. (3) Tune <code>subsample</code> and <code>colsample_bytree</code>. (4) Add <code>reg_alpha</code>/<code>reg_lambda</code> only if still overfitting. (5) Final: drop LR to 0.01, increase n_estimators, retrain. Usually gets within 0.5% of fully-optimized.</p>`)}
` + exercises([
  { difficulty: 'Quick', title: 'Early stopping in action', body: `Train XGB with n_estimators=2000 and early_stopping_rounds=50. What value of <code>best_iteration</code> do you get? This is the model's "sweet spot" — training further would overfit.`, hint: `For California Housing, typically stops around 300-600 iterations.` },
  { difficulty: 'Medium', title: 'LR vs tree count tradeoff', body: `Train two models: (A) lr=0.1, find best_iter via early stopping. (B) lr=0.01, same. Compare final val R² and total training time. Lower LR almost always wins slightly on val R² at the cost of ~10x training time.`, hint: `If you're deploying and training time doesn't matter: use lr=0.01. For iteration: lr=0.1.` },
  { difficulty: 'Harder', title: 'Custom objective — asymmetric loss', body: `For predictive maintenance, predicting remaining useful life LATE is worse than predicting EARLY. Implement an asymmetric objective: square error × 2 when prediction > truth (late), standard otherwise. Pass via <code>objective</code> param.`, hint: `Define a custom obj function returning (grad, hess). See xgboost custom objective docs.` },
]) + project({
  title: 'XGBoost on California Housing — final tuned model',
  goal: 'Build your best-performing regression model — the accuracy ceiling for this dataset',
  time: '90 minutes',
  dataset: 'California Housing',
  steps: [
    { title: 'Load and split', body: `Same as §3.1 for consistency with your results dict.` },
    { title: 'Vanilla XGB baseline', body: `<code>XGBRegressor(n_estimators=500, early_stopping_rounds=50, random_state=42)</code>. All other defaults. Record R².` },
    { title: 'Tune max_depth & min_child_weight', body: `GridSearchCV over <code>max_depth ∈ [3,5,7]</code> × <code>min_child_weight ∈ [1,5,10]</code>. 3-fold CV.` },
    { title: 'Tune subsample & colsample_bytree', body: `Fix best depth/min_child. Grid over both in [0.6, 0.8, 1.0].` },
    { title: 'Regularization', body: `If train/val gap is still large, add <code>reg_alpha=0.1</code> and/or raise <code>reg_lambda</code> to 5.` },
    { title: 'Final model with low LR', body: `<code>learning_rate=0.01, n_estimators=5000, early_stopping_rounds=100</code>. Retrain with best other params. This is your final.` },
    { title: 'Update results dict', body: `Final R² should be ~0.83-0.85 — the best you'll get on this dataset without feature engineering.` },
    { title: 'Feature importance with SHAP', body: `<code>pip install shap</code>. <code>explainer = shap.Explainer(xgb); shap_values = explainer(X_test)</code>. <code>shap.summary_plot(shap_values, X_test)</code>. Beautiful actionable per-feature analysis — critical for your Lockheed portfolio.` },
  ],
  extension: 'Try LightGBM — similar API, often 2-5x faster with comparable accuracy. For datasets &gt;1M rows, it dominates.'
}));

// §3.6 SVR
append('p3-svr', skHeader() + `
  ${py(`from sklearn.svm import SVR
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline

pipe = Pipeline([
    ('scaler', StandardScaler()),       # REQUIRED — SVR is distance-based
    ('svr', SVR(
        kernel='rbf',
        C=10,
        gamma='scale',
        epsilon=0.1
    ))
])
pipe.fit(X_train, y_train)
print('R² on test:', pipe.score(X_test, y_test))`)}
  ${paramTable([
    ['kernel', 'Kernel function', '"rbf" default; "linear" for high-dim sparse; "poly" rarely needed'],
    ['C', 'Regularization — inverse strength', '0.1-100 log scale. Higher = fits training data harder.'],
    ['gamma', 'RBF kernel width', '"scale" default. Higher = tighter fit (overfit risk).'],
    ['epsilon', 'ε-tube: errors smaller than ε are ignored', '0.01-0.5. Larger = more robust to small errors.'],
  ])}
` + exercises([
  { difficulty: 'Quick', title: 'Scaling test', body: `Fit SVR without StandardScaler. Record R². Then with scaling. The unscaled version should be dramatically worse (often R² &lt; 0).`, hint: `SVR uses distances between points. One feature in 1000s while others in 0-1 dominates distance → garbage.` },
  { difficulty: 'Medium', title: 'C and gamma interaction', body: `Grid over C ∈ [0.1, 1, 10, 100] × gamma ∈ [0.01, 0.1, 1]. Plot R² as a heatmap. Usually there's a diagonal of good values, not a single peak.`, hint: `Higher C with higher gamma tends to overfit; lower with lower underfits.` },
  { difficulty: 'Harder', title: 'Why SVR is slow on big data', body: `Time SVR training on subsets of California Housing: 1000, 5000, 10000, 16000 samples. Plot time vs n. Fit a polynomial — SVR is roughly O(n²)-O(n³). For this reason, SVR is impractical on large data.`, hint: `If you need linear SVM on big data, use <code>LinearSVR</code> (different algorithm, O(n)).` },
]) + project({
  title: 'SVR as a robust regressor for noisy data',
  goal: 'Exploit SVR\'s epsilon-insensitive loss for robustness to outliers',
  time: '60 minutes',
  dataset: 'California Housing + artificially injected outliers',
  steps: [
    { title: 'Create noisy version', body: `Take California Housing training set. Randomly flip 5% of target values to 10× their original (fake outliers).` },
    { title: 'Train LinearRegression on noisy data', body: `Record test R² (on clean test set). Outliers will drag down the fit.` },
    { title: 'Train SVR on same noisy data', body: `Use RBF kernel, C=1, epsilon=0.5. SVR should be noticeably more robust.` },
    { title: 'Compare', body: `SVR typically loses 2-5% R² while LinearReg loses 8-15% on this kind of noise.` },
    { title: 'Huber regression sanity check', body: `<code>from sklearn.linear_model import HuberRegressor</code>. Train on same noisy data. Compare to SVR. Huber is linear + robust; SVR is non-linear + robust.` },
    { title: 'Decision note', body: `Write a 50-word guideline: when to pick SVR vs Huber for noisy data. (SVR for non-linear patterns with outliers; Huber for linear with outliers; neither if the dataset is &gt;50k.)` },
  ],
  extension: 'Try epsilon ∈ [0.01, 0.1, 0.5, 1.0]. Higher epsilon = more robust but less precise. Find the sweet spot for this noise level.'
}));

// §3.7 KNN Regression
append('p3-knn-reg', skHeader() + `
  ${py(`from sklearn.neighbors import KNeighborsRegressor
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline

pipe = Pipeline([
    ('scaler', StandardScaler()),        # REQUIRED
    ('knn', KNeighborsRegressor(
        n_neighbors=5,
        weights='distance',              # closer neighbors matter more
        metric='minkowski',
        p=2                              # Euclidean (p=1 is Manhattan)
    ))
])
pipe.fit(X_train, y_train)
print('R² on test:', pipe.score(X_test, y_test))`)}
  ${paramTable([
    ['n_neighbors (k)', 'Number of neighbors to average', '5-15. Odd for classification. Smaller k = more variance.'],
    ['weights', 'Neighbor weighting', '"uniform" (simple avg) or "distance" (closer counts more). "distance" usually better.'],
    ['metric', 'Distance metric', '"minkowski" default (Euclidean when p=2)'],
    ['p', 'Minkowski exponent', '2 = Euclidean; 1 = Manhattan (better for high-dim)'],
    ['algorithm', 'Search algorithm', '"auto" default; "ball_tree" or "kd_tree" for large data'],
  ])}
` + exercises([
  { difficulty: 'Quick', title: 'k sweep', body: `Train KNN with k ∈ [1, 3, 5, 10, 25, 50, 100]. Plot train and test R². At k=1 train is perfect (memorization). Find the optimal k.`, hint: `Usually k=5-20 for regression. k=1 overfits, k=100 oversmooths.` },
  { difficulty: 'Medium', title: 'weights uniform vs distance', body: `Fix k=10. Train with weights='uniform' and 'distance'. Which wins? Why is 'distance' usually better when k &gt; 5?`, hint: `'distance' weighting means far neighbors contribute less — reduces boundary-point noise.` },
  { difficulty: 'Harder', title: 'Curse of dimensionality', body: `Add 100 random noise features to California Housing (doubling the feature count). Train KNN and LinearReg. KNN should degrade dramatically; LinearReg far less. Why? (High-dim distances become meaningless.)`, hint: `In high dims, all points become roughly equidistant. KNN relies on distance discrimination — it dies.` },
]) + project({
  title: 'KNN baseline for tabular regression',
  goal: 'See where KNN stands on the "which model?" ladder',
  time: '45 minutes',
  dataset: 'California Housing',
  steps: [
    { title: 'Train KNN pipeline', body: `StandardScaler + KNeighborsRegressor(n_neighbors=10, weights='distance').` },
    { title: 'Record R²', body: `Expected 0.70-0.75. Better than linear (0.60) but worse than RF (0.80) and XGB (0.85).` },
    { title: 'Time inference', body: `<code>%timeit pipe.predict(X_test)</code>. Compare to XGBoost inference time. KNN is surprisingly slow on moderate-sized test sets because it scans all training points.` },
    { title: 'Reduce k, check accuracy', body: `k=3 vs k=10 vs k=30. Record R² for each. Plot the tradeoff.` },
    { title: 'Use ball_tree for speed', body: `<code>algorithm='ball_tree'</code>. On 16k training samples it should noticeably speed up inference. The difference grows fast as n increases.` },
    { title: 'Update results dict', body: `Add KNN. You now have the full picture: LinearReg < SVR < KNN < DecisionTree < RandomForest < XGBoost for this dataset.` },
  ],
  extension: 'Try KNeighborsRegressor on PCA-reduced features (keep 95% variance). Does R² change? Usually slight degradation but faster inference.'
}));

// ============================================================
// PART 4 — CLASSIFICATION
// ============================================================

// §4.1 Logistic Regression
append('p4-logistic', skHeader() + `
  ${py(`from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline

pipe = Pipeline([
    ('scaler', StandardScaler()),
    ('lr', LogisticRegression(
        C=1.0,                      # inverse regularization strength
        penalty='l2',
        class_weight=None,          # 'balanced' for imbalanced data
        solver='lbfgs',
        max_iter=1000,
        random_state=42
    ))
])
pipe.fit(X_train, y_train)

print('Accuracy:', pipe.score(X_test, y_test))
# Probability calibration — LR outputs are well-calibrated out of the box
probs = pipe.predict_proba(X_test)`)}
  ${paramTable([
    ['C', 'Inverse of regularization strength', '0.01-10 log scale. Lower = more regularization. Default 1.'],
    ['penalty', 'Regularization type', '"l2" default, "l1" for sparsity, "elasticnet" (needs l1_ratio)'],
    ['class_weight', 'Per-class loss weighting', 'None default; "balanced" for imbalanced classes'],
    ['solver', 'Optimization algorithm', '"lbfgs" default; "liblinear" for small+L1; "saga" for elasticnet or big data'],
    ['max_iter', 'Max optimizer iterations', '1000+ if ConvergenceWarning appears'],
    ['multi_class', 'Multi-class strategy', '"auto" default; rare to change'],
  ])}
` + exercises([
  { difficulty: 'Quick', title: 'Interpret coefficients', body: `On Breast Cancer Wisconsin, train LR. Print coefficients sorted by absolute value. Which features push toward malignant prediction? (Positive coef = positive class.)`, hint: `<code>coefs = pd.Series(pipe['lr'].coef_[0], index=feature_names).sort_values()</code>.` },
  { difficulty: 'Medium', title: 'C effect on regularization', body: `Train LR with C ∈ [0.01, 0.1, 1, 10, 100]. Plot coefficient magnitudes as C varies. At C=0.01, most coefficients shrink near zero. At C=100, they're unregularized.`, hint: `This is the "regularization path" — seeing which features survive as penalty decreases.` },
  { difficulty: 'Harder', title: 'L1 for feature selection', body: `Fit LR with penalty='l1', solver='liblinear', C=0.1. Count non-zero coefficients. Does L1 select meaningful features on Breast Cancer Wisconsin?`, hint: `L1 eliminates 50-80% of features here. Check if "worst" features (ending in "worst") dominate the survivors.` },
]) + project({
  title: 'Breast Cancer Wisconsin — interpretable classifier',
  goal: 'Build a fully-interpretable diagnostic model with strong performance',
  time: '60 minutes',
  dataset: 'sklearn.datasets.load_breast_cancer (569 samples, 30 features, binary)',
  intro: `Medical contexts need interpretability. LogReg with L1 gives you a sparse, explainable model that also performs well.`,
  steps: [
    { title: 'Load and split', body: `<code>load_breast_cancer(as_frame=True)</code>. 80/20 stratified split.` },
    { title: 'Baseline L2', body: `Pipeline with StandardScaler + LogisticRegression(penalty='l2'). Expected accuracy 97-98%. F1 similar.` },
    { title: 'L1 variant', body: `Same but penalty='l1', solver='liblinear', C=0.5. Slightly lower accuracy (~96-97%) but fewer features used.` },
    { title: 'Feature selection', body: `Print non-zero coefficients with names. You should see ~8-15 out of 30.` },
    { title: 'Confusion matrix', body: `<code>from sklearn.metrics import confusion_matrix, classification_report</code>. On the test set, how many false negatives? (Predicting benign when actually malignant — the worst error type for medical diagnosis.)` },
    { title: 'Adjust threshold', body: `Default threshold is 0.5. For medical screening, you want high recall for malignant. Try threshold 0.3 — count how many more malignant cases caught. At the cost of more false positives.` },
    { title: 'Calibration check', body: `<code>from sklearn.calibration import CalibrationDisplay; CalibrationDisplay.from_estimator(pipe, X_test, y_test)</code>. LR probabilities are usually well-calibrated out of the box.` },
  ],
  extension: 'Compare to RF and XGBoost on same split. Usually LR is within 1-2% on this dataset. For such a small tabular problem, simple model + good features wins.'
}));

// §4.2 Decision Tree Classifier
append('p4-dt-cls', skHeader() + `
  ${py(`from sklearn.tree import DecisionTreeClassifier, plot_tree

tree = DecisionTreeClassifier(
    max_depth=5,
    min_samples_leaf=20,
    class_weight=None,         # 'balanced' for imbalanced
    criterion='gini',
    random_state=42
)
tree.fit(X_train, y_train)
print('Accuracy:', tree.score(X_test, y_test))

# Visualize
plot_tree(tree, feature_names=X.columns, class_names=['No', 'Yes'], filled=True)`)}
  ${paramTable([
    ['max_depth', 'Max depth', '3-10. Primary overfit control. Lower = more interpretable.'],
    ['min_samples_leaf', 'Min samples per leaf', '10-50 for classification. Smooths decision boundaries.'],
    ['criterion', 'Split quality', '"gini" default (faster); "entropy" (info gain) very similar'],
    ['class_weight', 'Handle imbalance', '"balanced" auto-weights inversely to class frequencies'],
    ['max_features', 'Features per split', 'None for single tree; "sqrt" in random forests'],
  ])}
` + exercises([
  { difficulty: 'Quick', title: 'Gini vs entropy', body: `Train two identical trees on Breast Cancer Wisconsin, one with criterion='gini' and one 'entropy'. Compare accuracy. Usually within 1% of each other.`, hint: `These metrics are highly correlated — gini is faster to compute so it's the default.` },
  { difficulty: 'Medium', title: 'Depth vs leaf size', body: `Hold max_depth=10. Vary min_samples_leaf ∈ [1, 5, 20, 100]. Which constraint is "tighter" for overfitting control?`, hint: `min_samples_leaf=100 can be more restrictive than max_depth=5 on a 500-row dataset.` },
  { difficulty: 'Harder', title: 'Pre-pruning vs post-pruning', body: `Train an unconstrained tree. Then use <code>cost_complexity_pruning_path</code> to get pruning alphas. Pick the alpha that maximizes CV accuracy. Compare to a tree with pre-pruning (max_depth=5).`, hint: `Post-pruning can find irregular-depth trees that pre-pruning misses. Often slightly better.` },
]) + project({
  title: 'Titanic survival — classic interpretable baseline',
  goal: 'Build a shallow tree that explains survival patterns from the Titanic disaster',
  time: '60 minutes',
  dataset: 'Titanic (via seaborn.load_dataset or Kaggle)',
  steps: [
    { title: 'Load and clean', body: `<code>df = sns.load_dataset('titanic').dropna(subset=['age', 'embarked'])</code>. Encode categoricals: sex, embarked, class.` },
    { title: 'Train shallow tree', body: `max_depth=3. Simple enough to read entirely.` },
    { title: 'Visualize', body: `<code>plot_tree(tree, feature_names=X.columns, class_names=['Died','Survived'], filled=True)</code>. Save image.` },
    { title: 'Read the rules', body: `Top split is likely sex. Next: age or class. These match the "women and children first" policy. Write 3 bullet points of insights from the tree.` },
    { title: 'Fairness audit', body: `Compute per-group accuracy (male vs female). Is the model fair or does it predict "died" for all males regardless of other features?` },
    { title: 'Compare to Random Forest', body: `Same data, RF with 200 trees. Accuracy lift (~5-10%)? Interpretability loss — catastrophic.` },
  ],
  extension: 'Try export_graphviz and render to PDF. More polished visualization for reports/portfolios.'
}));

// §4.3 Random Forest Classifier
append('p4-rf-cls', skHeader() + `
  ${py(`from sklearn.ensemble import RandomForestClassifier

rf = RandomForestClassifier(
    n_estimators=200,
    max_depth=None,
    min_samples_leaf=2,
    max_features='sqrt',        # sqrt(n_features) for classification
    class_weight='balanced',    # for imbalanced data
    n_jobs=-1,
    oob_score=True,
    random_state=42
)
rf.fit(X_train, y_train)
print('OOB:', rf.oob_score_)
print('Test:', rf.score(X_test, y_test))

# Probability calibration — RF probs are often miscalibrated, push toward 0/1
from sklearn.calibration import CalibratedClassifierCV
rf_cal = CalibratedClassifierCV(rf, method='isotonic', cv=5)
rf_cal.fit(X_train, y_train)`)}
  ${paramTable([
    ['n_estimators', 'Number of trees', '100-500'],
    ['max_features', 'Features per split', '"sqrt" for classification (default)'],
    ['class_weight', 'Imbalance handling', '"balanced" auto-weights. "balanced_subsample" recomputes per tree.'],
    ['min_samples_leaf', 'Min per leaf', '1 default; raise for noisy data'],
    ['criterion', 'Split metric', '"gini" or "entropy" — barely different'],
    ['oob_score', 'OOB validation', 'True for free validation estimate'],
  ])}
` + exercises([
  { difficulty: 'Quick', title: 'OOB sanity check', body: `Train RF with oob_score=True on Breast Cancer Wisconsin. Compare <code>rf.oob_score_</code> to test accuracy. Should be very close.`, hint: `OOB is roughly equivalent to cross-validation for RF. If they disagree hugely, something is wrong.` },
  { difficulty: 'Medium', title: 'Calibration matters', body: `Train plain RF and CalibratedClassifierCV-wrapped RF. Compare Brier scores. RF is known to over-confidently predict near 0 and 1 — calibration fixes it.`, hint: `<code>from sklearn.metrics import brier_score_loss</code>. Lower Brier = better calibration.` },
  { difficulty: 'Harder', title: 'Imbalanced classification', body: `On a binary classification dataset where positives are 5% of data (synthesize or downsample), compare: (A) plain RF, (B) RF with class_weight='balanced', (C) RF on SMOTE-upsampled data. Measure F1 on minority class.`, hint: `<code>from imblearn.over_sampling import SMOTE</code>. B is usually simplest and competitive.` },
]) + project({
  title: 'Customer churn prediction',
  goal: 'Build an imbalanced-class classifier using Random Forest + calibration',
  time: '90 minutes',
  dataset: 'Telco Customer Churn (Kaggle) or similar (~7000 rows, 20% churn rate)',
  steps: [
    { title: 'Load data', body: `Download from Kaggle or use any churn dataset. Typical: TotalCharges has odd string values — clean to float.` },
    { title: 'Encode + split', body: `One-hot encode categoricals. Stratified split 80/20.` },
    { title: 'Class imbalance check', body: `Print churn rate. ~20% is typical. Not extreme but affects metrics.` },
    { title: 'Baseline RF', body: `<code>RandomForestClassifier(n_estimators=200, random_state=42)</code>. Accuracy AND F1 on test.` },
    { title: 'Add class_weight', body: `<code>class_weight='balanced'</code>. F1 on minority class should rise; overall accuracy may drop slightly. Which metric matters for churn? (F1/recall on churn, not accuracy.)` },
    { title: 'Calibrate', body: `Wrap in <code>CalibratedClassifierCV(method='isotonic', cv=3)</code>. Refit. Compare Brier score before/after.` },
    { title: 'ROC + threshold tuning', body: `Plot ROC curve. Pick a threshold that gives acceptable precision/recall tradeoff for business use (e.g. "catch 80% of churners with 30% false positives" may be the right tradeoff if retention campaigns are cheap).` },
    { title: 'Feature importance', body: `Top 5 drivers of churn. Write 2-3 sentence recommendations for customer success team based on what the model shows.` },
  ],
  extension: 'Compare to XGBoost (next section). Usually XGB wins by 1-3% F1.'
}));

// §4.4 XGBoost Classifier
append('p4-xgb-cls', skHeader() + `
  ${py(`from xgboost import XGBClassifier

xgb = XGBClassifier(
    n_estimators=1000,
    learning_rate=0.05,
    max_depth=6,
    min_child_weight=1,
    subsample=0.8,
    colsample_bytree=0.8,
    # For imbalanced: scale_pos_weight = n_negative / n_positive
    scale_pos_weight=(y_train == 0).sum() / (y_train == 1).sum(),
    eval_metric='aucpr',         # 'aucpr' preferred over 'auc' for imbalanced
    early_stopping_rounds=50,
    tree_method='hist',
    random_state=42,
    n_jobs=-1
)
xgb.fit(X_train, y_train, eval_set=[(X_val, y_val)], verbose=False)
print('Best iter:', xgb.best_iteration)
print('Test acc:', xgb.score(X_test, y_test))`)}
  ${paramTable([
    ['n_estimators', 'Max boosting rounds', 'Set 1000+, use early_stopping_rounds'],
    ['learning_rate', 'Step size', '0.01-0.1'],
    ['max_depth', 'Tree depth', '3-8. Start at 6.'],
    ['min_child_weight', 'Hessian sum per leaf', '1-10'],
    ['scale_pos_weight', 'Positive class weight (imbalance)', '= neg_count/pos_count as default'],
    ['eval_metric', 'Validation metric', '"auc" binary, "aucpr" for imbalanced, "logloss" probabilistic'],
    ['early_stopping_rounds', 'Stop if no val improvement', '50 typical'],
  ])}
` + exercises([
  { difficulty: 'Quick', title: 'scale_pos_weight effect', body: `On imbalanced data (~10% positives), train XGB with and without scale_pos_weight=9. Compare recall on positive class. Should jump substantially with the weight.`, hint: `scale_pos_weight = neg/pos is the standard starting value. Scaling >= 2× of that is aggressive.` },
  { difficulty: 'Medium', title: 'AUC vs AUCPR', body: `On 5% positive rate imbalanced data, train with eval_metric='auc' and 'aucpr'. They optimize for different things. Compare F1 on minority class for both trained models.`, hint: `AUC is misleading on heavy imbalance because it averages across all thresholds. AUCPR focuses on the positive class.` },
  { difficulty: 'Harder', title: 'SHAP for imbalanced XGB', body: `Train XGB on churn data. Use <code>shap.Explainer</code>. Plot a force plot for one specific churn prediction. Understand WHY the model predicted churn for this customer.`, hint: `<code>shap.plots.waterfall(shap_values[0])</code> shows feature contributions for one sample.` },
]) + project({
  title: 'Credit card fraud detection',
  goal: 'Build a fraud detector on extreme class imbalance (&lt;1% fraud rate)',
  time: '120 minutes',
  dataset: 'Kaggle Credit Card Fraud Detection (284k transactions, 0.17% fraud)',
  steps: [
    { title: 'Download dataset', body: `Kaggle competition "creditcardfraud". Anonymized V1-V28 + Amount + Time.` },
    { title: 'Stratified split', body: `Critical with 0.17% positive rate. Use <code>stratify=y</code>.` },
    { title: 'Baseline — plain XGB', body: `Default params. Check AUCPR — you want this, not accuracy (accuracy is ~99.8% just predicting "not fraud").` },
    { title: 'Add scale_pos_weight', body: `Set to 580 (= 99.83/0.17). Retrain. Measure recall on positive class.` },
    { title: 'Tune threshold', body: `After prediction, don't use 0.5. Try 0.3, 0.1, 0.05. Each trades off precision for recall. Pick based on business cost (false positive = annoyed customer; false negative = fraud loss).` },
    { title: 'Evaluate with fraud-specific metrics', body: `Precision@top-100: of the 100 most suspicious transactions, how many were actually fraud? This matters for fraud teams that can only investigate a limited number.` },
    { title: 'SHAP on flagged transactions', body: `For a detected fraud case, which features drove the prediction? V17 and V14 typically dominate (these are PCA components).` },
  ],
  extension: 'Compare to a tuned Isolation Forest (anomaly detection). XGBoost with labels beats it easily, but Isolation Forest works without labels — useful when fraud patterns are new.'
}));

// §4.5 SVM
append('p4-svm', skHeader() + `
  ${py(`from sklearn.svm import SVC
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline

pipe = Pipeline([
    ('scaler', StandardScaler()),        # MANDATORY
    ('svm', SVC(
        kernel='rbf',
        C=1.0,
        gamma='scale',
        class_weight='balanced',
        probability=False,               # setting True makes it 5x slower (CV-based calibration)
        random_state=42
    ))
])
pipe.fit(X_train, y_train)
print('Accuracy:', pipe.score(X_test, y_test))

# For big data use LinearSVC — O(n) instead of O(n²)
from sklearn.svm import LinearSVC
linear_svm = LinearSVC(C=1.0, class_weight='balanced', max_iter=5000)`)}
  ${paramTable([
    ['kernel', 'Kernel function', '"rbf" default; "linear" for high-dim sparse; "poly" rare'],
    ['C', 'Regularization (inverse)', '0.01-100 log scale'],
    ['gamma', 'RBF kernel width', '"scale" default; "auto" uses 1/n_features'],
    ['class_weight', 'Imbalance', '"balanced" auto-weights'],
    ['probability', 'Enable predict_proba', 'False by default — True triggers 5-fold CV during fit (5x slower)'],
    ['decision_function_shape', 'Multi-class strategy', '"ovr" (one-vs-rest) default, "ovo" one-vs-one'],
  ])}
` + exercises([
  { difficulty: 'Quick', title: 'Linear vs RBF', body: `Train SVC with kernel='linear' and kernel='rbf' on Breast Cancer Wisconsin. Both should do well (~97%), RBF slightly better due to non-linearity.`, hint: `If linear beats RBF clearly, the data is linearly separable — just use LogisticRegression.` },
  { difficulty: 'Medium', title: 'C-gamma grid', body: `GridSearchCV over C ∈ [0.1, 1, 10, 100] × gamma ∈ [0.001, 0.01, 0.1, 1]. Plot heatmap of accuracy. Find the optimal region.`, hint: `Often best combo is medium C (1-10) with gamma='scale' or 0.01-0.1.` },
  { difficulty: 'Harder', title: 'LinearSVC on 20 Newsgroups', body: `Load 20 Newsgroups, vectorize with TfidfVectorizer, train LinearSVC. Should reach ~85% accuracy in a few seconds. Standard SVC (with RBF) would take minutes on same data.`, hint: `LinearSVC is optimized for high-dim sparse. Use for text classification.` },
]) + project({
  title: 'Handwritten digit recognition — classic SVM task',
  goal: 'Get 98%+ on MNIST-like digits using SVM',
  time: '90 minutes',
  dataset: 'sklearn.datasets.load_digits (1797 samples, 64 features, 10 classes) OR MNIST',
  intro: `Before CNNs, SVM was state of the art on MNIST. With good params, it still gets close.`,
  steps: [
    { title: 'Load digits', body: `<code>from sklearn.datasets import load_digits; data = load_digits()</code>. 8x8 digit images flattened to 64 features.` },
    { title: 'Visualize a few', body: `Plot 10 random digits with matplotlib <code>imshow</code>. Sanity check.` },
    { title: 'Baseline SVM', body: `StandardScaler + SVC(kernel='rbf', C=1, gamma='scale'). Expected accuracy ~98% for this small dataset.` },
    { title: 'Tune with GridSearchCV', body: `Small grid: C ∈ [1, 10, 100] × gamma ∈ ['scale', 0.01, 0.001]. Find best.` },
    { title: 'Evaluate with confusion matrix', body: `Which digit pairs are confused most often? Usually 4↔9 or 3↔8 — visually similar.` },
    { title: 'Try LinearSVC', body: `Much faster, ~95% accuracy — slightly worse but 50× faster fit.` },
    { title: 'Scale up to MNIST', body: `<code>fetch_openml('mnist_784')</code>. 70k samples. SVC(rbf) becomes impractical (&gt;1 hour). LinearSVC works. For MNIST, CNNs dominate (§8.9) — SVM's era is over.` },
  ],
  extension: 'Apply PCA (keep 95% variance, ~40 components) before SVM. Training 2-3× faster with near-identical accuracy.'
}));

// §4.6 KNN Classifier
append('p4-knn-cls', skHeader() + `
  ${py(`from sklearn.neighbors import KNeighborsClassifier

pipe = Pipeline([
    ('scaler', StandardScaler()),
    ('knn', KNeighborsClassifier(
        n_neighbors=5,
        weights='distance',
        metric='minkowski',
        p=2
    ))
])
pipe.fit(X_train, y_train)`)}
  ${paramTable([
    ['n_neighbors', 'k', '5-15. Odd numbers avoid ties in binary classification.'],
    ['weights', '"uniform" or "distance"', '"distance" usually better for k > 3'],
    ['metric', 'Distance metric', '"minkowski" default; "cosine" for text/embeddings'],
    ['p', 'Minkowski p', '2 = Euclidean; 1 = Manhattan'],
  ])}
` + exercises([
  { difficulty: 'Quick', title: 'k effect', body: `Sweep k ∈ [1, 3, 5, 11, 25]. At k=1, training accuracy is 100%. Find the k with best test accuracy.`, hint: `Usually k=5 or k=7 on small-medium data.` },
  { difficulty: 'Medium', title: 'Distance metric comparison', body: `On Breast Cancer Wisconsin, try metric='euclidean' vs 'manhattan' vs 'cosine'. Which wins? Depends on feature correlations.`, hint: `Manhattan often slightly better in high dimensions due to less sensitivity to outliers.` },
  { difficulty: 'Harder', title: 'KNN as baseline for embeddings', body: `Encode MNIST digits with a pretrained ResNet-18 (extract features from penultimate layer). Then classify with KNN. Compare to training a linear model on the same features.`, hint: `KNN on good features can match or beat linear models. This is how many face recognition systems worked.` },
]) + project({
  title: 'Iris dataset — classic pedagogical example',
  goal: 'Understand KNN mechanics on a trivial dataset',
  time: '30 minutes',
  dataset: 'sklearn.datasets.load_iris (150 samples, 4 features, 3 classes)',
  steps: [
    { title: 'Load and explore', body: `Plot pairwise scatter with seaborn's pairplot colored by class.` },
    { title: 'Train KNN k=5', body: `StandardScaler + KNN(5). Accuracy ~97% on this easy dataset.` },
    { title: 'Plot decision boundary', body: `Use only 2 features (petal_length, petal_width). Plot decision boundary via meshgrid. Beautiful visualization of how KNN carves up space.` },
    { title: 'Misclassification analysis', body: `Which samples are misclassified? Usually borderline versicolor/virginica.` },
    { title: 'k effect on boundary complexity', body: `k=1 gives jagged boundaries (per-sample). k=50 gives smooth. Visualize both.` },
  ],
  extension: 'Try distance-weighted KNN — does it change the misclassifications?'
}));

// §4.7 Naive Bayes
append('p4-nb', skHeader() + `
  ${py(`from sklearn.naive_bayes import MultinomialNB, GaussianNB
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.pipeline import Pipeline

# Text classification with MultinomialNB — extremely fast
text_pipe = Pipeline([
    ('tfidf', TfidfVectorizer(ngram_range=(1, 2), max_features=20000)),
    ('nb', MultinomialNB(alpha=1.0))   # alpha = Laplace smoothing
])
text_pipe.fit(texts_train, y_train)

# Tabular — use GaussianNB if features are roughly normal
tabular_nb = GaussianNB(var_smoothing=1e-9)`)}
  ${paramTable([
    ['alpha', 'Laplace smoothing (MultinomialNB)', '1.0 default. 0 causes zero-probability issues. 0.01-1 reasonable range.'],
    ['var_smoothing', 'Variance smoothing (GaussianNB)', '1e-9 default; rarely tuned'],
    ['fit_prior', 'Learn class priors from data', 'True default'],
    ['class_prior', 'Override with custom priors', 'None default; set for heavily imbalanced data'],
  ])}
` + exercises([
  { difficulty: 'Quick', title: 'Fit on sparse data', body: `Create a bag-of-words feature matrix (use CountVectorizer). Time MultinomialNB training. Compare to LogisticRegression on same data. NB is typically 10-100x faster to train.`, hint: `NB has closed-form solution — no optimization needed.` },
  { difficulty: 'Medium', title: 'Alpha smoothing effect', body: `On a small text dataset, train with alpha ∈ [0.01, 0.1, 1.0, 10]. Plot accuracy. At alpha=0, unseen words in test cause zero probabilities.`, hint: `Higher alpha = stronger smoothing, pushing probabilities toward uniform.` },
  { difficulty: 'Harder', title: 'ComplementNB for imbalance', body: `On imbalanced text data, compare MultinomialNB vs ComplementNB. ComplementNB was designed specifically for imbalanced text.`, hint: `ComplementNB learns from the COMPLEMENT of each class — more robust to class frequency disparities.` },
]) + project({
  title: 'Spam detection with MultinomialNB',
  goal: 'Build a fast, interpretable spam classifier',
  time: '60 minutes',
  dataset: 'SMS Spam Collection (UCI, 5574 messages, ~13% spam)',
  steps: [
    { title: 'Download', body: `<code>pd.read_csv('https://raw.githubusercontent.com/justmarkham/pycon-2016-tutorial/master/data/sms.tsv', sep='\\t', names=['label','message'])</code>.` },
    { title: 'Label encoding', body: `ham=0, spam=1. Stratified 80/20 split.` },
    { title: 'Train pipeline', body: `TfidfVectorizer(ngram_range=(1,2), min_df=2, max_df=0.95) + MultinomialNB(alpha=0.5).` },
    { title: 'Evaluate', body: `Accuracy, precision, recall, F1 on spam class. NB should hit 98%+ accuracy on this dataset.` },
    { title: 'Interpret top spam words', body: `<code>top_spam = np.argsort(nb.feature_log_prob_[1] - nb.feature_log_prob_[0])[-20:]</code>. Print feature names — should be things like "free", "win", "click", "txt".` },
    { title: 'Deploy-style prediction', body: `Write a <code>predict_spam(message_text)</code> function that returns P(spam). Test on custom sentences.` },
  ],
  extension: 'Compare to LogisticRegression on same features. LR usually slightly better (99%+) but not dramatic. For real-time filtering, NB\'s speed advantage matters.'
}));

// §4.8 Stacking
append('p4-stacking', skHeader() + `
  ${py(`from sklearn.ensemble import StackingClassifier, RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.neighbors import KNeighborsClassifier
from xgboost import XGBClassifier

# Diverse base models — stacking benefits from DIFFERENCE in predictions
base = [
    ('rf', RandomForestClassifier(n_estimators=200, n_jobs=-1, random_state=42)),
    ('xgb', XGBClassifier(n_estimators=500, learning_rate=0.05, random_state=42, n_jobs=-1)),
    ('knn', Pipeline([('s', StandardScaler()), ('knn', KNeighborsClassifier(15))])),
]

# Meta-model — keep simple to avoid overfitting on small number of base preds
stack = StackingClassifier(
    estimators=base,
    final_estimator=LogisticRegression(max_iter=1000),
    cv=5,                              # CRITICAL — use CV for base predictions
    n_jobs=-1,
    passthrough=False                  # True adds original features to meta input
)
stack.fit(X_train, y_train)`)}
  ${paramTable([
    ['estimators', 'Base models', 'Pick DIFFERENT families for diversity (tree + linear + kernel + KNN)'],
    ['final_estimator', 'Meta-model', 'Simple: LogisticRegression or LinearRegression. Avoid complex meta.'],
    ['cv', 'CV folds for base predictions', '5 default; essential to avoid overfitting in stacking'],
    ['passthrough', 'Add original features to meta-input', 'False default; True if base preds miss info'],
  ])}
` + exercises([
  { difficulty: 'Quick', title: 'Stacking vs best base', body: `Train 3 base models individually. Train a stack of them. Compare test accuracy. Stacking should be no worse than the best base, often 0.5-2% better.`, hint: `If stacking is WORSE than best base, base models are too similar or meta-model overfit.` },
  { difficulty: 'Medium', title: 'Voting vs stacking', body: `On the same base models, try VotingClassifier(voting='soft') AND StackingClassifier. Compare performance and training time. Stacking typically edges voting but takes longer.`, hint: `VotingClassifier is free — no meta-model training. Stacking learns how to combine.` },
  { difficulty: 'Harder', title: 'Diversity experiment', body: `Build two stacks: (A) 5 different RF's with different seeds; (B) RF + XGB + LR + SVM + KNN. Compare. (B) should win because diversity matters more than count.`, hint: `If all base models make the same mistakes, averaging them doesn't help. Diversity matters more than any single model's accuracy.` },
]) + project({
  title: 'Kaggle-style ensemble for tabular classification',
  goal: 'Squeeze out the last 1-2% of performance on a tabular benchmark',
  time: '2 hours',
  dataset: 'Breast Cancer Wisconsin OR any moderate tabular dataset',
  steps: [
    { title: 'Establish single-model baselines', body: `Tune RF, XGB, LR individually with cross-val. Record best accuracy for each.` },
    { title: 'Build voting ensemble', body: `VotingClassifier(voting='soft') of the 3. Accuracy should lift 0-1%.` },
    { title: 'Build stacking ensemble', body: `StackingClassifier with LR meta. 0-2% lift over best base.` },
    { title: 'Add diversity', body: `Include SVM and KNN to base. Even if individually weaker, they add diversity.` },
    { title: 'passthrough=True experiment', body: `Add original features to meta input. Sometimes helps 0.3-0.5%, sometimes doesn't.` },
    { title: 'Submit to leaderboard', body: `If using a Kaggle dataset, compare your ensemble to single XGB. Document the lift. A 1-2% boost from ensemble may be the difference between top 50% and top 10%.` },
  ],
  extension: 'Try using OOF (out-of-fold) predictions as features for a second stacking layer. Real "deep" stacking — Kaggle GM techniques.'
}));

// ============================================================
// PART 5 — UNSUPERVISED
// ============================================================

// §5.1 K-Means
append('p5-kmeans', skHeader() + `
  ${py(`from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import matplotlib.pyplot as plt

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Elbow method — pick k
inertias = []
for k in range(2, 11):
    km = KMeans(n_clusters=k, n_init=10, random_state=42)
    km.fit(X_scaled)
    inertias.append(km.inertia_)
plt.plot(range(2, 11), inertias, marker='o')

# Final model
km = KMeans(n_clusters=5, n_init=10, random_state=42)
labels = km.fit_predict(X_scaled)`)}
  ${paramTable([
    ['n_clusters (k)', 'Number of clusters', 'Pick via elbow method or silhouette analysis'],
    ['n_init', 'Random inits — keep best', '10 default (new sklearn: "auto" = 10). Never use 1.'],
    ['init', 'Initialization strategy', '"k-means++" (smart, default) vs "random"'],
    ['max_iter', 'Max EM iterations', '300 default. Rarely a bottleneck.'],
    ['random_state', 'Reproducibility', 'Always set'],
    ['algorithm', 'Implementation', '"lloyd" default; "elkan" faster on dense low-dim'],
  ])}
` + exercises([
  { difficulty: 'Quick', title: 'Elbow plot', body: `On Mall Customers dataset, compute inertia for k ∈ [2..10]. Plot. Find the elbow. Typical answer: k=5.`, hint: `Elbow is subjective — look for where the slope abruptly flattens.` },
  { difficulty: 'Medium', title: 'Silhouette analysis', body: `For k ∈ [3..8], compute silhouette_score. The k with highest silhouette is often more reliable than elbow.`, hint: `<code>from sklearn.metrics import silhouette_score; silhouette_score(X_scaled, km.labels_)</code>. Range [-1, 1]; higher = better.` },
  { difficulty: 'Harder', title: 'MiniBatch for big data', body: `Time KMeans vs MiniBatchKMeans on 100k synthetic points. MiniBatch should be 5-10x faster with nearly identical clusters.`, hint: `<code>from sklearn.cluster import MiniBatchKMeans; MiniBatchKMeans(n_clusters=k, batch_size=1024)</code>.` },
]) + project({
  title: 'Customer segmentation for Mall Customers',
  goal: 'Identify marketing segments with k-means',
  time: '45 minutes',
  dataset: 'Mall Customer Segmentation (Kaggle, 200 customers: Age, Income, SpendingScore)',
  steps: [
    { title: 'Load data', body: `Download from Kaggle. Features: CustomerID, Gender, Age, Annual Income, Spending Score.` },
    { title: 'Scale + find k', body: `StandardScaler on numeric. Elbow method for k.` },
    { title: 'Fit final k-means', body: `k=5 typical for this dataset.` },
    { title: 'Characterize clusters', body: `Print mean feature values per cluster. Label them: "young low-spenders," "middle-aged high-spenders," etc.` },
    { title: 'Visualize', body: `If 2D, direct scatter with color=labels. If 3D+, use PCA to 2D then scatter. Plot cluster centers.` },
    { title: 'Write-up', body: `Marketing recommendations based on clusters: which segment to target for premium products, which for discounts. This is how cluster analysis drives business decisions.` },
  ],
  extension: 'Try HDBSCAN — non-parametric, auto-picks k. Compare cluster assignments.'
}));

// §5.2 Hierarchical
append('p5-hier', skHeader() + `
  ${py(`from sklearn.cluster import AgglomerativeClustering
from scipy.cluster.hierarchy import dendrogram, linkage
import matplotlib.pyplot as plt

# Dendrogram to pick number of clusters
Z = linkage(X_scaled, method='ward')
plt.figure(figsize=(15, 5))
dendrogram(Z, truncate_mode='lastp', p=30)
plt.axhline(y=5, color='r', linestyle='--')  # horizontal cut

# Fit with chosen k
hc = AgglomerativeClustering(n_clusters=5, linkage='ward')
labels = hc.fit_predict(X_scaled)`)}
  ${paramTable([
    ['n_clusters', 'Final number of clusters', 'Pick from dendrogram'],
    ['linkage', 'Merge criterion', '"ward" (minimizes variance, safest default); "average"; "complete"; "single"'],
    ['metric', 'Distance metric', '"euclidean" default; "cosine" for text; must use "euclidean" with ward'],
    ['distance_threshold', 'Alternative to n_clusters', 'Set one, leave other=None. Auto-picks k.'],
  ])}
` + exercises([
  { difficulty: 'Quick', title: 'Linkage comparison', body: `On same data, try linkage ∈ ['ward', 'average', 'complete', 'single']. Compare cluster assignments. "single" is susceptible to chaining (two clusters linked by one outlier).`, hint: `Ward is usually most robust. Single can create weird "snake" clusters.` },
  { difficulty: 'Medium', title: 'Dendrogram cut', body: `Plot a dendrogram. Choose cut height that gives 3-5 clusters. Use <code>fcluster</code> or AgglomerativeClustering with distance_threshold.`, hint: `Longer vertical lines in the dendrogram indicate more "separation" between merged clusters.` },
  { difficulty: 'Harder', title: 'Memory footprint', body: `Hierarchical is O(n²) memory. Try on 10k synthetic points — note memory usage. At 50k it often fails. Compare to KMeans which is O(n).`, hint: `Why hierarchical is impractical for large datasets.` },
]) + project({
  title: 'Customer segmentation via hierarchical clustering',
  goal: 'Compare hierarchical to k-means on Mall Customers',
  time: '45 minutes',
  dataset: 'Mall Customers',
  steps: [
    { title: 'Scale', body: `StandardScaler on numeric features.` },
    { title: 'Compute linkage matrix', body: `<code>scipy.cluster.hierarchy.linkage(X_scaled, method='ward')</code>.` },
    { title: 'Plot dendrogram', body: `<code>dendrogram(Z)</code>. Identify 4-6 natural clusters visually.` },
    { title: 'Cut at k=5', body: `AgglomerativeClustering(n_clusters=5, linkage='ward').` },
    { title: 'Compare to k-means', body: `Compute adjusted_rand_score between HC and KMeans labels. Usually 0.6-0.8 — some agreement but different grouping for border points.` },
    { title: 'Which is better?', body: `No objective truth in unsupervised. HC advantage: dendrogram shows hierarchy. KMeans advantage: faster, predicts new points.` },
  ],
  extension: 'Try different metrics (cosine distance) with "average" linkage. For some data types (text embeddings) this is more appropriate than Euclidean.'
}));

// §5.3 DBSCAN
append('p5-dbscan', skHeader() + `
  ${py(`from sklearn.cluster import DBSCAN
from sklearn.neighbors import NearestNeighbors
import numpy as np

# k-distance plot to pick eps
k = 4  # typically 2 * n_features for the knee
nbrs = NearestNeighbors(n_neighbors=k).fit(X_scaled)
distances, _ = nbrs.kneighbors(X_scaled)
distances = np.sort(distances[:, -1])
plt.plot(distances)  # look for the "knee" — that's your eps

# Fit
db = DBSCAN(eps=0.5, min_samples=5)
labels = db.fit_predict(X_scaled)
n_clusters = len(set(labels)) - (1 if -1 in labels else 0)
n_noise = (labels == -1).sum()
print(f'Clusters: {n_clusters}, Noise points: {n_noise}')`)}
  ${paramTable([
    ['eps', 'Neighborhood radius', 'Use k-distance plot. Too small → all noise; too large → one cluster.'],
    ['min_samples', 'Min points to form dense region', '2 × n_features typical. Higher = more noise, fewer clusters.'],
    ['metric', 'Distance metric', '"euclidean" default; "cosine" for embeddings'],
    ['n_jobs', 'Parallel', '-1 for big data'],
  ])}
` + exercises([
  { difficulty: 'Quick', title: 'Noise detection', body: `On Mall Customers, fit DBSCAN with eps=0.5, min_samples=5. How many points are labeled as noise (-1)? Visualize them vs cluster points.`, hint: `Points in sparse regions get labeled noise. Good for outlier detection.` },
  { difficulty: 'Medium', title: 'k-distance plot', body: `Implement the k-distance plot procedure. Find the knee visually. Use that as eps. Compare to manually-picked eps values.`, hint: `The knee is where distances start rising sharply — past that is "noise."` },
  { difficulty: 'Harder', title: 'DBSCAN on crescent-shaped data', body: `Generate non-convex clusters: <code>from sklearn.datasets import make_moons; X, _ = make_moons(n_samples=500, noise=0.05)</code>. KMeans will fail (uses Euclidean centers). DBSCAN should find both crescents correctly.`, hint: `This is DBSCAN's killer feature — irregular shapes. KMeans can't do this.` },
]) + project({
  title: 'Geospatial clustering — identify dense regions',
  goal: 'Use DBSCAN on 2D spatial data (lat/lon) to find natural clusters',
  time: '60 minutes',
  dataset: 'Synthetic lat/lon points OR any real dataset of point locations',
  steps: [
    { title: 'Generate or load data', body: `Synthesize 3-4 dense regions with scipy.stats or use a real dataset (NYC taxi pickups, crime locations, etc.).` },
    { title: 'Scale appropriately', body: `For lat/lon, use haversine distance (or just StandardScaler if clusters are small enough).` },
    { title: 'k-distance plot', body: `Find the knee — your eps.` },
    { title: 'Fit DBSCAN', body: `Use derived eps, min_samples=10 (or higher for larger clusters).` },
    { title: 'Visualize', body: `Scatter with color=cluster, black crosses for noise. Overlay on a map (folium) if you have lat/lon.` },
    { title: 'Compare to KMeans', body: `Force KMeans to find same k. KMeans will include noise in clusters (no noise concept) and fail on non-convex regions.` },
  ],
  extension: 'Try HDBSCAN for varying-density clusters. Often better than DBSCAN when density differs across regions.'
}));

// §5.4 PCA
append('p5-pca', skHeader() + `
  ${py(`from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Decide how many components
pca_full = PCA().fit(X_scaled)
cumvar = np.cumsum(pca_full.explained_variance_ratio_)
n_keep = np.argmax(cumvar >= 0.95) + 1
print(f'Components to keep 95% variance: {n_keep}')

# Fit with chosen n
pca = PCA(n_components=0.95)       # keep 95% variance (float) or specify int
X_reduced = pca.fit_transform(X_scaled)

# Inverse transform to recover approximation
X_recovered = pca.inverse_transform(X_reduced)`)}
  ${paramTable([
    ['n_components', 'Output dimensions', 'Int (specific count) or float 0-1 (variance fraction to retain)'],
    ['svd_solver', 'Algorithm', '"auto" default; "randomized" for large data'],
    ['whiten', 'Scale components to unit variance', 'False default. True useful before KNN/SVM'],
    ['random_state', 'Reproducibility', 'Set for randomized solver'],
  ])}
` + exercises([
  { difficulty: 'Quick', title: 'Variance explained', body: `On Breast Cancer Wisconsin (30 features), plot cumulative explained_variance_ratio_. How many components to reach 95%? 99%?`, hint: `Usually ~10 for 95%, ~20 for 99% on this dataset.` },
  { difficulty: 'Medium', title: 'PCA before KNN', body: `On digits (64 features), compare KNN on raw features vs PCA-reduced (keep 90% variance). Measure accuracy AND training time.`, hint: `Dimensionality reduction speeds up KNN proportionally to n_features.` },
  { difficulty: 'Harder', title: 'Reconstruction error', body: `Fit PCA keeping 5 components. Use inverse_transform to reconstruct. Compute MSE between original and reconstructed. This quantifies information lost.`, hint: `<code>((X_scaled - X_recovered) ** 2).mean()</code>. Lower = less info lost.` },
]) + project({
  title: 'MNIST dimensionality reduction',
  goal: 'Visualize 784-dim MNIST in 2D with PCA and analyze classification impact',
  time: '75 minutes',
  dataset: 'MNIST (or sklearn.datasets.load_digits for smaller)',
  steps: [
    { title: 'Load and scale', body: `StandardScaler. 784 features → prohibitive for visualization.` },
    { title: 'PCA to 2 components', body: `Plot scatter colored by digit. You'll see some separation but lots of overlap.` },
    { title: 'PCA to preserve 95% variance', body: `How many components? ~150 out of 784.` },
    { title: 'KNN on full features', body: `Train KNN on scaled raw. Time inference. Record accuracy.` },
    { title: 'KNN on PCA features', body: `Same KNN on reduced features. Inference 5× faster with ~same accuracy.` },
    { title: 'Compare to t-SNE / UMAP for viz', body: `t-SNE for 2D visualization gives much better separation than PCA. But t-SNE is for viz, not preprocessing — doesn't generalize to new points.` },
  ],
  extension: 'Compare PCA to LDA (Linear Discriminant Analysis). LDA uses labels and often gives better class separation in same # of dimensions.'
}));

console.log('sklearn usage + exercises + mini-projects applied to ML algorithm sections');

})();
