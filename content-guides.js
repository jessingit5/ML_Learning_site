// ============================================================
// ML Complete Reference — Decision Guides
// Augments existing sections with "when to use", "vs alternatives",
// "common pitfalls / debugging", and "hyperparameter intuition".
// Runs after content.js loads.
// ============================================================

(function () {

// Helper to build a decision guide block
function dg(title, body) {
  return `<h3 style="margin-top: 40px; padding-top: 24px; border-top: 2px dashed var(--border); color: var(--accent-2);">${title}</h3>${body}`;
}

function whenUse(useCases, dontUse) {
  let h = `<h4>When to use</h4><ul>`;
  h += useCases.map(c => `<li>${c}</li>`).join('');
  h += `</ul><h4>When NOT to use</h4><ul>`;
  h += dontUse.map(c => `<li>${c}</li>`).join('');
  h += `</ul>`;
  return h;
}

function debug(items) {
  let rows = items.map(([symptom, cause, fix]) =>
    [symptom, cause, fix]);
  return `<h4>Debugging common failures</h4>
    <div class="table-wrap"><table>
    <thead><tr><th>Symptom</th><th>Likely cause</th><th>Fix</th></tr></thead>
    <tbody>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody>
    </table></div>`;
}

function hparams(items) {
  let rows = items.map(([name, effect, tune]) =>
    `<tr><td><code>${name}</code></td><td>${effect}</td><td>${tune}</td></tr>`);
  return `<h4>Hyperparameter intuition</h4>
    <div class="table-wrap"><table>
    <thead><tr><th>Param</th><th>What it does</th><th>How to tune</th></tr></thead>
    <tbody>${rows.join('')}</tbody>
    </table></div>`;
}

function vs(title, rows) {
  return `<h4>${title}</h4>
    <div class="table-wrap"><table>
    <thead><tr><th></th>${rows[0].slice(1).map(c => `<th>${c}</th>`).join('')}</tr></thead>
    <tbody>${rows.slice(1).map(r => `<tr><td><strong>${r[0]}</strong></td>${r.slice(1).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
}

// The guides themselves — keyed by section ID
const GUIDES = {};

// ============================================================
// §2.6 REGULARIZATION — the one Flash specifically asked about
// ============================================================
GUIDES['p2-regularization'] = dg("Decision guide — Ridge vs Lasso vs Elastic Net", `
  <p>Pick based on two questions about your data: <strong>(1) do you want feature selection?</strong> and <strong>(2) are your features correlated with each other?</strong></p>

  ${vs("Decision matrix", [
    ["", "Keep all features", "Want sparsity (some coefs = 0)"],
    ["Features independent-ish", "Ridge", "Lasso"],
    ["Features correlated", "Ridge", "Elastic Net"]
  ])}

  <ul>
    <li><strong>Ridge</strong> — default when <code>n_samples &gt; n_features</code> and you want to keep every feature. Shrinks correlated features together smoothly.</li>
    <li><strong>Lasso</strong> — when you want sparsity AND features are roughly independent. With correlated features, Lasso is unstable — it arbitrarily picks one from each correlated group and zeros the rest. Run it twice on slightly different data and you might get different survivors.</li>
    <li><strong>Elastic Net</strong> — correlated features <em>and</em> you want selection. Covers Lasso's weakness. Honestly, the safest default when you're not sure — tune <code>l1_ratio</code> via CV and it becomes Ridge (0), Lasso (1), or a mix automatically.</li>
  </ul>

  <h4>Heuristic ordering when you have no idea</h4>
  <ul>
    <li><code>n_features &lt; n_samples</code>, features independent-ish → <strong>Ridge</strong> first, Lasso if you need sparsity</li>
    <li><code>n_features &gt;&gt; n_samples</code> or you know many features are junk → <strong>Lasso</strong> or <strong>Elastic Net</strong></li>
    <li>Gene expression, polynomial features, "many correlated features" → <strong>Elastic Net</strong></li>
    <li>Tabular production model with XGBoost already in play → skip linear regularization entirely, use XGBoost's <code>reg_alpha</code> (L1) and <code>reg_lambda</code> (L2)</li>
  </ul>

  <h3 style="margin-top: 32px; color: var(--accent-2);">Combining Polynomial + Lasso (classic anti-overfit combo)</h3>
  <p>Polynomial features explode: <code>degree=2</code> on 10 features gives you 65 features (squares + pairwise interactions). Most interactions are garbage. Perfect setup for Lasso — it'll zero out irrelevant terms and tell you which interactions actually matter.</p>

  <div class="code-block"><div class="code-block-header"><span class="code-lang">Python</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div><pre><code class="language-python">from sklearn.pipeline import Pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import LassoCV
import numpy as np

pipe = Pipeline([
    ('poly', PolynomialFeatures(degree=2, include_bias=False, interaction_only=False)),
    ('scale', StandardScaler()),                    # CRITICAL — do this AFTER poly
    ('lasso', LassoCV(cv=5, alphas=np.logspace(-4, 1, 50), max_iter=10000))
])
pipe.fit(X_train, y_train)

# See which polynomial terms survived
lasso = pipe.named_steps['lasso']
feat_names = pipe.named_steps['poly'].get_feature_names_out(X.columns)
surviving = [(n, c) for n, c in zip(feat_names, lasso.coef_) if c != 0]
print(f'{len(surviving)} of {len(lasso.coef_)} features kept')
for name, coef in sorted(surviving, key=lambda x: -abs(x[1]))[:15]:
    print(f'  {name}: {coef:.4f}')</code></pre></div>

  <ul class="note-list">
    <li>Scale <strong>after</strong> polynomial expansion — squared values can be huge, and regularization penalizes raw coefficient magnitude.</li>
    <li><code>LassoCV</code> — auto-picks alpha across CV folds instead of you guessing.</li>
    <li><code>max_iter=10000</code> — Lasso on polynomial features often needs more iterations to converge.</li>
    <li><code>interaction_only=True</code> if you only want cross-terms (x_i·x_j) without squared terms — useful when you suspect interactions but not curvature.</li>
  </ul>

  ${debug([
    ["Lasso zeros ALL coefficients", "Alpha too high", "Lower alpha, or use LassoCV to auto-pick"],
    ["Lasso barely zeros anything", "Alpha too low, or features are truly all relevant", "Increase alpha range in CV grid"],
    ["ConvergenceWarning", "max_iter too low for data size", "Bump max_iter to 10000+, or scale features"],
    ["Coefficients flip sign between runs", "Correlated features — Lasso picking different survivors", "Switch to Elastic Net"],
    ["Ridge performs identically to OLS", "Alpha too low (under-regularized)", "Expand alpha grid upward; try [0.01, 0.1, 1, 10, 100, 1000]"],
    ["Elastic Net never beats Ridge or Lasso on CV", "l1_ratio not being tuned properly", "Use ElasticNetCV with l1_ratio as a list, not a scalar"],
  ])}

  <h4>Do you still check/visualize? Yes — but strategically.</h4>
  <ul>
    <li><strong>Regularization path</strong> — plot coefficients vs alpha. Shows which features die first as you regularize harder. Great diagnostic for "is Lasso making sensible choices?"</li>
    <li><strong>CV curve</strong> — test MSE vs alpha. Tells you the sweet spot and whether you're in a flat region (many equivalent alphas) or a sharp one (sensitive to choice).</li>
    <li><strong>Not worth doing:</strong> running Ridge, Lasso, Elastic Net on identical data and picking the CV winner. They'll all be within 1-2% of each other. Pick by what the downstream use requires (sparse/interpretable vs dense/stable).</li>
  </ul>

  <div class="callout tip"><div class="callout-title">When linear regularization matters most</div>
  <p>Small datasets (&lt;10k rows), need interpretable coefficients, regulated industries, or as a fast baseline. For big-data tabular production, XGBoost with <code>reg_alpha</code>/<code>reg_lambda</code> is what people actually ship.</p></div>
`);

// ============================================================
// PART 3 — REGRESSION
// ============================================================

GUIDES['p3-linear'] = dg("Decision guide — Linear Regression", `
  ${whenUse(
    ["You need an interpretable baseline — coefficients are directly readable",
     "Relationship between features and target is roughly linear",
     "Small dataset (&lt;10k rows) where simple models win",
     "Required for compliance/explainability (insurance, medical, defense)",
     "Feature engineering is strong — sometimes a well-engineered linear model beats a tuned tree model"],
    ["Target has clear non-linear patterns (curves, thresholds, interactions)",
     "Features are highly correlated (use Ridge instead)",
     "Outliers in target — MSE is super sensitive (use Huber loss or trees)",
     "You skip scaling/checking assumptions — model will silently underperform"]
  )}

  ${vs("vs alternatives", [
    ["", "Linear Reg", "Ridge/Lasso", "Random Forest", "XGBoost"],
    ["Interpretability", "Best", "Best", "Medium (feature_importances)", "Medium (SHAP)"],
    ["Handles non-linearity", "No", "No", "Yes", "Yes"],
    ["Needs scaling", "Helps (required for Ridge/Lasso)", "Required", "No", "No"],
    ["Speed to train", "Fastest", "Fastest", "Moderate", "Moderate"],
  ])}

  ${debug([
    ["R² is near 0", "Relationship isn't linear, or features don't correlate with target", "Try polynomial features OR switch to trees"],
    ["Coefficients are huge (1000s)", "Unscaled features with tiny ranges dominating", "StandardScaler before fitting"],
    ["Residual plot shows funnel shape", "Heteroscedasticity — variance grows with prediction", "Log-transform the target, or use weighted regression"],
    ["One feature has wildly different coef vs others", "Units/scale not normalized", "Always scale; or interpret with standardized betas"],
    ["Model performs worse than predicting the mean", "Your X and y don't relate, or severe data leakage", "Check correlations; sanity-check data pipeline"],
  ])}
`);

GUIDES['p3-poly'] = dg("Decision guide — Polynomial Regression", `
  ${whenUse(
    ["Data shows clear curvature but you want a linear model's interpretability",
     "You suspect specific interactions between 2-3 features",
     "Combined with Lasso to auto-select which polynomial terms matter (see §2.6)",
     "Feature count is small (polynomial explosion kills you with 20+ features)"],
    ["Feature count is high — degree-2 on 20 features = 230 terms",
     "You don't regularize — guaranteed overfitting at degree ≥ 3",
     "You want extrapolation — polynomials go wild outside training range",
     "Trees are on the table — they capture non-linearity without feature explosion"]
  )}

  ${debug([
    ["Test error skyrockets at high degree", "Overfitting from polynomial explosion", "Regularize (Ridge/Lasso) OR reduce degree to 2-3"],
    ["Coefficients are astronomical", "Unscaled polynomial features (x² can be huge)", "Scale AFTER polynomial expansion, not before"],
    ["Prediction is nonsense for new points outside training range", "Polynomial extrapolation", "Cap predictions OR use trees"],
    ["Degree 2 works, degree 3 destroys performance", "Classic overfitting", "Stop at 2-3, never higher without heavy regularization"],
  ])}

  <div class="callout tip"><div class="callout-title">Rule of thumb</div>
  <p>Degree 2 + Lasso + scaling in a Pipeline is the production-safe way to use polynomial features. Anything else is asking for trouble.</p></div>
`);

GUIDES['p3-dt-reg'] = dg("Decision guide — Decision Tree Regression", `
  ${whenUse(
    ["You need a maximally interpretable non-linear model (you can literally walk the tree)",
     "Mixed feature types (numeric + categorical) with no preprocessing fuss",
     "Quick diagnostic to see which features dominate",
     "As a baseline before ensembling (RF/XGBoost)"],
    ["You want to deploy it as-is — single trees overfit badly",
     "Performance matters more than interpretability — use RF or XGBoost",
     "Dataset has &lt;100 samples — tree will memorize"]
  )}

  ${debug([
    ["Perfect training accuracy, terrible test accuracy", "Tree is memorizing — no depth/leaf limit", "Set max_depth=5-10, min_samples_leaf=10+"],
    ["Tree with just 1 split", "max_depth=1 or data uninformative", "Raise max_depth; check feature relevance"],
    ["Prediction is a single value (regression)", "Tree is collapsing to a single leaf", "Lower min_samples_leaf, increase max_depth"],
    ["Different tree each run", "No random_state set", "Pass random_state=42 for reproducibility"],
  ])}
`);

GUIDES['p3-rf-reg'] = dg("Decision guide — Random Forest Regression", `
  ${whenUse(
    ["Default go-to for tabular data when you don't know what to use",
     "You want good performance without heavy tuning",
     "Need feature importance for free",
     "Data has missing values or outliers (trees handle both better than linear)",
     "Parallel training matters (trees are embarrassingly parallel)"],
    ["Extrapolation matters — trees can't predict outside training range",
     "Dataset is huge (&gt;1M rows) — LightGBM will be 10× faster",
     "You need the single best model — XGBoost usually wins 1-3%",
     "Model size matters — 500 trees can be hundreds of MB"]
  )}

  ${vs("RF vs XGBoost vs LightGBM", [
    ["", "Random Forest", "XGBoost", "LightGBM"],
    ["Tuning required", "Minimal", "Significant", "Significant"],
    ["Training speed", "Fast (parallel)", "Moderate", "Fastest"],
    ["Best accuracy", "Good", "Usually best", "Usually matches XGBoost"],
    ["Handles &gt;1M rows", "Slow", "OK", "Best"],
    ["First try", "Yes — safe default", "For peak performance", "For peak performance on big data"],
  ])}

  ${hparams([
    ["n_estimators", "Number of trees — more = better & slower", "Start 100, increase to 200-500. Diminishing returns past 500."],
    ["max_depth", "Tree depth limit", "10-20 for regression; None lets trees go deep (risk of overfitting but often fine)"],
    ["min_samples_leaf", "Minimum samples per leaf", "Larger = smoother model. Try 5-20 for noisy data."],
    ["max_features", "Features considered per split", "'sqrt' is standard. 1.0 (all features) removes decorrelation benefit."],
    ["n_jobs", "Parallel cores", "-1 always; otherwise you're wasting CPU"],
  ])}

  ${debug([
    ["OOB score is low, test score also low", "Underfitting", "More trees, deeper trees"],
    ["Training takes forever", "Too many trees with no n_jobs", "Set n_jobs=-1; reduce n_estimators"],
    ["Memory error on big data", "Forest is storing all trees", "Fewer/shallower trees, or switch to LightGBM"],
    ["Feature importance shows ID columns as top features", "Leakage — unique identifiers shouldn't be predictive", "Drop the ID column"],
  ])}
`);

GUIDES['p3-xgb-reg'] = dg("Decision guide — XGBoost Regression", `
  ${whenUse(
    ["Tabular data competitions — still the winner on most Kaggle tabular tasks",
     "You've got time to tune (RF is faster to try)",
     "Need built-in regularization (reg_alpha L1, reg_lambda L2)",
     "Handling imbalanced classes (scale_pos_weight)",
     "Want best-in-class single-model performance"],
    ["Training speed matters and you're on huge data (use LightGBM)",
     "You need deep learning — images, text, sequences",
     "Interpretability is critical — RF feature importance is cleaner, or use SHAP"]
  )}

  ${hparams([
    ["n_estimators", "Number of boosting rounds", "With early_stopping_rounds, set this high (1000+) and let it stop"],
    ["learning_rate", "How much each tree contributes (η)", "0.01-0.1. Lower = more trees needed but better generalization."],
    ["max_depth", "Tree depth", "3-8 typical. Start at 6. Deeper overfits fast in boosting."],
    ["subsample", "Row sampling per tree", "0.7-0.9 for regularization"],
    ["colsample_bytree", "Column sampling per tree", "0.7-0.9"],
    ["reg_alpha (L1)", "L1 regularization (sparsity)", "Try 0, 0.1, 1, 10 if overfitting"],
    ["reg_lambda (L2)", "L2 regularization", "Default 1 is fine; raise if overfitting"],
    ["min_child_weight", "Min sum of hessian per leaf", "Higher = more conservative. Try 1, 3, 5, 7."],
  ])}

  ${debug([
    ["Model wildly overfits", "Too deep + high LR + no early stopping", "max_depth=4, lr=0.05, use early_stopping_rounds=50"],
    ["Training is slow", "tree_method='exact' on big data", "Use tree_method='hist' or 'gpu_hist'"],
    ["Early stopping triggers at round 5", "LR too high", "Lower learning_rate to 0.01-0.05"],
    ["Validation score jumps around", "Too few samples per leaf; LR too high", "Increase min_child_weight, lower LR"],
    ["Predictions are all the same value", "Data/pipeline issue; model collapsed", "Check X_train has variance; check no leakage in preprocessing"],
  ])}

  <div class="callout tip"><div class="callout-title">Practical tuning order</div>
  <p>(1) Set <code>learning_rate=0.05</code> and huge <code>n_estimators</code> + early stopping. (2) Tune <code>max_depth</code> and <code>min_child_weight</code> on a grid. (3) Tune <code>subsample</code> and <code>colsample_bytree</code>. (4) Add regularization <code>reg_alpha</code>/<code>reg_lambda</code> if still overfitting. (5) Lower LR to 0.01 for final model. Usually gets within 0.5% of fully optimized.</p></div>
`);

GUIDES['p3-svr'] = dg("Decision guide — Support Vector Regression", `
  ${whenUse(
    ["Small datasets (&lt;10k rows) with non-linear patterns",
     "Robust to outliers is a priority (epsilon-insensitive loss ignores small errors)",
     "High-dimensional but few samples (gene expression, spectroscopy)"],
    ["Dataset is large (&gt;50k) — training is O(n²) to O(n³)",
     "You need probability outputs",
     "Interpretability matters — SVR is a black box",
     "You need online/incremental learning"]
  )}

  ${debug([
    ["Training never finishes", "Dataset too large", "Subsample, or switch to LinearSVR or SGDRegressor"],
    ["Predictions are constant", "Kernel gamma too low", "Increase gamma, or use 'scale'"],
    ["Overfits dramatically", "C too high", "Lower C (try 0.1, 1)"],
    ["Underfits", "C too low, or epsilon too wide", "Raise C, shrink epsilon"],
    ["Forgot to scale", "SVMs are distance-based", "Always StandardScaler first"],
  ])}
`);

GUIDES['p3-knn-reg'] = dg("Decision guide — KNN Regression", `
  ${whenUse(
    ["Quick baseline with no assumptions about data shape",
     "Data is smooth and locally consistent (neighbors really do predict well)",
     "Small dataset where training time is a non-issue",
     "Recommendation-like tasks (similar items have similar values)"],
    ["Dataset is big (&gt;50k rows) — inference is O(n) per query",
     "Features are high-dimensional (curse of dimensionality ruins distances)",
     "You didn't scale — guaranteed failure"]
  )}

  ${debug([
    ["Predictions are noisy", "k too small — using 1-2 neighbors", "Increase k to 5-15"],
    ["Predictions are too smooth (underfit)", "k too large", "Decrease k; try weights='distance'"],
    ["Inference is painfully slow", "Brute-force distance on large data", "Use algorithm='ball_tree' or 'kd_tree'"],
    ["Terrible performance", "Didn't scale features", "StandardScaler before KNN — always"],
  ])}
`);

// ============================================================
// PART 4 — CLASSIFICATION
// ============================================================

GUIDES['p4-logistic'] = dg("Decision guide — Logistic Regression", `
  ${whenUse(
    ["Baseline for any binary classification problem — always try this first",
     "Need calibrated probabilities (outputs are already ~calibrated)",
     "Required for regulated domains (directly interpretable)",
     "Text classification with TF-IDF (surprisingly strong)",
     "Fast inference matters"],
    ["Classes are not linearly separable in original or transformed space",
     "You need to capture complex feature interactions without feature engineering",
     "Dataset is huge with complex patterns — trees win"]
  )}

  ${hparams([
    ["C", "Inverse of regularization strength", "Lower C = more regularization. Try 0.01, 0.1, 1, 10"],
    ["penalty", "L1, L2, or elasticnet", "L2 default; L1 for sparsity; elasticnet needs l1_ratio"],
    ["solver", "Optimization algorithm", "'liblinear' for small+L1; 'lbfgs' default; 'saga' for elasticnet or big data"],
    ["class_weight", "Per-class loss weighting", "'balanced' for imbalanced data"],
    ["max_iter", "Optimizer iterations", "1000+ if you see ConvergenceWarning"],
  ])}

  ${debug([
    ["ConvergenceWarning", "max_iter too low OR features unscaled", "max_iter=1000 AND StandardScaler"],
    ["Accuracy stuck at majority class rate", "Severe class imbalance + no class_weight", "class_weight='balanced' OR use SMOTE"],
    ["All predictions are one class", "C is too small (over-regularized) OR imbalance", "Raise C; balance classes"],
    ["Probabilities cluster at 0 or 1 only", "Model is too confident — possible leakage", "Check for leaky features; calibrate with CalibratedClassifierCV"],
  ])}
`);

GUIDES['p4-dt-cls'] = dg("Decision guide — Decision Tree Classification", `
  ${whenUse(
    ["You need a visual, explainable model",
     "Mixed numeric + categorical features",
     "Quick baseline or feature importance diagnostic",
     "Need to explain every decision to non-technical stakeholders"],
    ["Production accuracy is the priority — use RF/XGBoost",
     "Dataset is small (&lt;200 rows) — tree will memorize",
     "Classes are linearly separable — LR is simpler"]
  )}

  ${debug([
    ["Perfect train, poor test", "Overfitting; unlimited depth", "max_depth=5-10, min_samples_leaf=20+"],
    ["Tree predicts majority class everywhere", "min_samples_leaf too high OR imbalance", "Lower min_samples_leaf; use class_weight='balanced'"],
    ["Splits on irrelevant-looking features", "Could be right — or feature leakage", "Sanity-check via feature_importances_; investigate leak"],
  ])}
`);

GUIDES['p4-rf-cls'] = dg("Decision guide — Random Forest Classification", `
  ${whenUse(
    ["Default go-to for tabular classification",
     "Need solid performance without heavy tuning",
     "Data has missing values, outliers, mixed types",
     "You want feature importance for free"],
    ["Accuracy is 0.1% from winning — XGBoost usually gets that last edge",
     "Text classification — linear + TF-IDF is stronger",
     "Images — use CNN",
     "You need probability calibration — RF probabilities are skewed toward 0 and 1"]
  )}

  ${debug([
    ["Probabilities don't feel calibrated (too confident)", "Known RF weakness", "Wrap in CalibratedClassifierCV (method='isotonic')"],
    ["Minority class recall is near 0", "Imbalance", "class_weight='balanced', or SMOTE, or BalancedRandomForestClassifier"],
    ["OOB score &lt;&lt; test score", "Possible data leakage", "Re-check train/test split; no duplicates across splits"],
    ["Slow inference", "Too many trees or deep trees", "Reduce n_estimators; set max_depth"],
  ])}

  ${hparams([
    ["n_estimators", "Number of trees", "100-500; diminishing returns past 500"],
    ["class_weight", "Rebalances loss per class", "'balanced' for imbalanced; custom dict for fine control"],
    ["max_features", "Features per split", "'sqrt' (classification default); lower = more randomness"],
    ["min_samples_leaf", "Min samples per leaf", "1 = default; raise to 5-20 to regularize"],
  ])}
`);

GUIDES['p4-xgb-cls'] = dg("Decision guide — XGBoost Classification", `
  ${whenUse(
    ["Peak performance on tabular classification",
     "Imbalanced data (scale_pos_weight handles it natively)",
     "Competitions and production when you have tuning budget",
     "Need regularization knobs (reg_alpha, reg_lambda)"],
    ["Small dataset (&lt;500 rows) — RF is less finicky",
     "You need a simple, quick baseline",
     "Non-tabular (text, images, sequences)"]
  )}

  ${debug([
    ["Overfitting despite early stopping", "LR too high, max_depth too deep", "lr=0.03, max_depth=4, min_child_weight=5+"],
    ["Minority class recall near 0", "Imbalanced + no scale_pos_weight", "scale_pos_weight = (neg/pos). Try values 2-10× that."],
    ["Validation loss unstable", "LR too high or too few samples per leaf", "Lower LR, raise min_child_weight"],
    ["Probabilities are miscalibrated", "XGBoost classification is usually OK but can skew", "CalibratedClassifierCV (sigmoid method) if critical"],
    ["Slow on big data", "tree_method='exact'", "tree_method='hist' — usually 5-10× faster"],
  ])}

  <div class="callout tip"><div class="callout-title">Imbalanced classification with XGBoost</div>
  <p>Either (a) <code>scale_pos_weight = neg_count / pos_count</code>, or (b) <code>sample_weight</code> per-row for fine control, or (c) don't touch weighting and set <code>eval_metric='aucpr'</code> (area under PR curve) which optimizes for the minority class naturally. Usually (a) + (c) together is the sweet spot.</p></div>
`);

GUIDES['p4-svm'] = dg("Decision guide — Support Vector Machine", `
  ${whenUse(
    ["Small to medium datasets (&lt;50k rows)",
     "High-dimensional, few samples (text with TF-IDF, bioinformatics)",
     "Clear margin exists between classes",
     "You need a strong non-linear classifier and have tuning time"],
    ["Dataset is large — training is O(n²) to O(n³)",
     "You need probabilities fast — probability=True makes SVC 5× slower",
     "Interpretability is critical",
     "You're in a hurry — XGBoost will usually match with less pain"]
  )}

  ${hparams([
    ["C", "Regularization (smaller = more regularization)", "Log grid: 0.01, 0.1, 1, 10, 100"],
    ["kernel", "Similarity function", "'rbf' default; 'linear' for high-dim sparse; 'poly' rare"],
    ["gamma", "RBF kernel width", "'scale' default; higher = tighter fit (overfitting risk)"],
    ["class_weight", "Imbalance handling", "'balanced' for skewed classes"],
  ])}

  ${debug([
    ["Training never finishes", "Dataset too big OR C too high", "Subsample; use LinearSVC; lower C"],
    ["All predictions are one class", "C too low OR imbalance", "Raise C; class_weight='balanced'"],
    ["Forgot to scale", "Kernel-based SVM is distance-based", "StandardScaler ALWAYS"],
    ["predict_proba is slow", "probability=True uses 5-fold CV internally", "Only set it when you actually need probabilities"],
  ])}
`);

GUIDES['p4-knn-cls'] = dg("Decision guide — KNN Classification", `
  ${whenUse(
    ["Quick baseline with no training time",
     "Decision boundaries are irregular but local (neighbors actually predict well)",
     "Small dataset, low dimensional"],
    ["Big dataset — inference is O(n) per query",
     "High-dim data — curse of dimensionality",
     "Real-time inference required",
     "Feature scales vary and you didn't scale"]
  )}

  ${debug([
    ["Noisy predictions", "k too small", "Try k=5, 7, 11 (odd numbers avoid ties)"],
    ["Missing minority class entirely", "k too large OR class_weight issue", "Lower k; use weights='distance'"],
    ["Slow inference on big data", "Brute-force distance", "algorithm='ball_tree' or 'kd_tree'; or switch models"],
    ["Terrible with many features", "Curse of dimensionality", "PCA first, or switch to trees"],
  ])}
`);

GUIDES['p4-nb'] = dg("Decision guide — Naive Bayes", `
  ${whenUse(
    ["Text classification (spam, sentiment, topic) — MultinomialNB + counts is shockingly strong",
     "Need a lightning-fast baseline",
     "Tiny dataset — NB trains in one pass with few params",
     "Real-time inference at scale"],
    ["Features are strongly correlated — 'naive' assumption breaks down",
     "You need calibrated probabilities (NB is notoriously over-confident)",
     "Non-text tabular — trees usually dominate"]
  )}

  ${vs("Which Naive Bayes variant?", [
    ["", "Data type", "Typical use"],
    ["GaussianNB", "Continuous features, roughly normal", "Quick tabular baseline"],
    ["MultinomialNB", "Count/TF data (non-negative integers)", "Text classification with BoW/TF"],
    ["BernoulliNB", "Binary features (presence/absence)", "Short-text classification"],
    ["ComplementNB", "Imbalanced text data", "News categorization with skewed classes"],
  ])}

  ${debug([
    ["MultinomialNB crashes on negative values", "TF-IDF has negative values? No — but normalization can cause issues", "Use raw counts OR switch to ComplementNB"],
    ["Probabilities are 0.999 or 0.001 only", "NB overconfident by design", "CalibratedClassifierCV if probs matter; otherwise ignore"],
    ["Zero probability for a class", "Unseen feature in class during training", "alpha=1 Laplace smoothing (default — don't set alpha=0)"],
  ])}
`);

GUIDES['p4-stacking'] = dg("Decision guide — Stacking & Voting", `
  ${whenUse(
    ["Kaggle / competition — that last 0.5-2% matters",
     "You have 3+ strong models with different inductive biases",
     "Inference latency isn't critical",
     "You've already exhausted single-model tuning"],
    ["Production system with latency budgets — stacking multiplies inference cost",
     "You haven't tuned the base models yet — stack weak models = weak ensemble",
     "The best single model already satisfies requirements — don't add complexity",
     "Base models are all the same family (all trees) — minimal diversity benefit"]
  )}

  ${vs("Voting vs Stacking", [
    ["", "Voting (soft)", "Stacking"],
    ["Complexity", "Low — just average probs", "Higher — trains meta-model"],
    ["Typical gain", "0.5-1%", "1-2%"],
    ["Risk of overfitting", "Low", "Moderate — meta-model can overfit"],
    ["Interpretability", "Medium", "Low"],
    ["First try?", "Yes — quick win", "Only if voting doesn't satisfy"],
  ])}

  ${debug([
    ["Stacked model is WORSE than best base model", "Meta-model overfit; base models too similar", "Use cv=5+ in StackingClassifier; diversify base models"],
    ["Meta-model thinks one base model is 'best' and ignores others", "Base models too similar in outputs", "Add a kernel model (SVM) or different family (KNN, NB)"],
    ["Voting doesn't improve over best base", "Averaging similar-but-inferior models drags best one down", "Drop weakest model; switch to weighted voting"],
  ])}
`);

// ============================================================
// PART 5 — UNSUPERVISED
// ============================================================

GUIDES['p5-kmeans'] = dg("Decision guide — K-Means", `
  ${whenUse(
    ["You know roughly how many clusters you want",
     "Clusters are roughly spherical and equally-sized",
     "Need a fast, simple clustering baseline",
     "Data is well-scaled and moderate-dimensional"],
    ["Clusters have irregular shapes or varying density (use DBSCAN)",
     "You don't know K — hierarchical lets you visualize",
     "Outliers are expected — K-Means drags centers toward them",
     "Data is high-dimensional without PCA first"]
  )}

  ${debug([
    ["Different clusters each run", "Sensitive to random init", "n_init=10 (already default in newer sklearn); set random_state"],
    ["Elbow is unclear", "No distinct K — data may not cluster well", "Silhouette score OR accept data is continuous"],
    ["One giant cluster + tiny ones", "Outliers dragging centers; or scale issue", "RobustScaler; remove outliers; try DBSCAN"],
    ["Converges slowly", "Huge dataset", "Use MiniBatchKMeans"],
    ["Clusters don't match intuition", "Wrong K, unscaled features, or data doesn't have natural clusters", "Try different K, scale features, visualize with PCA first"],
  ])}
`);

GUIDES['p5-hier'] = dg("Decision guide — Hierarchical Clustering", `
  ${whenUse(
    ["You don't know K and want to decide from a dendrogram",
     "Small/medium datasets (&lt;10k rows) — O(n²) memory",
     "Clusters have hierarchy (taxonomy, phylogeny)",
     "You need reproducibility without random init"],
    ["Dataset &gt; 10k rows — memory becomes a problem",
     "You need to assign new points later (hierarchical doesn't predict)",
     "Clusters aren't nested/hierarchical in nature"]
  )}

  ${debug([
    ["Out of memory error", "O(n²) distance matrix", "Sample down to ~5k rows; use MiniBatchKMeans instead"],
    ["Dendrogram has no clear cut point", "Data may not be hierarchically clustered", "Try DBSCAN or accept continuous structure"],
    ["Results look wildly different with different linkage", "Linkage method matters a lot", "'ward' is usually safest; 'average' for non-Euclidean"],
  ])}
`);

GUIDES['p5-dbscan'] = dg("Decision guide — DBSCAN", `
  ${whenUse(
    ["Clusters have irregular shapes (crescents, rings, spirals)",
     "You want noise detection built in",
     "You don't know K in advance",
     "You expect outliers and want them flagged"],
    ["Clusters have varying densities — DBSCAN struggles with that",
     "Dataset is very high-dimensional — distance becomes meaningless",
     "You need every point assigned to a cluster (no noise label)",
     "You don't know eps and min_samples — tuning is harder than K"]
  )}

  ${debug([
    ["Everything is noise (label -1)", "eps too small", "Use k-distance plot to pick eps; try 2× larger"],
    ["All points in one cluster", "eps too large", "Shrink eps"],
    ["Varying cluster density kills performance", "Fundamental DBSCAN limitation", "Try HDBSCAN — handles varying density"],
    ["Dimensionality curse", "High-dim Euclidean distance useless", "PCA first, or use cosine distance"],
  ])}

  <div class="callout tip"><div class="callout-title">Picking eps</div>
  <p>Plot distances to the k-th nearest neighbor for each point, sorted. The "elbow" of that curve is a good eps. min_samples = 2 × n_features is a common starting point.</p></div>
`);

GUIDES['p5-pca'] = dg("Decision guide — PCA", `
  ${whenUse(
    ["&gt;50 features and you want to speed up training",
     "Visualization of high-dim data (use 2-3 components)",
     "Removing multicollinearity for linear models",
     "Denoising — small components often capture noise",
     "Before distance-based models on wide data"],
    ["You need interpretable features — PCs are linear combinations",
     "Your model doesn't care about dimensionality (trees don't)",
     "You forgot to scale — PCA becomes dominated by high-variance features",
     "Relationships are non-linear — try t-SNE or UMAP for visualization; autoencoders for reduction"]
  )}

  ${debug([
    ["First PC captures 90% variance", "Likely one feature has dominant scale", "Scale with StandardScaler first — ALWAYS"],
    ["Components are meaningless", "PCs are linear combos — sometimes not interpretable", "That's expected. If you need interpretability, use feature selection instead"],
    ["PCA makes downstream model worse", "Removed useful signal along with noise", "Keep more components (95% variance) or skip PCA"],
    ["t-SNE plot looks different every run", "t-SNE has random init and is non-deterministic", "Set random_state; use UMAP if reproducibility matters"],
  ])}
`);

// ============================================================
// PART 7 — EVALUATION (light touches)
// ============================================================

GUIDES['p7-cv'] = dg("Decision guide — Cross-Validation Strategy", `
  ${vs("Which CV split?", [
    ["Situation", "Use", "Why"],
    ["Binary/multi-class classification", "StratifiedKFold", "Preserves class ratio per fold"],
    ["Regression", "KFold", "No classes to stratify"],
    ["Time series", "TimeSeriesSplit", "Never let future leak into training"],
    ["Grouped data (e.g., multiple rows per patient)", "GroupKFold", "All rows for a group stay together"],
    ["Tiny dataset (&lt;100)", "LeaveOneOut", "Max data usage but slow and high-variance"],
    ["Nested hyperparameter tuning", "Nested CV (outer + inner)", "Unbiased performance estimate; expensive"],
  ])}

  ${debug([
    ["CV scores have huge variance across folds", "Dataset too small OR not stratified", "Stratify; average more folds; check for rare classes"],
    ["CV mean >> test set score", "Data leakage OR distribution shift", "Check pipeline — scaler fit inside CV loop; re-examine test set"],
    ["Training one fold takes forever", "cv=10 with heavy model", "cv=5; or subsample for tuning"],
  ])}
`);

GUIDES['p7-tuning'] = dg("Decision guide — Hyperparameter Tuning Strategy", `
  ${vs("Which search method?", [
    ["Situation", "Use", "Why"],
    ["&lt; 50 combinations, all worth trying", "GridSearchCV", "Exhaustive"],
    ["Many hyperparams, continuous ranges", "RandomizedSearchCV", "Finds ~90% of peak in far fewer fits"],
    ["Expensive training (DL, big XGBoost)", "Optuna / scikit-optimize", "Bayesian — learns which regions are promising"],
    ["Very many hyperparams + big compute", "Hyperband / BOHB", "Early-stops bad configs"],
  ])}

  <h4>Practical tuning order (for XGBoost, similar for LGBM)</h4>
  <ol>
    <li>Fix <code>learning_rate=0.05</code> and large <code>n_estimators</code> with early stopping.</li>
    <li>Tune <code>max_depth</code> (3-8) and <code>min_child_weight</code> (1-10).</li>
    <li>Tune <code>subsample</code> and <code>colsample_bytree</code> (0.6-1.0).</li>
    <li>Tune <code>reg_alpha</code> and <code>reg_lambda</code> if overfitting.</li>
    <li>Lower <code>learning_rate</code> to 0.01 and increase <code>n_estimators</code> proportionally for final model.</li>
  </ol>

  ${debug([
    ["GridSearch takes forever", "Factorial blowup", "Switch to RandomizedSearchCV or Optuna"],
    ["Best params always on boundary of search range", "Range too narrow", "Expand range past current best — signal to explore further"],
    ["Best CV model performs worse on test", "Overfit to CV folds via excessive tuning", "Use nested CV; reduce search space"],
    ["Tuning helps val by 1% but not test", "Hyperparam variance; luck", "That 1% is probably noise"],
  ])}
`);

// ============================================================
// PART 8 — DEEP LEARNING
// ============================================================

GUIDES['p8-intro'] = dg("Decision guide — When to reach for deep learning", `
  ${whenUse(
    ["Unstructured data: images, audio, text, video",
     "Very large labeled datasets (&gt;100k examples)",
     "Transfer learning from a pretrained model available for your domain",
     "Sequential structure matters (time series, text)",
     "You need end-to-end learning from raw inputs"],
    ["Tabular data — XGBoost/LightGBM almost always win",
     "Small dataset (&lt;5k) — DL needs data; classical ML is more sample-efficient",
     "Interpretability is critical",
     "You don't have GPU access",
     "Latency is tight — inference cost is much higher"]
  )}

  <div class="callout tip"><div class="callout-title">The honest hierarchy for your use cases</div>
  <p><strong>FairWrench / mechanic estimates:</strong> OCR is deep learning (use a pretrained model, don't train). Downstream reasoning is LLM-based. The "fairness scoring" logic = XGBoost or rules, NOT a custom neural net.<br>
  <strong>Lockheed predictive maintenance:</strong> Start with XGBoost on engineered features. Add LSTM only if XGBoost plateaus and you have lots of data.<br>
  <strong>SAR object detection:</strong> DL is the right tool here — transfer from pretrained DETR/YOLO.</p></div>
`);

GUIDES['p8-mlp'] = dg("Decision guide — MLPs", `
  ${whenUse(
    ["As a head on top of learned embeddings (BERT → MLP, CNN → MLP)",
     "Tabular tasks where you want to compare DL to XGBoost honestly",
     "Large tabular dataset (&gt;1M rows) with continuous features"],
    ["Small tabular data — XGBoost/RF almost always win",
     "Sequential data (use RNNs/Transformers)",
     "Spatial data like images (use CNNs)"]
  )}

  ${debug([
    ["Loss diverges (NaN)", "LR too high", "Lower LR to 1e-4; gradient clipping; check for bad inputs"],
    ["Loss plateaus immediately", "LR too low OR dead ReLUs", "Raise LR; try LeakyReLU/GELU"],
    ["Train loss drops, val loss doesn't", "Overfitting", "More dropout (0.3-0.5); weight decay; early stopping; more data"],
    ["Everything predicts the mean/majority class", "Initialization issue or LR too high early", "Use nn.init.kaiming_normal_; warm up LR"],
    ["Training is too slow", "Batch too small for GPU", "Batch size 128-512 for MLPs if memory allows; use mixed precision"],
  ])}
`);

GUIDES['p8-cnn'] = dg("Decision guide — CNNs", `
  ${whenUse(
    ["Images (classification, detection, segmentation)",
     "Local spatial patterns matter (medical imaging, satellite, SAR)",
     "Translation invariance is a good prior for your task",
     "You have access to a pretrained CNN for transfer learning"],
    ["Non-image data where spatial locality doesn't apply",
     "Very large images where transformers (Swin, ViT) now dominate",
     "Real-time on edge devices without optimization (use MobileNet/EfficientNet)"]
  )}

  ${debug([
    ["Loss not decreasing", "LR issue, bad initialization, or data not normalized", "Use ImageNet normalization stats; LR 1e-3 with Adam"],
    ["Training slow per epoch", "Small batch or CPU", "Batch 128+, use GPU, mixed precision"],
    ["Val acc plateaus at 50-60%", "Underfitting — model too small or not enough data", "Transfer learning with pretrained backbone"],
    ["Works on clean data, fails on rotated/dark images", "Augmentation missing", "RandomRotation, ColorJitter, RandomHorizontalFlip"],
    ["Weird artifacts in outputs", "Padding or kernel size mismatch", "Check conv padding/stride; use torchinfo.summary to verify shapes"],
  ])}
`);

GUIDES['p8-rnn'] = dg("Decision guide — RNNs / LSTMs", `
  ${whenUse(
    ["Time series forecasting (see §11.4)",
     "Sensor data, control systems, IoT",
     "Small-to-medium sequence lengths (&lt;500 steps)",
     "Causal/autoregressive needed and compute is tight"],
    ["NLP — transformers beat LSTMs on almost every task",
     "Very long sequences (attention handles better)",
     "You have lots of data and compute — transformers scale better"]
  )}

  ${debug([
    ["Gradient explodes (NaN)", "Classic RNN problem", "Gradient clipping (clip_grad_norm_=1.0); switch to LSTM/GRU"],
    ["Vanishing gradient (no learning on long sequences)", "Sequence too long for LSTM", "Attention; truncate sequences; hierarchical model"],
    ["Slow training", "Sequential computation can't parallelize", "Smaller hidden dim; shorter sequences; try GRU (faster than LSTM)"],
    ["Val loss never drops", "Too little data, or model too small", "More data; bidirectional if task allows; increase hidden_dim"],
  ])}
`);

GUIDES['p8-transformer'] = dg("Decision guide — Transformers", `
  ${whenUse(
    ["NLP tasks at all scales (use pretrained)",
     "Long sequences where LSTMs struggle",
     "Multi-modal tasks (text + image)",
     "You have pretrained weights available — never train from scratch"],
    ["Tiny datasets without pretrained models — overfits instantly",
     "Tight latency/compute budgets — transformers are expensive",
     "Very simple tasks where LR + TF-IDF is enough"]
  )}

  ${debug([
    ["Fine-tuning destroys pretrained weights", "LR too high", "2e-5 to 5e-5; warmup schedule"],
    ["Val loss increases after 1-2 epochs", "Fine-tuning overfits fast", "Only 2-5 epochs; early stopping; lower LR"],
    ["Out of memory", "Batch size too big for hardware", "Gradient accumulation; mixed precision; smaller model (distilBERT)"],
    ["Training is slow", "No gradient accumulation, FP32", "Mixed precision (bf16/fp16); gradient checkpointing if memory-bound"],
  ])}

  <div class="callout tip"><div class="callout-title">Fine-tuning rules of thumb</div>
  <p>LR 2e-5 to 5e-5. Batch 16-32. Epochs 2-5 (more = overfit). Use warmup (10% of steps). AdamW optimizer with weight_decay=0.01. Mixed precision (bf16 on A100/H100, fp16 otherwise).</p></div>
`);

// ============================================================
// PART 9 — NLP
// ============================================================

GUIDES['p9-basics'] = dg("Decision guide — How much text preprocessing?", `
  ${vs("By model type", [
    ["Model", "Lowercase", "Remove punct", "Stopwords", "Stem/lemmatize"],
    ["TF-IDF + Linear/NB", "Yes", "Yes", "Yes", "Optional"],
    ["Word2Vec / GloVe", "Yes", "Yes", "No", "No"],
    ["BERT / transformers", "No — tokenizer handles it", "No", "No", "No"],
    ["GPT-style LLMs", "No", "No", "No", "No"],
  ])}

  <div class="callout warn"><div class="callout-title">Don't over-preprocess for transformers</div>
  <p>BERT was trained on proper-cased, punctuated, stopword-rich text. Stripping these hurts performance. Only normalize for classical pipelines.</p></div>
`);

GUIDES['p9-tfidf'] = dg("Decision guide — When is TF-IDF enough?", `
  ${whenUse(
    ["Small dataset (&lt;10k labeled examples)",
     "Need fast inference on CPU",
     "Interpretable model required (top features per class)",
     "Baseline before reaching for BERT",
     "Topic classification, spam detection, sentiment on reviews"],
    ["Need to understand context/semantics (negation, sarcasm)",
     "Very short texts (few words) — sparse vectors don't help",
     "Multilingual — TF-IDF treats translations as totally different",
     "Task requires reasoning, not just keyword patterns"]
  )}

  ${debug([
    ["Model accuracy poor", "Vocab too small/large, or domain mismatch", "Tune max_features, min_df, max_df; add bigrams (ngram_range=(1,2))"],
    ["High accuracy but brittle to rewording", "Pure keyword matching", "Move to sentence embeddings; add paraphrases to training"],
    ["Memory blows up", "Vocab size explosion", "max_features=10000-50000; min_df=2+; max_df=0.95"],
  ])}
`);

GUIDES['p9-embeddings'] = dg("Decision guide — Static vs contextual embeddings", `
  ${vs("Static vs contextual", [
    ["", "Word2Vec/GloVe (static)", "BERT/Sentence Transformers (contextual)"],
    ["Same word, different meanings", "Same vector", "Different vectors per context"],
    ["Speed", "Fast — lookup table", "Slower — forward pass"],
    ["Quality", "Good for similarity", "Better for everything"],
    ["Memory", "~1GB (GloVe full)", "~500MB (MiniLM)"],
    ["Default today", "Legacy", "Yes — use sentence-transformers"],
  ])}

  ${debug([
    ["Similar sentences have low cosine similarity", "Wrong embedding model for the task", "Use sentence-transformers (all-MiniLM-L6-v2 for speed, all-mpnet-base-v2 for quality)"],
    ["Out-of-vocab words (Word2Vec only)", "Static embeddings can't handle unseen words", "Use FastText (subword) or any transformer-based embedding"],
    ["Embeddings huge for your use case", "Default 768-dim", "Use smaller model: all-MiniLM-L6-v2 is 384-dim"],
  ])}
`);

GUIDES['p9-transformers-nlp'] = dg("Decision guide — Fine-tune vs zero-shot vs few-shot", `
  ${vs("Three approaches", [
    ["", "Zero-shot", "Few-shot (LLM)", "Fine-tuning (BERT)"],
    ["Training data needed", "0", "2-20 examples", "100+ labeled"],
    ["Accuracy", "OK", "Good", "Best"],
    ["Inference cost", "Moderate", "High (LLM API)", "Low"],
    ["Time to deploy", "Minutes", "Hours", "Days"],
    ["Best for", "Prototyping, rare labels", "Custom tasks with little data", "Production with labeled data"],
  ])}

  <h4>Decision order for a new NLP task</h4>
  <ol>
    <li><strong>Zero-shot classification</strong> with a pretrained pipeline — 5 minutes, establishes floor</li>
    <li><strong>Few-shot with LLM</strong> (Claude/GPT) — costs more but higher accuracy, no labeled data</li>
    <li><strong>TF-IDF + LR baseline</strong> once you have ~100 labels — fast, interpretable</li>
    <li><strong>Fine-tune DistilBERT</strong> once you have ~1000 labels — usually crushes prior approaches</li>
    <li><strong>Fine-tune RoBERTa/DeBERTa</strong> for peak performance if #4 isn't enough</li>
  </ol>

  ${debug([
    ["Fine-tuned BERT loses to TF-IDF + LR", "Tiny dataset; BERT overfit", "More data or use DistilBERT with more regularization"],
    ["Zero-shot performance unusable", "Labels don't match LLM's world-view", "Write better label descriptions; try few-shot"],
    ["LLM is expensive for inference", "Every prediction costs money", "Fine-tune a smaller model once you have labels"],
  ])}
`);

GUIDES['p9-rag'] = dg("Decision guide — RAG design choices", `
  ${vs("Chunking strategy", [
    ["Strategy", "Pros", "Cons", "Use when"],
    ["Fixed 500 chars", "Simple, fast", "Splits mid-sentence", "Quick prototypes"],
    ["Recursive (paragraph-aware)", "Respects boundaries", "Slightly variable sizes", "Default — use this"],
    ["Semantic", "Best retrieval quality", "Slow to ingest", "Static corpus, quality critical"],
    ["Parent-child", "Small chunks for retrieval, big for context", "More complex", "Documents with structure"],
  ])}

  ${vs("Retrieval strategy", [
    ["Strategy", "What it catches", "When"],
    ["Vector only", "Semantic matches", "Default"],
    ["BM25 only", "Exact keyword matches", "Rare — misses semantics"],
    ["Hybrid (vector + BM25)", "Both semantic and keyword", "Production — strongly recommended"],
    ["Hybrid + rerank", "Best quality, slower", "When hallucination is expensive"],
  ])}

  ${debug([
    ["Retriever returns irrelevant chunks", "Embedding model mismatch OR pure vector search", "Try hybrid + cross-encoder rerank"],
    ["LLM ignores retrieved context", "Prompt isn't explicit enough", "Prompt: 'Answer ONLY from the provided context. Say I don't know if not covered.'"],
    ["Chunks are too small (no context)", "Chunk size 200-300", "Increase to 500-1000; or use parent-child"],
    ["Chunks are too big (diluted relevance)", "Chunk size 2000+", "Decrease to 500; increase top_k to 5-10"],
    ["Still hallucinates despite RAG", "LLM filling gaps with parametric knowledge", "Use smaller temperature; explicit 'don't know' instruction; guardrails"],
    ["Latency unacceptable", "Too many retrieval + rerank steps", "Cache frequent queries; use smaller reranker"],
  ])}

  <div class="callout tip"><div class="callout-title">For your aerospace RAG project</div>
  <p>Technical docs have structure (sections, tables, figures). Use parent-child retrieval with recursive chunking by markdown headers. Add BM25 for exact part-number matching (vector search struggles with codes like "AS9100D"). For defense, always log retrieved sources alongside answers — auditability matters.</p></div>
`);

// ============================================================
// PART 10 — COMPUTER VISION
// ============================================================

GUIDES['p10-cnns'] = dg("Decision guide — Which CNN architecture?", `
  ${vs("Pick by constraints", [
    ["Constraint", "Recommendation", "Why"],
    ["General accuracy-speed tradeoff", "EfficientNet-B0 to B3", "Best Pareto frontier"],
    ["Fastest inference", "MobileNetV3 or EfficientNet-B0", "Mobile-optimized"],
    ["Modern CNN baseline", "ConvNeXt-Tiny", "CNNs fighting back vs transformers"],
    ["Limited data", "ResNet-50 pretrained", "Reliable transfer learning"],
    ["Huge dataset + compute", "ViT-L or Swin-B", "Transformers win at scale"],
    ["Medical imaging", "EfficientNet + domain pretrain", "Good transfer to medical"],
    ["Aerial/satellite (SAR, remote sensing)", "ResNet or Swin + task-specific pretrain", "Rotations matter — see §10.3"],
  ])}

  ${debug([
    ["Transfer learning not helping", "Domain too different from ImageNet", "Try domain-specific pretrained (radimagenet for medical; SatlasPretrain for satellite)"],
    ["Model size blocks deployment", "ResNet-50 = 100MB", "Distill to smaller; quantize INT8; prune"],
    ["Inference slow on production", "Pytorch overhead", "Export to ONNX or TensorRT; batch inputs"],
  ])}
`);

GUIDES['p10-detection'] = dg("Decision guide — Object Detection models", `
  ${vs("YOLO vs DETR vs Mask R-CNN", [
    ["", "YOLO (v8/v9/v11)", "DETR family", "Faster/Mask R-CNN"],
    ["Speed", "Fastest", "Moderate", "Slow"],
    ["Accuracy", "Excellent with modern YOLOs", "SOTA", "Good"],
    ["Training simplicity", "Simplest (Ultralytics)", "Moderate", "Complex"],
    ["Rotated boxes (aerial/SAR)", "Limited — custom variant needed", "Oriented-DETR available", "MMRotate ecosystem"],
    ["Real-time", "Yes (30+ FPS)", "No (without optimization)", "No"],
    ["Small objects", "Struggles without tuning", "Better", "Best with FPN"],
    ["Best first try", "Yes", "For research/accuracy", "Legacy"],
  ])}

  ${debug([
    ["Misses small objects", "Image resolution too low; anchor sizes wrong", "Higher imgsz=1280; use FPN-based model; image tiling"],
    ["False positives everywhere", "Confidence threshold too low", "Raise threshold to 0.5+"],
    ["Rotated objects poorly detected (aerial)", "Axis-aligned boxes", "Use rotated-YOLO, Oriented-DETR, or mmrotate"],
    ["Training mAP is 0.9, test is 0.4", "Data leak or severe distribution shift", "Recheck splits; augment more aggressively"],
    ["Slow training on custom data", "Too many epochs with high LR", "Use Ultralytics defaults; monitor val loss with patience"],
  ])}

  <div class="callout tip"><div class="callout-title">For your DOTA/SAR project</div>
  <p>DOTA has oriented bounding boxes. Standard YOLO/DETR give axis-aligned boxes and underperform. Options: (1) Oriented R-CNN from mmrotate — most mature; (2) Rotated-YOLOv8 — faster; (3) Oriented-DETR — research angle. If Lockheed cares more about interpretability, pair with Grad-CAM or attention visualization in your writeup.</p></div>
`);

GUIDES['p10-segmentation'] = dg("Decision guide — Segmentation model choice", `
  ${vs("Task vs model", [
    ["Task", "Best model", "Alternative"],
    ["Semantic, medical", "U-Net with EfficientNet encoder", "DeepLabV3+"],
    ["Semantic, natural images", "DeepLabV3+ or SegFormer", "Mask2Former"],
    ["Instance segmentation", "Mask R-CNN", "Mask2Former (SOTA)"],
    ["Panoptic (semantic + instance)", "Mask2Former", "Panoptic DeepLab"],
    ["Zero-shot any object", "Segment Anything (SAM)", "SAM 2 for video"],
    ["Interactive labeling", "SAM with prompts", "Hand annotation"],
  ])}

  ${debug([
    ["Boundaries are blurry", "Loss function or upsampling issue", "Add Dice loss; use transpose conv or bilinear upsampling"],
    ["Class imbalance (small objects)", "Cross-entropy dominated by background", "Focal loss; weighted CE; Dice loss"],
    ["Mask R-CNN slow for video", "Per-frame inference", "YOLACT or SOLOv2 for real-time instance seg"],
  ])}
`);

GUIDES['p10-transfer'] = dg("Decision guide — Feature extraction vs fine-tuning", `
  ${vs("Strategy by dataset size", [
    ["Dataset size", "Strategy", "What to freeze"],
    ["&lt; 500 per class", "Feature extraction", "Freeze all, train only classifier head"],
    ["500-5000", "Partial fine-tuning", "Freeze early layers, train last block + head"],
    ["&gt; 5000", "Full fine-tuning", "Unfreeze everything, low LR (1e-4)"],
    ["Domain very different from ImageNet", "Full fine-tuning + higher LR", "Unfreeze all; LR 1e-3 for head, 1e-4 for backbone"],
  ])}

  ${debug([
    ["Catastrophic forgetting after full fine-tune", "LR too high destroyed pretrained features", "LR 1e-5 for backbone; schedule — head first, then unfreeze"],
    ["Overfitting on small dataset", "Too much fine-tuning", "Freeze more layers; add dropout; more augmentation"],
    ["Barely beats training from scratch", "Pretrained domain too different", "Use domain-specific pretrain (satellite, medical, etc.)"],
  ])}

  <div class="callout tip"><div class="callout-title">Two-phase fine-tuning recipe</div>
  <p>Phase 1 (~5 epochs): freeze backbone, train new head with LR 1e-3. Phase 2 (~15 epochs): unfreeze top block(s), train all with LR 1e-4. This is the standard "don't destroy the pretrained weights" recipe and works nearly everywhere.</p></div>
`);

// ============================================================
// PART 11 — TIME SERIES
// ============================================================

GUIDES['p11-arima'] = dg("Decision guide — When ARIMA wins", `
  ${whenUse(
    ["Clean, short-to-medium series (50-10000 points)",
     "Clear autoregressive structure (recent past predicts near future)",
     "Single seasonality (monthly, not monthly+weekly+yearly)",
     "You need prediction intervals with theoretical basis"],
    ["Multiple overlapping seasonalities — Prophet is better",
     "Missing data or irregular sampling — Prophet handles; ARIMA doesn't",
     "Non-linear dynamics — use LSTM or Prophet with regressors",
     "You have exogenous features that matter — use SARIMAX or LSTM",
     "Structural breaks (pandemic, policy change) — ARIMA assumes stability"]
  )}

  ${debug([
    ["auto_arima picks (0,0,0) — no model", "Series is white noise OR differencing issue", "Check stationarity; plot; maybe no signal to learn"],
    ["Forecast is flat line", "AR terms insufficient OR no seasonality modeled", "Add seasonal terms (m=12 for monthly); check ACF for periodicity"],
    ["Wild confidence intervals", "Model assumptions violated", "Check residuals are white noise (Ljung-Box test)"],
    ["ConvergenceWarning", "Series needs more differencing OR too short", "Increase d; longer series"],
  ])}
`);

GUIDES['p11-prophet'] = dg("Decision guide — When Prophet wins", `
  ${whenUse(
    ["Business forecasting with holidays and multiple seasonalities",
     "Messy real-world data (missing values, outliers, gaps)",
     "You need interpretable decomposition (trend + weekly + yearly)",
     "Non-expert will tune it (Prophet's defaults are robust)",
     "Multiple series to forecast at scale"],
    ["Short series (&lt; 2 years) — Prophet needs enough history",
     "Highly autoregressive data — ARIMA wins",
     "You need sub-daily seasonality at fine granularity (minute-level)",
     "Peak accuracy on clean data — LSTM or ensembles may beat Prophet"]
  )}

  ${debug([
    ["Forecast trends too flat/steep", "changepoint_prior_scale off", "Lower to 0.01 (flatter) or raise to 0.5 (flexible)"],
    ["Weekly seasonality way too strong", "Small dataset being overfit", "Set weekly_seasonality=False or reduce seasonality_prior_scale"],
    ["Holidays make it worse", "Wrong country or irrelevant holidays", "Use add_country_holidays for right country; custom holidays for domain"],
    ["Uncertainty intervals unrealistic", "Default is optimistic", "Increase mcmc_samples=300; or use uncertainty_samples"],
  ])}
`);

GUIDES['p11-lstm-ts'] = dg("Decision guide — When LSTM beats classical", `
  ${whenUse(
    ["Lots of data (&gt; 10k points, or many series)",
     "Multivariate inputs (sensors + exogenous features)",
     "Non-linear dependencies classical models miss",
     "Need to fuse different sequence types (sensor + categorical + static)"],
    ["Short, clean series — Prophet or ARIMA are simpler and as accurate",
     "You don't have GPU",
     "Interpretability matters — LSTMs are black boxes",
     "You can't explain why it forecasts what it does — ARIMA/Prophet are more auditable"]
  )}

  ${debug([
    ["LSTM loses to Prophet/ARIMA", "Not enough data OR simple dynamics", "Don't force DL; use simpler model"],
    ["Validation loss jumps around", "Sequences too long or LR too high", "Shorter sequences; lower LR; smaller batch"],
    ["Predictions lag reality by 1 step", "Model learned identity function", "Add differenced target or predict change not level"],
    ["Multi-step forecast degrades fast", "Iterative prediction error compounds", "Train direct multi-step; or use seq2seq architecture"],
  ])}
`);

GUIDES['p11-predictive'] = dg("Decision guide — Predictive Maintenance modeling choices", `
  ${vs("Classification vs Regression vs Anomaly", [
    ["Framing", "Target", "When"],
    ["Binary classification", "Will fail in next N cycles?", "You need actionable alarms; few failure examples"],
    ["Regression (RUL)", "Remaining Useful Life in cycles", "Scheduling maintenance; rich failure history"],
    ["Anomaly detection", "Is current state unusual?", "No failure labels; detect deviation from normal"],
  ])}

  ${vs("Model family", [
    ["", "XGBoost + engineered features", "LSTM on sequences", "Autoencoder anomaly"],
    ["Data needed", "Moderate", "Large", "Normal-only"],
    ["Interpretability", "SHAP works well", "Low", "Reconstruction error interpretable"],
    ["Training speed", "Fast", "Slow (GPU)", "Moderate"],
    ["First to try", "Yes — always", "When XGBoost plateaus", "When no failure labels"],
  ])}

  ${debug([
    ["Model predicts RUL = 150 when actual = 20", "Asymmetric cost not captured", "Custom asymmetric loss; penalize late much more than early"],
    ["All engines look the same after feature engineering", "Per-engine normalization missing", "Rolling stats per unit_id, not globally"],
    ["Good CV score, bad on holdout engines", "Engine-level leakage", "Split by unit_id, not by row; use GroupKFold"],
    ["Early cycles (new engine) predict short RUL", "Under-determined early in life", "Clip RUL at 125 (standard C-MAPSS trick) so early cycles can't over-commit"],
  ])}

  <div class="callout tip"><div class="callout-title">Your Lockheed portfolio framing</div>
  <p>Present three models in your writeup: (1) XGBoost baseline with SHAP — interpretable and fast; (2) LSTM — state of the art on sequences; (3) brief discussion of autoencoder for unsupervised monitoring. Compare RMSE <em>and</em> asymmetric score. This triple (baseline + SOTA + monitoring) is exactly what defense customers want: a system, not just a model.</p></div>
`);

// ============================================================
// PART 12 — RECOMMENDER
// ============================================================

GUIDES['p12-intro'] = dg("Decision guide — Content vs Collaborative vs Hybrid", `
  ${vs("Decision matrix", [
    ["Situation", "Best approach", "Why"],
    ["New products added constantly", "Content-based", "No interaction history needed"],
    ["New users common", "Content-based (or ask for prefs)", "No user history"],
    ["Rich product metadata", "Content-based or hybrid", "Leverage the data you have"],
    ["Lots of interaction data, sparse metadata", "Collaborative", "CF learns latent preferences"],
    ["Most realistic production scenario", "Hybrid", "Cold start + warm start both covered"],
    ["No metadata, no history", "Popular items fallback", "Honestly — just show bestsellers"],
  ])}

  ${debug([
    ["New items never recommended (CF)", "Cold start for items", "Fallback to content-based for items with &lt;5 interactions"],
    ["Same recommendations for everyone", "Popularity bias", "Subtract item popularity; use implicit ALS weighting"],
    ["Recs are obvious — things user already bought", "Not filtering purchased items", "Remove items in user history; add exploration (epsilon)"],
  ])}
`);

GUIDES['p12-matrix'] = dg("Decision guide — Matrix Factorization variants", `
  ${vs("Variants", [
    ["Method", "Best for", "Library"],
    ["SVD / FunkSVD", "Explicit ratings (1-5 stars)", "surprise"],
    ["ALS (Alternating Least Squares)", "Implicit feedback (clicks, plays)", "implicit"],
    ["BPR (Bayesian Personalized Ranking)", "Ranking quality matters most", "implicit"],
    ["Neural CF", "Rich features + interactions", "PyTorch / RecBole"],
    ["Two-tower (user tower + item tower)", "Big-scale retrieval", "TensorFlow Recommenders"],
  ])}

  ${debug([
    ["Recs are just popular items", "Regularization too weak, or not accounting for popularity", "BPR or ALS with confidence weighting"],
    ["Cold start users get garbage", "MF can't handle new users", "Hybrid with content-based fallback"],
    ["Offline metrics great, online conversion flat", "Evaluation metric mismatch", "Use ranking metrics (NDCG, MAP) not RMSE; A/B test"],
  ])}
`);

// ============================================================
// Apply all guides
// ============================================================

function applyGuides() {
  if (typeof CONTENT === 'undefined') {
    console.error('CONTENT not loaded — check script order');
    return;
  }
  let applied = 0;
  Object.entries(GUIDES).forEach(([id, block]) => {
    if (CONTENT.sections[id]) {
      CONTENT.sections[id].html += block;
      applied++;
    } else {
      console.warn('Guide for unknown section:', id);
    }
  });
  console.log(`Decision guides applied to ${applied} sections`);
}

// Apply immediately (content.js runs first, app.js runs after us)
applyGuides();

})();
