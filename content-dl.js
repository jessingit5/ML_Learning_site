// ============================================================
// ML Complete Reference — Deep Learning Expansion
// Expands Part 8 to follow D2L textbook structure
// Each section includes exercises + step-by-step mini-project
// ============================================================

(function () {

// Helper builders
function py(code) {
  return `<div class="code-block"><div class="code-block-header"><span class="code-lang">Python</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div><pre><code class="language-python">${escHtml(code)}</code></pre></div>`;
}
function bash(code) {
  return `<div class="code-block"><div class="code-block-header"><span class="code-lang">Bash</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div><pre><code class="language-bash">${escHtml(code)}</code></pre></div>`;
}
function escHtml(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function tipBox(t, b) { return `<div class="callout tip"><div class="callout-title">${t}</div>${b}</div>`; }
function warnBox(t, b) { return `<div class="callout warn"><div class="callout-title">${t}</div>${b}</div>`; }
function mathBlock(e) { return `<div class="math-block">$$${e}$$</div>`; }

// Exercises block — dark-accent separator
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

// Step-by-step mini-project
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

// Helper to append content to a section
function append(id, html) {
  if (!CONTENT.sections[id]) {
    console.warn(`[content-dl] Section not found: ${id}`);
    return;
  }
  CONTENT.sections[id].html += html;
}

// Helper to register a new section
function register(id, title, part, html) {
  CONTENT.sections[id] = { id, title, part, html };
}

// ============================================================
// Update navigation to reflect expanded Part 8
// ============================================================
function updateNav() {
  const part8Index = CONTENT.nav.findIndex(s => s.title.includes('Deep Learning'));
  if (part8Index < 0) {
    console.warn('[content-dl] Part 8 nav not found');
    return;
  }
  CONTENT.nav[part8Index] = {
    title: "Part 8 — Deep Learning",
    items: [
      { id: "p8-intro", label: "8.1 DL Fundamentals & Tensors", new: true },
      { id: "p8-autograd", label: "8.2 Autograd & Computation", new: true },
      { id: "p8-linreg-nn", label: "8.3 Linear Regression as NN", new: true },
      { id: "p8-softmax", label: "8.4 Softmax & Image Classification", new: true },
      { id: "p8-mlp", label: "8.5 MLP & Backpropagation", new: true },
      { id: "p8-reg-dl", label: "8.6 Weight Decay & Dropout", new: true },
      { id: "p8-init", label: "8.7 Initialization & Stability", new: true },
      { id: "p8-computation", label: "8.8 Layers, Blocks & GPU", new: true },
      { id: "p8-cnn", label: "8.9 CNNs from Scratch", new: true },
      { id: "p8-modern-cnn", label: "8.10 Modern CNNs (ResNet etc.)", new: true },
      { id: "p8-rnn", label: "8.11 RNNs & Sequence Models", new: true },
      { id: "p8-modern-rnn", label: "8.12 LSTM, GRU & Seq2Seq", new: true },
      { id: "p8-attention", label: "8.13 Attention Mechanisms", new: true },
      { id: "p8-transformer", label: "8.14 Transformers", new: true },
      { id: "p8-optimization", label: "8.15 Optimization Algorithms", new: true },
    ]
  };
}

// ============================================================
// 8.1 DL FUNDAMENTALS & TENSORS (rewrite of existing intro)
// ============================================================
CONTENT.sections['p8-intro'] = {
  id: 'p8-intro', title: '8.1 DL Fundamentals & Tensors', part: 'Part 8 — Deep Learning',
  html: `
  <h1><span class="eyebrow">Part 8 · Deep Learning</span>DL Fundamentals & Tensors</h1>
  <p>Deep learning = neural networks with many layers. Given enough data and compute, they dominate on unstructured data (images, text, audio, video). On tabular data, XGBoost still usually wins. This part follows the structure of the D2L textbook, teaching concepts just-in-time with PyTorch.</p>

  <h3>What you'll build by the end of Part 8</h3>
  <ul>
    <li>A linear regression model as a neural network (from scratch and with PyTorch)</li>
    <li>An image classifier on Fashion-MNIST (softmax regression → MLP → CNN)</li>
    <li>A ResNet-style architecture from scratch</li>
    <li>An LSTM language model</li>
    <li>A transformer block implementing self-attention</li>
  </ul>

  <h3>Tensors — the basic data type</h3>
  <p>A tensor is PyTorch's multidimensional array. Scalars are 0-D tensors, vectors are 1-D, matrices are 2-D, batches of images are 4-D (batch × channels × height × width).</p>

  ${py(`import torch

# Create tensors
x = torch.arange(12)                     # 1-D: [0,1,2,...,11]
x.shape                                  # torch.Size([12])
x.reshape(3, 4)                          # reshape to 3x4

torch.zeros(2, 3, 4)                     # all zeros
torch.ones(2, 3, 4)                      # all ones
torch.randn(3, 4)                        # standard normal
torch.tensor([[1, 2], [3, 4]])           # from list

# Element-wise operations
a = torch.tensor([1., 2., 3.])
b = torch.tensor([2., 2., 2.])
a + b                                    # [3, 4, 5]
a * b                                    # [2, 4, 6]
a ** 2                                   # [1, 4, 9]
torch.exp(a)                             # element-wise exp

# Concatenation
X = torch.arange(12, dtype=torch.float32).reshape(3, 4)
Y = torch.tensor([[2., 1, 4, 3], [1, 2, 3, 4], [4, 3, 2, 1]])
torch.cat((X, Y), dim=0)                 # stack rows: shape (6, 4)
torch.cat((X, Y), dim=1)                 # stack cols: shape (3, 8)

# Broadcasting (auto-expands smaller tensor)
a = torch.arange(3).reshape(3, 1)        # (3,1)
b = torch.arange(2).reshape(1, 2)        # (1,2)
a + b                                    # (3,2) — broadcasts to match

# Indexing
X[-1]              # last row
X[1:3]             # rows 1 and 2
X[1, 2] = 99       # assign single element
X[0:2, :] = 12     # assign whole rows

# Device management
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
x = torch.randn(3, 4).to(device)         # move to GPU
y = torch.randn(3, 4, device=device)     # create directly on GPU

# Interop with NumPy
import numpy as np
A = X.numpy()                            # tensor → ndarray
B = torch.from_numpy(A)                  # ndarray → tensor`)}

  ${tipBox("Memory aliasing gotcha", `<p><code>x.numpy()</code> and <code>torch.from_numpy(arr)</code> share memory. Modifying one changes the other. Use <code>.clone()</code> or <code>.copy()</code> if you need independent copies.</p>`)}

  <h3>Installation (just-in-time)</h3>
  ${bash(`# CPU-only
pip install torch torchvision torchaudio

# GPU (CUDA 12.1) — check https://pytorch.org for current command
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu121

# Verify
python -c "import torch; print(torch.__version__, torch.cuda.is_available())"`)}

  ${exercises([
    {
      difficulty: 'Quick',
      title: 'Tensor shape manipulation',
      body: `Create a tensor of shape (2, 3, 4) filled with random normal values. Without using <code>.reshape()</code> directly on the original, produce a 2-D view of shape (6, 4) and another of shape (2, 12). Verify the total number of elements is unchanged.`,
      hint: `<code>.view()</code> works when the tensor is contiguous. <code>.numel()</code> returns total element count.`
    },
    {
      difficulty: 'Quick',
      title: 'Broadcasting puzzle',
      body: `Given <code>a = torch.arange(3)</code> (shape (3,)) and <code>b = torch.arange(4).reshape(4, 1)</code> (shape (4, 1)), predict the shape of <code>a + b</code> before running it. What does the result look like?`,
      hint: `Broadcasting aligns from the right and expands size-1 dims. Answer: shape (4, 3).`
    },
    {
      difficulty: 'Medium',
      title: 'GPU speed test',
      body: `Time matrix multiplication <code>A @ B</code> where A and B are (2000, 2000) tensors, once on CPU and once on GPU (if available). Use <code>time.time()</code> around the call. Remember to call <code>torch.cuda.synchronize()</code> before stopping the timer on GPU — operations are asynchronous.`,
      hint: `Without synchronize, you'll measure queue time not computation time. GPU should be 10-100× faster for this size.`
    },
  ])}

  ${project({
    title: 'Tensor playground — implement without loops',
    goal: 'Build intuition for vectorized tensor operations',
    time: '20 minutes',
    dataset: 'Random tensors',
    intro: `Loops are slow and un-PyTorch-like. Everything should be tensor ops. Implement each task using <strong>zero Python loops</strong> — only tensor operations.`,
    steps: [
      {
        title: 'Setup',
        body: `Open a Jupyter notebook, import torch and numpy, set <code>torch.manual_seed(42)</code> for reproducibility.`
      },
      {
        title: 'Implement Euclidean distance',
        body: `Given two tensors <code>a</code> and <code>b</code> each of shape (N, D), compute pairwise distance — output shape (N, N) where <code>out[i,j] = ||a[i] - b[j]||</code>. No loops. Hint: <code>(a.unsqueeze(1) - b.unsqueeze(0)).pow(2).sum(-1).sqrt()</code>.`
      },
      {
        title: 'Verify against torch.cdist',
        body: `PyTorch has <code>torch.cdist(a, b)</code> built-in. Compute the max absolute difference between your implementation and <code>torch.cdist</code>. Should be near zero (&lt; 1e-5).`
      },
      {
        title: 'Implement one-hot encoding',
        body: `Given a 1-D tensor of integer labels <code>y</code> (values 0 to K-1), produce a (len(y), K) one-hot matrix using <code>torch.eye(K)[y]</code>. Test with <code>y = torch.tensor([0, 2, 1, 3, 0])</code> and K=4.`
      },
      {
        title: 'Time it',
        body: `Generate <code>a = torch.randn(500, 128)</code>. Time both implementations. The vectorized version should be &lt; 10 ms. A naïve double-loop would take seconds.`
      },
    ],
    extension: 'Move everything to GPU, re-time. You should see additional speedup for larger tensors.'
  })}
`};

// ============================================================
// 8.2 AUTOGRAD & COMPUTATION
// ============================================================
register('p8-autograd', '8.2 Autograd & Computation', 'Part 8 — Deep Learning', `
  <h1><span class="eyebrow">Part 8 · Deep Learning</span>Autograd & Computation Graphs</h1>
  <p>Training any neural network = minimizing a loss via gradients. PyTorch computes those gradients automatically by building a computation graph as you run your forward pass, then replaying it in reverse.</p>

  <h3>The mechanics</h3>
  <ol>
    <li>Declare which tensors need gradients: <code>x.requires_grad_(True)</code></li>
    <li>Run forward: <code>y = f(x)</code>. PyTorch silently records every operation.</li>
    <li>Call <code>y.backward()</code>. Gradients flow backward through the recorded graph.</li>
    <li>Access gradients via <code>x.grad</code>.</li>
  </ol>

  ${py(`import torch

# Simple example: y = x² + 3x
x = torch.tensor(2.0, requires_grad=True)
y = x ** 2 + 3 * x
y.backward()
print(x.grad)   # dy/dx = 2x + 3 = 7 when x=2

# Vector-valued: gradient w.r.t. input vector
x = torch.arange(4.0, requires_grad=True)
y = 2 * torch.dot(x, x)   # scalar output
y.backward()
print(x.grad)             # dy/dx = 4x = [0, 4, 8, 12]

# IMPORTANT: gradients accumulate. Zero them between optimization steps.
x.grad.zero_()
y = x.sum()
y.backward()
print(x.grad)             # [1, 1, 1, 1]

# Non-scalar output — need to sum or pass gradient
x = torch.arange(4.0, requires_grad=True)
y = x * x                 # vector output
y.sum().backward()        # Or: y.backward(torch.ones_like(x))
print(x.grad)             # 2x = [0, 2, 4, 6]

# Detach — stop gradient flow for a branch
x = torch.tensor(2.0, requires_grad=True)
u = x ** 2
v = u.detach()            # v sees value of u but no gradient flows to x through v
z = v * x                 # treat v as a constant in the gradient
z.backward()
print(x.grad)             # 4 (only path is z = constant * x)

# torch.no_grad() context — disable grad tracking (for inference)
with torch.no_grad():
    y = x * 2             # no graph built, much faster, less memory`)}

  <h3>Computation graph visualization</h3>
  <p>Think of the graph as a DAG. Inputs are leaves. Operations create nodes. The output is the root. <code>.backward()</code> traverses the DAG in reverse, applying the chain rule at each node.</p>

  ${mathBlock("\\frac{\\partial L}{\\partial x} = \\sum_{\\text{paths}} \\prod_{\\text{edges}} \\frac{\\partial \\text{node}_{out}}{\\partial \\text{node}_{in}}")}

  ${warnBox("Common autograd pitfalls", `
    <ul>
      <li><strong>Forgetting <code>optimizer.zero_grad()</code></strong> — gradients accumulate across iterations. Your loss diverges mysteriously.</li>
      <li><strong>Calling <code>.backward()</code> twice on same graph</strong> — errors out by default. Use <code>retain_graph=True</code> if you genuinely need it (rare).</li>
      <li><strong>In-place ops on leaf tensors with <code>requires_grad</code></strong> — e.g. <code>x += 1</code> on a requires-grad tensor breaks the graph. Use <code>x = x + 1</code>.</li>
      <li><strong>Huge memory during training</strong> — intermediate activations are kept for backward. Use <code>torch.utils.checkpoint</code> to trade compute for memory.</li>
    </ul>
  `)}

  ${exercises([
    {
      difficulty: 'Quick',
      title: 'Verify the chain rule',
      body: `Let <code>f(x) = sin(x²)</code>. Compute <code>df/dx</code> analytically, then verify with autograd at <code>x = 1.0</code>. Both should give <code>2·cos(1) ≈ 1.081</code>.`,
      hint: `<code>x = torch.tensor(1.0, requires_grad=True); y = torch.sin(x**2); y.backward()</code>. Check <code>x.grad</code>.`
    },
    {
      difficulty: 'Quick',
      title: 'Jacobian by stacking gradients',
      body: `Let <code>y = x * x</code> for <code>x = [1, 2, 3]</code>. The Jacobian is a 3×3 diagonal matrix with entries <code>2*x[i]</code>. Compute it by calling backward three times, zeroing gradients each time, with a different one-hot gradient vector. Compare to <code>torch.autograd.functional.jacobian</code>.`,
      hint: `For row i of the Jacobian, pass <code>torch.zeros(3); grad[i] = 1</code> as the gradient argument.`
    },
    {
      difficulty: 'Medium',
      title: 'Gradient descent from scratch',
      body: `Minimize <code>f(x) = (x - 3)²</code> starting from x=0 using gradient descent. Take 50 steps with learning rate 0.1. Plot x over iterations. You should converge to x ≈ 3.`,
      hint: `Loop: <code>loss.backward(); with torch.no_grad(): x -= lr * x.grad; x.grad.zero_()</code>. Wrap the update in no_grad to avoid graph modification.`
    },
  ])}

  ${project({
    title: 'Polynomial curve fitting by gradient descent',
    goal: 'Fit a cubic polynomial to noisy data using only autograd and tensor ops — no nn.Module yet',
    time: '30 minutes',
    dataset: 'Synthetic: y = 0.5x³ − x² + 2x + noise',
    intro: `You'll implement a cubic model <code>y = a·x³ + b·x² + c·x + d</code> and learn the coefficients from noisy observations. This is linear regression in disguise (coefficients are linear in the parameters) but it trains the autograd reflexes.`,
    steps: [
      {
        title: 'Generate synthetic data',
        body: `<code>x = torch.linspace(-3, 3, 200)</code>. Define true coeffs <code>[0.5, -1, 2, 0]</code>. Compute <code>y_true = 0.5*x**3 - x**2 + 2*x + 0</code>. Add noise: <code>y = y_true + 0.5*torch.randn(200)</code>.`
      },
      {
        title: 'Initialize learnable parameters',
        body: `Create 4 scalar tensors with <code>requires_grad=True</code>, all initialized to zero: <code>a = torch.zeros(1, requires_grad=True)</code> etc. Or use one tensor <code>w = torch.zeros(4, requires_grad=True)</code>.`
      },
      {
        title: 'Training loop',
        body: `Loop 2000 times:<br>(a) predict <code>y_hat = w[0]*x**3 + w[1]*x**2 + w[2]*x + w[3]</code><br>(b) loss = <code>((y_hat - y)**2).mean()</code><br>(c) <code>loss.backward()</code><br>(d) inside <code>with torch.no_grad():</code> → <code>w -= 0.01 * w.grad; w.grad.zero_()</code><br>(e) print loss every 200 steps.`
      },
      {
        title: 'Check convergence',
        body: `After training, <code>print(w)</code>. Should be close to <code>[0.5, -1.0, 2.0, 0.0]</code>. If not, your learning rate is wrong or you forgot to zero gradients.`
      },
      {
        title: 'Visualize',
        body: `Plot original noisy <code>(x, y)</code> as scatter and the fitted curve <code>w[0]*x**3 + ...</code> as line. Should fit the underlying cubic cleanly through the noise.`
      },
    ],
    extension: `Replace the scalar loop with a matrix formulation: build <code>X = torch.stack([x**3, x**2, x, torch.ones_like(x)], dim=1)</code>, then <code>y_hat = X @ w</code>. Verify it gives the same answer in fewer lines.`
  })}
`);

// ============================================================
// 8.3 LINEAR REGRESSION AS A NEURAL NETWORK
// ============================================================
register('p8-linreg-nn', '8.3 Linear Regression as NN', 'Part 8 — Deep Learning', `
  <h1><span class="eyebrow">Part 8 · Deep Learning</span>Linear Regression as a Neural Network</h1>
  <p>Linear regression is the simplest neural network: one layer, no activation. Yet implementing it teaches the full DL workflow — data loading, parameter initialization, forward pass, loss, backward pass, optimizer step. Everything else builds on this.</p>

  <h3>The two ways: from scratch vs concise</h3>
  <p>D2L teaches each model twice: once from scratch (every detail explicit) and once using high-level APIs (<code>nn.Linear</code>, <code>DataLoader</code>, <code>optim.SGD</code>). We'll do both here.</p>

  <h3>Math recap</h3>
  ${mathBlock("\\hat{y} = w^T x + b \\qquad L = \\frac{1}{n}\\sum_{i=1}^n (\\hat{y}_i - y_i)^2")}
  ${mathBlock("w \\leftarrow w - \\eta \\cdot \\frac{\\partial L}{\\partial w} \\qquad b \\leftarrow b - \\eta \\cdot \\frac{\\partial L}{\\partial b}")}

  <h3>From scratch</h3>
  ${py(`import torch
from torch.utils.data import TensorDataset, DataLoader

# --- Synthetic data: y = 2x1 - 3.4x2 + 4.2 + noise ---
def make_data(n=1000):
    X = torch.normal(0, 1, (n, 2))
    true_w = torch.tensor([2.0, -3.4])
    true_b = 4.2
    y = X @ true_w + true_b + torch.normal(0, 0.01, (n,))
    return X, y.reshape(-1, 1)

X, y = make_data(1000)

# --- Initialize parameters ---
w = torch.normal(0, 0.01, (2, 1), requires_grad=True)
b = torch.zeros(1, requires_grad=True)

def linreg(X, w, b):
    return X @ w + b

def squared_loss(y_hat, y):
    return ((y_hat - y) ** 2 / 2).mean()

def sgd(params, lr):
    with torch.no_grad():
        for p in params:
            p -= lr * p.grad
            p.grad.zero_()

# --- Training loop ---
batch_size = 10
dataset = TensorDataset(X, y)
loader = DataLoader(dataset, batch_size=batch_size, shuffle=True)

lr = 0.03
num_epochs = 3

for epoch in range(num_epochs):
    for Xb, yb in loader:
        l = squared_loss(linreg(Xb, w, b), yb)
        l.backward()
        sgd([w, b], lr)
    with torch.no_grad():
        train_l = squared_loss(linreg(X, w, b), y)
        print(f'epoch {epoch+1}, loss {train_l.item():.6f}')

print('learned w:', w.flatten())    # ≈ [2.0, -3.4]
print('learned b:', b.item())       # ≈ 4.2`)}

  <h3>Concise implementation</h3>
  ${py(`import torch
from torch import nn
from torch.utils.data import TensorDataset, DataLoader

X, y = make_data(1000)
loader = DataLoader(TensorDataset(X, y), batch_size=10, shuffle=True)

# Define model
net = nn.Sequential(nn.Linear(2, 1))

# Initialize
net[0].weight.data.normal_(0, 0.01)
net[0].bias.data.fill_(0)

# Loss and optimizer
loss = nn.MSELoss()
optimizer = torch.optim.SGD(net.parameters(), lr=0.03)

# Train
for epoch in range(3):
    for Xb, yb in loader:
        l = loss(net(Xb), yb)
        optimizer.zero_grad()
        l.backward()
        optimizer.step()
    print(f'epoch {epoch+1}, loss {loss(net(X), y).item():.6f}')

print(net[0].weight.data)
print(net[0].bias.data)`)}

  ${tipBox("The canonical PyTorch training loop", `<p>Every PyTorch training loop you'll ever write has the same skeleton: forward → compute loss → zero grads → backward → optimizer step. Memorize this pattern. Everything else is variations — different models, different losses, different optimizers, different data.</p>`)}

  ${exercises([
    {
      difficulty: 'Quick',
      title: 'Break the optimizer',
      body: `In the concise version, comment out <code>optimizer.zero_grad()</code>. Retrain. What happens to the loss? Why?`,
      hint: `Gradients accumulate across batches. Loss explodes because each backward adds to the previous gradient, creating effectively huge gradients.`
    },
    {
      difficulty: 'Medium',
      title: 'Effect of learning rate',
      body: `Train with lr ∈ {0.001, 0.01, 0.03, 0.1, 0.5, 1.0, 5.0}. Plot final loss after 3 epochs vs learning rate. Identify the "sweet spot" region.`,
      hint: `At lr=5.0 you'll see NaN or explosion. At lr=0.001 convergence is glacially slow. Usually there's a plateau of good values spanning an order of magnitude.`
    },
    {
      difficulty: 'Harder',
      title: 'Polynomial features by hand',
      body: `Extend the synthetic data generator: <code>y = 2·x1 − 3·x1² + 1.5·x2 + noise</code>. Can linear regression (as written) fit this? Why not? Add <code>x1²</code> as a third column to X before training and show it now fits.`,
      hint: `The model is linear in <em>features</em>, not inputs. Adding x1² as a feature lets a linear model capture quadratic relationships.`
    },
  ])}

  ${project({
    title: 'California housing with PyTorch',
    goal: 'Replicate sklearn\'s LinearRegression result using a PyTorch neural network',
    time: '45 minutes',
    dataset: 'sklearn.datasets.fetch_california_housing (20640 samples, 8 features)',
    intro: `You've used LinearRegression in sklearn (§3.1). Now implement the same thing as a single-layer NN in PyTorch and compare.`,
    steps: [
      {
        title: 'Load and split',
        body: `<code>from sklearn.datasets import fetch_california_housing; from sklearn.model_selection import train_test_split</code>. Load X and y. Split 80/20 with <code>random_state=42</code>.`
      },
      {
        title: 'Scale features',
        body: `<code>from sklearn.preprocessing import StandardScaler</code>. Fit on train, transform both. Never scale before splitting — that's data leakage.`
      },
      {
        title: 'Convert to tensors',
        body: `<code>X_train_t = torch.FloatTensor(X_train_scaled); y_train_t = torch.FloatTensor(y_train.reshape(-1, 1))</code>. Same for test. Wrap in TensorDataset + DataLoader with batch_size=64.`
      },
      {
        title: 'Build the model',
        body: `<code>model = nn.Sequential(nn.Linear(8, 1))</code>. Pass parameters to <code>optim.SGD(model.parameters(), lr=0.01)</code> and use <code>nn.MSELoss()</code>.`
      },
      {
        title: 'Train 50 epochs',
        body: `Standard loop. Print loss every 10 epochs. After ~30 epochs the loss should stabilize.`
      },
      {
        title: 'Evaluate on test',
        body: `<code>model.eval()</code>, then under <code>with torch.no_grad():</code> compute predictions and R² using <code>r2_score(y_test, preds.numpy())</code>.`
      },
      {
        title: 'Compare to sklearn',
        body: `Fit <code>LinearRegression()</code> on the same scaled data. R² should be essentially identical (within 0.001). This proves the PyTorch implementation is correct. If it differs significantly, check: scaling, training long enough, learning rate.`
      },
    ],
    extension: `Try lr=0.01 with SGD vs lr=0.01 with <code>optim.Adam</code>. Adam should converge in ~10 epochs instead of ~30. This is your first taste of adaptive optimizers.`
  })}
`);

// ============================================================
// 8.4 SOFTMAX REGRESSION & IMAGE CLASSIFICATION
// ============================================================
register('p8-softmax', '8.4 Softmax & Image Classification', 'Part 8 — Deep Learning', `
  <h1><span class="eyebrow">Part 8 · Deep Learning</span>Softmax Regression & Image Classification</h1>
  <p>Linear regression predicts any real number. For classification (discrete categories), we need outputs that look like probabilities — non-negative, summing to 1. That's what softmax does. Softmax regression is the simplest classifier — one layer, softmax at the end.</p>

  <h3>Softmax math</h3>
  ${mathBlock("\\hat{y}_j = \\frac{\\exp(o_j)}{\\sum_{k} \\exp(o_k)}")}
  <p>where <code>o = Wx + b</code> is the raw logit vector. Softmax squashes logits into a probability distribution over classes.</p>

  <h3>Cross-entropy loss</h3>
  ${mathBlock("L = -\\sum_{j} y_j \\log \\hat{y}_j")}
  <p>For a single example with one-hot label y, this simplifies to <code>-log(p[true_class])</code>. Loss is high when the model assigns low probability to the correct class.</p>

  <h3>Fashion-MNIST — the standard image classification sandbox</h3>
  <p>60000 train + 10000 test grayscale images (28×28), 10 classes of clothing. Replaced MNIST as the go-to because MNIST is too easy (everyone gets 99%+).</p>

  ${py(`import torch
from torch import nn
from torch.utils.data import DataLoader
from torchvision import datasets, transforms

# Load Fashion-MNIST
transform = transforms.Compose([transforms.ToTensor()])
train_set = datasets.FashionMNIST('./data', train=True, download=True, transform=transform)
test_set = datasets.FashionMNIST('./data', train=False, download=True, transform=transform)

train_loader = DataLoader(train_set, batch_size=256, shuffle=True, num_workers=2)
test_loader = DataLoader(test_set, batch_size=256, shuffle=False, num_workers=2)

# --- Model: flatten + linear + softmax (softmax baked into CrossEntropyLoss) ---
net = nn.Sequential(
    nn.Flatten(),          # (batch, 1, 28, 28) → (batch, 784)
    nn.Linear(784, 10)     # logits; softmax is applied internally by loss
)

# Initialize
nn.init.normal_(net[1].weight, std=0.01)
nn.init.zeros_(net[1].bias)

loss = nn.CrossEntropyLoss()
optimizer = torch.optim.SGD(net.parameters(), lr=0.1)

# --- Train ---
device = 'cuda' if torch.cuda.is_available() else 'cpu'
net.to(device)

def accuracy(logits, y):
    return (logits.argmax(dim=1) == y).float().mean().item()

for epoch in range(10):
    net.train()
    train_loss_sum, train_acc_sum, n = 0.0, 0.0, 0
    for X, y in train_loader:
        X, y = X.to(device), y.to(device)
        logits = net(X)
        l = loss(logits, y)
        optimizer.zero_grad()
        l.backward()
        optimizer.step()
        train_loss_sum += l.item() * y.size(0)
        train_acc_sum += (logits.argmax(1) == y).sum().item()
        n += y.size(0)
    # Eval
    net.eval()
    test_acc_sum, test_n = 0.0, 0
    with torch.no_grad():
        for X, y in test_loader:
            X, y = X.to(device), y.to(device)
            test_acc_sum += (net(X).argmax(1) == y).sum().item()
            test_n += y.size(0)
    print(f'epoch {epoch+1}: train_loss={train_loss_sum/n:.3f} '
          f'train_acc={train_acc_sum/n:.3f} test_acc={test_acc_sum/test_n:.3f}')
# Around 83-85% test accuracy — good baseline for a linear model`)}

  ${warnBox("Why CrossEntropyLoss and not log_softmax + nll_loss?", `<p><code>nn.CrossEntropyLoss</code> fuses softmax + log + negative likelihood into one numerically stable operation using the log-sum-exp trick. Computing <code>log(softmax(x))</code> directly overflows when any logit is large. Always use <code>CrossEntropyLoss(logits, labels)</code> — pass <em>raw logits</em>, not softmax outputs.</p>`)}

  ${exercises([
    {
      difficulty: 'Quick',
      title: 'Predicted vs actual class',
      body: `After training, grab one batch from <code>test_loader</code>. Show the model's predictions for the first 8 images. Print predicted class name and actual class name. Fashion-MNIST class names: T-shirt, Trouser, Pullover, Dress, Coat, Sandal, Shirt, Sneaker, Bag, Ankle-boot.`,
      hint: `<code>preds = net(X).argmax(1)</code>. Class names are stored in <code>train_set.classes</code>.`
    },
    {
      difficulty: 'Medium',
      title: 'Confusion matrix',
      body: `Compute the full 10×10 confusion matrix on the test set using <code>sklearn.metrics.confusion_matrix</code>. Which two classes does the model confuse most? Why does that make intuitive sense?`,
      hint: `Shirt vs T-shirt, Pullover vs Coat are common confusions — visually similar garments.`
    },
    {
      difficulty: 'Harder',
      title: 'From softmax scratch',
      body: `Implement softmax and cross-entropy yourself: <code>softmax(X)</code> returns probs, <code>cross_entropy(y_hat, y)</code> returns per-sample losses. Train the same model. Verify accuracy matches the nn.CrossEntropyLoss version. Then demonstrate numerical instability: compute softmax of <code>torch.tensor([50., 100., 1000.])</code> naïvely and see NaN.`,
      hint: `Subtract max logit before exp for stability: <code>X - X.max(dim=1, keepdim=True).values</code>.`
    },
  ])}

  ${project({
    title: 'Fashion-MNIST baseline + analysis',
    goal: 'Beat 85% test accuracy on Fashion-MNIST with a linear softmax model and analyze errors',
    time: '60 minutes',
    dataset: 'Fashion-MNIST (60k train / 10k test, 10 classes)',
    steps: [
      {
        title: 'Reproduce the baseline',
        body: `Run the code above. You should hit ~83-85% test accuracy in 10 epochs.`
      },
      {
        title: 'Try LR tuning',
        body: `Retrain with lr ∈ {0.01, 0.05, 0.1, 0.3}. Plot train and test accuracy curves. The "best" LR depends on convergence speed AND final accuracy.`
      },
      {
        title: 'Add weight decay',
        body: `Modify: <code>optim.SGD(net.parameters(), lr=0.1, weight_decay=1e-4)</code>. Does it help? By how much? (Usually a tiny lift — you'll see bigger gains from deeper models in §8.5.)`
      },
      {
        title: 'Per-class accuracy',
        body: `Compute accuracy per class on the test set. Which classes are hardest? Save one misclassified image per hard class with matplotlib. Look at them — are the labels themselves questionable?`
      },
      {
        title: 'Inspect learned weights',
        body: `<code>W = net[1].weight.detach().reshape(10, 28, 28)</code>. Plot each row as an image. You'll see crude "template" images — a shape that looks like a trouser for row 1, a shape like a sneaker for row 7, etc. The model is doing pattern matching.`
      },
      {
        title: 'Save the model',
        body: `<code>torch.save(net.state_dict(), 'softmax_fmnist.pt')</code>. You'll need this as a baseline to beat in the MLP section.`
      },
    ],
    extension: `A linear model can't capture non-linear patterns. In §8.5, an MLP will jump to ~88% on this same dataset. Save your 85% result — you'll compare against it.`
  })}
`);

// ============================================================
// 8.5 MLP & BACKPROP (rewrite of existing)
// ============================================================
CONTENT.sections['p8-mlp'] = {
  id: 'p8-mlp', title: '8.5 MLP & Backpropagation', part: 'Part 8 — Deep Learning',
  html: `
  <h1><span class="eyebrow">Part 8 · Deep Learning</span>Multi-Layer Perceptron & Backprop</h1>
  <p>Stacking two linear layers gives... another linear function. You need a non-linearity in between. That's the secret that turned neural networks from toys into universal function approximators.</p>

  <h3>The MLP formula</h3>
  ${mathBlock("h = \\sigma(W_1 x + b_1)")}
  ${mathBlock("\\hat{y} = W_2 h + b_2")}
  <p>Where σ is a non-linear activation (ReLU, GELU, tanh). Without σ, the composition <code>W_2(W_1 x + b_1) + b_2</code> simplifies to <code>W' x + b'</code> — still linear.</p>

  <h3>Activation functions</h3>
  ${py(`import torch
import torch.nn.functional as F

x = torch.linspace(-5, 5, 100)

# ReLU — the default hidden activation
relu = F.relu(x)                    # max(0, x)

# LeakyReLU — when neurons "die" (stay stuck at 0)
leaky = F.leaky_relu(x, 0.01)       # 0.01x if x<0, else x

# GELU — smooth variant, used in BERT/GPT
gelu = F.gelu(x)                    # ~xΦ(x)

# tanh — still useful in RNN gates
tanh = torch.tanh(x)                # (-1, 1)

# sigmoid — output layer for binary classification (rare in hidden)
sig = torch.sigmoid(x)              # (0, 1)`)}

  <h3>MLP on Fashion-MNIST</h3>
  ${py(`import torch
from torch import nn
from torch.utils.data import DataLoader
from torchvision import datasets, transforms

train_set = datasets.FashionMNIST('./data', train=True, download=True,
                                   transform=transforms.ToTensor())
test_set = datasets.FashionMNIST('./data', train=False, download=True,
                                  transform=transforms.ToTensor())
train_loader = DataLoader(train_set, batch_size=256, shuffle=True)
test_loader = DataLoader(test_set, batch_size=256)

# Define a 2-hidden-layer MLP
class MLP(nn.Module):
    def __init__(self, num_hidden=256):
        super().__init__()
        self.net = nn.Sequential(
            nn.Flatten(),
            nn.Linear(784, num_hidden),
            nn.ReLU(),
            nn.Linear(num_hidden, num_hidden),
            nn.ReLU(),
            nn.Linear(num_hidden, 10)
        )
    def forward(self, x):
        return self.net(x)

device = 'cuda' if torch.cuda.is_available() else 'cpu'
net = MLP(256).to(device)
loss = nn.CrossEntropyLoss()
optimizer = torch.optim.SGD(net.parameters(), lr=0.1)

for epoch in range(10):
    net.train()
    for X, y in train_loader:
        X, y = X.to(device), y.to(device)
        l = loss(net(X), y)
        optimizer.zero_grad()
        l.backward()
        optimizer.step()

    net.eval()
    correct = total = 0
    with torch.no_grad():
        for X, y in test_loader:
            X, y = X.to(device), y.to(device)
            correct += (net(X).argmax(1) == y).sum().item()
            total += y.size(0)
    print(f'epoch {epoch+1}: test_acc={correct/total:.4f}')
# ~88% — up from 85% with linear softmax`)}

  <h3>Backpropagation — the chain rule, mechanized</h3>
  <p>Consider a 2-layer MLP: <code>h = σ(W₁x + b₁)</code>, <code>ŷ = W₂h + b₂</code>, loss L.</p>
  ${mathBlock("\\frac{\\partial L}{\\partial W_2} = \\frac{\\partial L}{\\partial \\hat{y}} \\cdot h^T")}
  ${mathBlock("\\frac{\\partial L}{\\partial W_1} = (W_2^T \\frac{\\partial L}{\\partial \\hat{y}} \\odot \\sigma'(W_1 x + b_1)) \\cdot x^T")}
  <p>Autograd applies this mechanically over the computation graph. You never write this by hand in practice.</p>

  ${tipBox("Universal Approximation Theorem", `<p>A single hidden layer with enough ReLU units can approximate any continuous function to arbitrary accuracy. But "enough" can be astronomical. In practice, <strong>depth</strong> (more layers) gives much better parameter efficiency than <strong>width</strong> (one wide layer). That's why "deep" learning matters.</p>`)}

  ${exercises([
    {
      difficulty: 'Quick',
      title: 'Activation switcheroo',
      body: `Swap all <code>nn.ReLU()</code> for <code>nn.Sigmoid()</code> in the MLP. Retrain. Does it still work? What's the final test accuracy? Why is it often worse?`,
      hint: `Sigmoid saturates for large inputs → tiny gradients → vanishing gradient problem. Expect ~2-5% lower accuracy and slower training.`
    },
    {
      difficulty: 'Quick',
      title: 'Width vs depth',
      body: `Train three MLPs matched to roughly equal parameter count: (a) one hidden layer of 512 units, (b) two of 256, (c) four of 128. Compare test accuracy. Which wins for this simple dataset?`,
      hint: `On a small-ish dataset like Fashion-MNIST, the shallower-but-wider model often wins. Depth starts helping on harder problems.`
    },
    {
      difficulty: 'Harder',
      title: 'MLP from scratch — no nn.Module',
      body: `Implement the 2-layer MLP above using only <code>torch.tensor</code> with <code>requires_grad=True</code> for W1, b1, W2, b2. Manual forward pass, manual loss computation, manual <code>.backward()</code>, manual parameter updates. Verify it trains to similar accuracy as the nn.Module version.`,
      hint: `The forward is just: <code>h = F.relu(X @ W1 + b1); out = h @ W2 + b2</code>. Store params in a list and loop over them in your update step.`
    },
  ])}

  ${project({
    title: 'MLP for the UCI Wine Quality dataset',
    goal: 'Apply MLPs to tabular data and compare against sklearn\'s classical models',
    time: '75 minutes',
    dataset: 'UCI Wine Quality — red + white wine, ~6500 samples, 11 features, quality score 3-8',
    intro: `A common test: do deep nets beat XGBoost on small tabular data? Usually no — but building an MLP here cements the workflow. You'll compare fairly against Random Forest.`,
    steps: [
      {
        title: 'Load data',
        body: `<code>pip install ucimlrepo</code>, then <code>from ucimlrepo import fetch_ucirepo; data = fetch_ucirepo(id=186)</code>. Combine red and white by adding a binary 'is_red' feature. Or skip UCI and use any CSV of wine data you have.`
      },
      {
        title: 'Problem framing',
        body: `Quality scores cluster in 5-6. Convert to 3-class classification: low (&lt;6), medium (=6), high (&gt;6). This gives roughly balanced classes.`
      },
      {
        title: 'Preprocess',
        body: `Train/test split 80/20 stratified. StandardScaler fit on train. Convert to tensors. <code>batch_size=64</code>.`
      },
      {
        title: 'Build the MLP',
        body: `3 hidden layers of (64, 32, 16) with ReLU. Output 3 logits. Use <code>nn.CrossEntropyLoss</code> and <code>optim.Adam(lr=1e-3)</code>.`
      },
      {
        title: 'Train 100 epochs',
        body: `Track train and val loss. Expect val loss to plateau or rise after ~30-50 epochs (overfitting). We'll fix this in §8.6.`
      },
      {
        title: 'Baseline comparison',
        body: `Train <code>RandomForestClassifier(n_estimators=200, random_state=42)</code> on the same splits. Compare accuracy and F1. RF usually wins by 2-5%.`
      },
      {
        title: 'Conclusion write-up',
        body: `In a markdown cell, answer: Did MLP win or lose? By how much? For a Lockheed portfolio, what would you report about this comparison? (Honest answer: "RF wins on small tabular, demonstrating XGBoost/RF remain dominant for tabular tasks — DL earns its keep on unstructured data.")`
      },
    ],
    extension: `Add dropout (see §8.6) to the MLP. Does it close the gap with RF? In my experience, rarely for this size of problem.`
  })}
`};

// ============================================================
// 8.6 WEIGHT DECAY & DROPOUT (new)
// ============================================================
register('p8-reg-dl', '8.6 Weight Decay & Dropout', 'Part 8 — Deep Learning', `
  <h1><span class="eyebrow">Part 8 · Deep Learning</span>Weight Decay & Dropout</h1>
  <p>The two most important regularization techniques in deep learning. Weight decay penalizes large weights (L2 regularization). Dropout randomly zeros out neurons during training.</p>

  <h3>Weight decay</h3>
  <p>Add L2 penalty to the loss: <code>L_total = L_data + (λ/2) ||W||²</code>. In code, pass <code>weight_decay</code> to the optimizer — PyTorch adds <code>-λW</code> to each gradient during the update.</p>

  ${py(`import torch
from torch import nn

# Weight decay via optimizer
model = nn.Sequential(nn.Flatten(), nn.Linear(784, 256), nn.ReLU(), nn.Linear(256, 10))
optimizer = torch.optim.SGD(model.parameters(), lr=0.1, weight_decay=1e-4)

# Adam variant with proper weight decay (note: Adam's built-in weight_decay is L2 penalty,
# AdamW applies it correctly as decoupled decay)
optimizer = torch.optim.AdamW(model.parameters(), lr=1e-3, weight_decay=0.01)

# Common confusion: weight_decay in Adam != weight_decay in AdamW
# - Adam: adds L2 penalty to gradients (gets scaled by adaptive LR — often too weak)
# - AdamW: applies decay as separate step (what you usually want)
# Rule: use AdamW for transformers and modern architectures.`)}

  <h3>Dropout</h3>
  <p>During training, randomly zero out each activation with probability p. During eval, use all activations but scale by (1-p). This forces the network to not rely on any single neuron — it must learn redundant representations.</p>

  ${mathBlock("h'_i = \\begin{cases} 0 & \\text{with prob } p \\\\ \\frac{h_i}{1-p} & \\text{otherwise} \\end{cases}")}

  ${py(`import torch
from torch import nn

class MLPWithDropout(nn.Module):
    def __init__(self, p_drop=0.3):
        super().__init__()
        self.net = nn.Sequential(
            nn.Flatten(),
            nn.Linear(784, 256), nn.ReLU(), nn.Dropout(p_drop),
            nn.Linear(256, 256), nn.ReLU(), nn.Dropout(p_drop),
            nn.Linear(256, 10)
        )
    def forward(self, x):
        return self.net(x)

# Dropout is automatically disabled in eval mode:
net = MLPWithDropout()
net.train()       # dropout ACTIVE
net.eval()        # dropout DISABLED (returns all activations)`)}

  ${warnBox("Never forget model.eval()", `<p>If you evaluate a dropout model in train mode, you'll get non-deterministic, worse predictions. Same for BatchNorm. Always <code>net.eval()</code> before validation and <code>net.train()</code> before training. This is probably the #1 silent bug for deep learning beginners.</p>`)}

  <h3>Typical dropout rates</h3>
  <ul>
    <li><strong>0.1 - 0.2:</strong> Between transformer layers</li>
    <li><strong>0.3 - 0.5:</strong> Between MLP hidden layers</li>
    <li><strong>0.0:</strong> Before output layer (never drop the final prediction)</li>
    <li><strong>Dropout2d (0.05-0.15):</strong> After conv layers (drops whole feature maps, not individual pixels)</li>
  </ul>

  ${tipBox("When weight decay and dropout overlap", `<p>Both fight overfitting. You usually use both together with small values: <code>weight_decay=1e-4</code> + <code>dropout=0.2</code>. Turning up just one works too. If you're underfitting (train loss still dropping), reduce both.</p>`)}

  ${exercises([
    {
      difficulty: 'Quick',
      title: 'See dropout in action',
      body: `Create <code>d = nn.Dropout(0.5)</code> and <code>x = torch.ones(10)</code>. Run <code>d(x)</code> in <code>train()</code> mode 5 times — you'll get different outputs each time (about half the entries zeroed, others doubled). Run in <code>eval()</code> mode — you'll get ones unchanged.`,
      hint: `<code>d.train(); print(d(x)); d.eval(); print(d(x))</code>.`
    },
    {
      difficulty: 'Medium',
      title: 'Dropout rate sweep',
      body: `Take the 2-layer MLP from §8.5. Train 5 versions with dropout ∈ {0.0, 0.1, 0.2, 0.3, 0.5}. Plot train vs test accuracy for each. Find the dropout rate with the smallest train/test gap and highest test accuracy.`,
      hint: `On Fashion-MNIST you'll see ~0.1-0.2 is the sweet spot. At 0.5 the model underfits.`
    },
    {
      difficulty: 'Harder',
      title: 'Implement dropout from scratch',
      body: `Write <code>my_dropout(X, p)</code> that zeros each element with probability p and scales survivors by 1/(1-p). Inject into the MLP as a custom layer. Verify training matches <code>nn.Dropout</code>.`,
      hint: `<code>mask = (torch.rand(X.shape) > p).float(); return X * mask / (1 - p)</code>. Remember to do this only during training — wrap with a check on <code>self.training</code>.`
    },
  ])}

  ${project({
    title: 'Regularization ablation study',
    goal: 'Empirically measure the effect of weight decay and dropout on a real overfitting scenario',
    time: '45 minutes',
    dataset: 'Fashion-MNIST (subsample to 5000 training images to force overfitting)',
    intro: `Big-data regularization is subtle — models barely overfit. Small-data regularization is dramatic. You'll subsample to see the effects clearly.`,
    steps: [
      {
        title: 'Create a small training set',
        body: `Take Fashion-MNIST train, subsample 5000 images (stratified by class, 500 per class). Keep test set at 10000.`
      },
      {
        title: 'Define the experiments',
        body: `4 configs of the same 2-layer MLP (256, 256): (A) no regularization, (B) weight_decay=1e-3 only, (C) dropout=0.3 only, (D) both.`
      },
      {
        title: 'Train each for 50 epochs',
        body: `Use Adam, lr=1e-3, batch_size=64. For each config, record train_acc and test_acc per epoch.`
      },
      {
        title: 'Plot learning curves',
        body: `4 subplots, one per config. x-axis: epoch, y-axis: accuracy. Plot both train and test as separate lines. Config A will show huge train-test gap (overfitting). B, C, D should have smaller gaps.`
      },
      {
        title: 'Measure final test accuracy',
        body: `Print test accuracy at end for each. Rank them. Usually D (both) or C (dropout) wins on this kind of small-data setup.`
      },
      {
        title: 'Interpret',
        body: `Write 3-4 sentences: why does A overfit so dramatically? Why does dropout help more than weight decay here? (Because 5000 images is TINY for a 300k-parameter model.)`
      },
    ],
    extension: `Add data augmentation: <code>transforms.RandomHorizontalFlip() + RandomCrop</code>. Does it close the remaining train/test gap? Usually yes — augmentation is often the strongest regularizer for vision.`
  })}
`);

// ============================================================
// 8.7 INITIALIZATION & NUMERICAL STABILITY
// ============================================================
register('p8-init', '8.7 Initialization & Stability', 'Part 8 — Deep Learning', `
  <h1><span class="eyebrow">Part 8 · Deep Learning</span>Initialization & Numerical Stability</h1>
  <p>How you initialize weights determines whether your network trains at all. Initialize to zero → all neurons compute the same thing forever. Initialize too large → activations explode. Too small → gradients vanish.</p>

  <h3>Why not zero?</h3>
  <p>If all weights in a layer start at the same value, they all receive the same gradient, so they all update identically. The hidden units remain interchangeable forever — you've effectively got a 1-neuron network. <strong>Symmetry breaking requires random initialization.</strong></p>

  <h3>Xavier / Glorot initialization</h3>
  <p>For sigmoid/tanh activations. Keeps variance of activations ≈ variance of gradients.</p>
  ${mathBlock("W \\sim \\mathcal{N}\\left(0, \\frac{2}{n_{in} + n_{out}}\\right) \\quad \\text{or} \\quad \\mathcal{U}\\left(-\\sqrt{\\frac{6}{n_{in}+n_{out}}}, \\sqrt{\\frac{6}{n_{in}+n_{out}}}\\right)")}

  <h3>Kaiming / He initialization</h3>
  <p>For ReLU activations (which zero out half the inputs). Compensates by doubling the variance.</p>
  ${mathBlock("W \\sim \\mathcal{N}\\left(0, \\frac{2}{n_{in}}\\right)")}

  ${py(`import torch
from torch import nn

linear = nn.Linear(256, 128)

# Default initialization — usually fine but not optimal
# PyTorch uses a Kaiming uniform variant by default

# Kaiming (He) — for ReLU networks
nn.init.kaiming_normal_(linear.weight, nonlinearity='relu')
nn.init.zeros_(linear.bias)

# Xavier (Glorot) — for tanh/sigmoid
nn.init.xavier_normal_(linear.weight)

# Apply to whole model
def init_weights(m):
    if isinstance(m, nn.Linear):
        nn.init.kaiming_normal_(m.weight, nonlinearity='relu')
        if m.bias is not None:
            nn.init.zeros_(m.bias)

model = nn.Sequential(nn.Linear(784, 256), nn.ReLU(), nn.Linear(256, 10))
model.apply(init_weights)`)}

  <h3>Vanishing and exploding gradients</h3>
  <p>Consider a deep network: gradient at layer 1 = product of gradients at layers 2, 3, ... N. If each is 0.9, layer 1 sees <code>0.9^N</code> — vanishes. If each is 1.1, layer 1 sees <code>1.1^N</code> — explodes.</p>

  <h3>Solutions</h3>
  <ul>
    <li><strong>Kaiming init</strong> keeps per-layer variance stable</li>
    <li><strong>BatchNorm / LayerNorm</strong> re-center activations in deep stacks</li>
    <li><strong>Residual connections</strong> (ResNet, transformer) give gradients a direct path</li>
    <li><strong>Gradient clipping</strong> for RNNs: <code>nn.utils.clip_grad_norm_(params, max_norm=1.0)</code></li>
    <li><strong>Mixed precision (bf16)</strong> preferred over fp16 for wider dynamic range</li>
  </ul>

  ${warnBox("NaN in your loss? Checklist", `
    <ol>
      <li>Are your inputs normalized?</li>
      <li>Is your learning rate too high? Try halving it.</li>
      <li>Are you dividing by something that can be zero? Add small epsilon.</li>
      <li>Log(0) somewhere? Clip with <code>torch.clamp(x, min=1e-8)</code>.</li>
      <li>Try gradient clipping: <code>clip_grad_norm_(model.parameters(), 1.0)</code>.</li>
      <li>Check for inf/NaN inputs in your dataset.</li>
    </ol>
  `)}

  ${exercises([
    {
      difficulty: 'Quick',
      title: 'All zeros — see it fail',
      body: `In a 2-layer MLP on Fashion-MNIST, override init with <code>nn.init.zeros_(W)</code> for both weight matrices. Train for 5 epochs. Observe training accuracy stuck near 10% (random guessing). Why?`,
      hint: `All hidden units are identical and receive identical gradients → network effectively has 1 hidden unit per layer → can't learn 10-way classification.`
    },
    {
      difficulty: 'Medium',
      title: 'Activation statistics through depth',
      body: `Build a 10-layer MLP (no skip connections, no normalization) with tanh activations. Forward-pass a batch of Fashion-MNIST. Print mean and std of activations at each layer's output. With default init, you'll see activations shrink toward 0 (vanishing). Re-run with <code>xavier_normal_</code>. Stats should be much more stable.`,
      hint: `Hook into each layer's output: <code>model[i].register_forward_hook(lambda m, inp, out: print(out.std()))</code>.`
    },
    {
      difficulty: 'Harder',
      title: 'Gradient clipping rescue',
      body: `Build a deep MLP (15 layers, 128 units each, ReLU). Try training with no init (use default) and lr=1.0 (intentionally too high). Observe NaN in a few steps. Add <code>nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)</code> before <code>optimizer.step()</code>. Does it save training?`,
      hint: `Gradient clipping doesn't fix bad hyperparameters but it prevents single-batch catastrophes. You should see training survive but still be slow.`
    },
  ])}

  ${project({
    title: 'Initialization comparison on deep MLPs',
    goal: 'Empirically verify that initialization choice makes or breaks deep networks',
    time: '50 minutes',
    dataset: 'Fashion-MNIST',
    steps: [
      {
        title: 'Build a 20-layer MLP',
        body: `Each layer 128 units, ReLU activations. <strong>No</strong> BatchNorm, no residual connections. This is intentionally fragile.`
      },
      {
        title: 'Define 3 init schemes',
        body: `(A) <code>normal_(std=0.01)</code>, (B) <code>normal_(std=1.0)</code>, (C) <code>kaiming_normal_</code>. Apply each to a fresh copy of the network.`
      },
      {
        title: 'Track gradient norms',
        body: `Before training, forward one batch through each, compute loss, call <code>loss.backward()</code>. Print the gradient norm of the <em>first</em> layer's weights for each init. (A) should show near-zero gradient (vanished). (B) should show huge gradient (exploded). (C) should be reasonable.`
      },
      {
        title: 'Train each for 5 epochs',
        body: `Use SGD lr=0.1. (A) barely learns. (B) may NaN. (C) trains.`
      },
      {
        title: 'Record final test accuracy',
        body: `Table in markdown: Init | Final grad norm layer 1 | Test accuracy. Explain in one sentence per row why each init behaves as observed.`
      },
      {
        title: 'Fix A and B',
        body: `Add <code>nn.BatchNorm1d</code> after every Linear. Retry A and B — do they now train? (Yes, BatchNorm is robust to poor init.) This is why BatchNorm is everywhere in modern networks — it makes init choice less critical.`
      },
    ],
    extension: `Replace BatchNorm with residual connections (add input to output every 2 layers). Does that also fix it? This is the insight behind ResNet — skip connections solve deep-network optimization, not just representation.`
  })}
`);

// ============================================================
// 8.8 LAYERS, BLOCKS, AND GPU
// ============================================================
register('p8-computation', '8.8 Layers, Blocks & GPU', 'Part 8 — Deep Learning', `
  <h1><span class="eyebrow">Part 8 · Deep Learning</span>Layers, Blocks & GPU</h1>
  <p>PyTorch's flexibility comes from <code>nn.Module</code> — the single abstraction for layers, blocks, and entire models. Understanding how it works lets you build anything.</p>

  <h3>nn.Module — the building block</h3>
  ${py(`import torch
from torch import nn

class MyBlock(nn.Module):
    def __init__(self, in_features, out_features):
        super().__init__()
        self.hidden = nn.Linear(in_features, 256)
        self.output = nn.Linear(256, out_features)

    def forward(self, x):
        return self.output(torch.relu(self.hidden(x)))

# Use it like any other layer
block = MyBlock(784, 10)
x = torch.randn(64, 784)
out = block(x)           # calls forward()
print(out.shape)          # torch.Size([64, 10])

# Parameters automatically tracked
for name, param in block.named_parameters():
    print(name, param.shape)
# hidden.weight torch.Size([256, 784])
# hidden.bias   torch.Size([256])
# output.weight torch.Size([10, 256])
# output.bias   torch.Size([10])`)}

  <h3>Sequential — for simple linear stacks</h3>
  ${py(`net = nn.Sequential(
    nn.Linear(784, 256),
    nn.ReLU(),
    nn.Linear(256, 256),
    nn.ReLU(),
    nn.Linear(256, 10)
)
# Equivalent to the MyBlock above but shorter
# Downside: no custom forward logic (e.g. residual connections)`)}

  <h3>Parameter management</h3>
  ${py(`# Access and modify parameters
for name, param in net.named_parameters():
    print(name, param.requires_grad)

# Freeze a layer
for p in net[0].parameters():
    p.requires_grad = False

# Share weights between layers
shared_layer = nn.Linear(128, 128)
model = nn.Sequential(
    nn.Linear(784, 128), nn.ReLU(),
    shared_layer, nn.ReLU(),
    shared_layer, nn.ReLU(),      # SAME weights as above — shared
    nn.Linear(128, 10)
)

# Save and load
torch.save(net.state_dict(), 'model.pt')
net2 = nn.Sequential(nn.Linear(784, 256), nn.ReLU(), nn.Linear(256, 256),
                    nn.ReLU(), nn.Linear(256, 10))
net2.load_state_dict(torch.load('model.pt'))`)}

  <h3>GPU management</h3>
  ${py(`# Check availability
torch.cuda.is_available()          # True/False
torch.cuda.device_count()           # how many GPUs
torch.cuda.get_device_name(0)      # name of GPU 0

# Move data to GPU
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
x = torch.randn(100, 10).to(device)
model = MyBlock(10, 5).to(device)
y = model(x)                       # all on GPU

# Mixed precision (modern GPUs) — 2-3x speedup
from torch.amp import autocast, GradScaler
scaler = GradScaler('cuda')

for X, y in loader:
    X, y = X.to(device), y.to(device)
    optimizer.zero_grad()
    with autocast('cuda', dtype=torch.bfloat16):   # bf16 on A100/H100
        out = model(X)
        loss = criterion(out, y)
    scaler.scale(loss).backward()
    scaler.step(optimizer)
    scaler.update()`)}

  ${tipBox("When does GPU help?", `
    <ul>
      <li><strong>Big tensors (~batch &gt; 32 with conv/linear ~1000 units+)</strong>: 10-100× speedup</li>
      <li><strong>Tiny models (MLP on 32 features)</strong>: CPU is often faster — data transfer costs exceed compute saved</li>
      <li><strong>First call is slow</strong>: CUDA kernel compilation. Second call onward is fast. Don't benchmark the first iteration.</li>
      <li><strong>Measure with sync</strong>: <code>torch.cuda.synchronize()</code> before stopping timer. Ops are async.</li>
    </ul>
  `)}

  ${exercises([
    {
      difficulty: 'Quick',
      title: 'Inspect a pretrained model',
      body: `Load <code>torchvision.models.resnet18(weights='DEFAULT')</code>. Print <code>sum(p.numel() for p in model.parameters())</code>. Also print the <code>.named_parameters()</code> for the first 5 entries. How many parameters does ResNet-18 have?`,
      hint: `~11.7 million parameters.`
    },
    {
      difficulty: 'Medium',
      title: 'Custom block with residual',
      body: `Write a class <code>ResidualBlock(nn.Module)</code> with two Linear layers and an add: <code>out = x + self.fc2(F.relu(self.fc1(x)))</code>. Requires input and output dims to match. Train a 10-layer version on Fashion-MNIST. Compare to a vanilla 10-layer MLP without residual.`,
      hint: `Residual version should train noticeably more stably, especially at higher depths (20+).`
    },
    {
      difficulty: 'Harder',
      title: 'Weight-sharing puzzle',
      body: `Build a model where layer 3 shares weights with layer 1. Train on Fashion-MNIST. Verify the shared weights remain identical after each gradient step. Why can this hurt capacity but help parameter efficiency?`,
      hint: `Both layers receive gradients that get added to the single weight matrix. Good for convnet weight sharing, transformers' tied input/output embeddings.`
    },
  ])}

  ${project({
    title: 'Benchmark CPU vs GPU across model sizes',
    goal: 'Empirically map where GPU starts paying off',
    time: '40 minutes',
    dataset: 'Synthetic — no real data needed',
    intro: `Conventional wisdom: "GPU is faster." Reality: only above a certain model size. You'll measure where the crossover happens.`,
    steps: [
      {
        title: 'Define a parametric MLP',
        body: `<code>def make_mlp(hidden)</code>: returns MLP with one hidden layer of width <code>hidden</code>. Input 256, output 10.`
      },
      {
        title: 'Training time function',
        body: `<code>def time_training(net, device, batch_size=64, n_steps=100)</code>: runs n_steps forward+backward+step iterations. Use <code>torch.cuda.synchronize()</code> before and after if device is cuda. Return seconds.`
      },
      {
        title: 'Sweep sizes',
        body: `For hidden ∈ [64, 256, 1024, 4096, 16384], time both CPU and GPU. Record results.`
      },
      {
        title: 'Plot',
        body: `x-axis: hidden size (log scale). y-axis: time (log scale). Two lines: CPU and GPU. Find the crossover point. Typical: GPU wins from ~hidden=512-1024 upward for MLPs.`
      },
      {
        title: 'Extend to CNNs',
        body: `Repeat with a conv layer: <code>nn.Conv2d(3, channels, 3, padding=1)</code> on a (batch, 3, 32, 32) input, varying channels from 8 to 512. GPU wins much earlier for convolutions.`
      },
      {
        title: 'Write-up',
        body: `In a markdown cell, explain: (a) why is GPU not always faster? (b) for your future FairWrench OCR use case, what's the practical guidance?`
      },
    ],
    extension: `Add batch size as a second axis. At batch_size=1, CPU wins almost everywhere. At batch_size=256, GPU wins almost everywhere. Inference latency and training have different sweet spots.`
  })}
`);

// ============================================================
// 8.9 CNNS FROM SCRATCH (rewrite)
// ============================================================
CONTENT.sections['p8-cnn'] = {
  id: 'p8-cnn', title: '8.9 CNNs from Scratch', part: 'Part 8 — Deep Learning',
  html: `
  <h1><span class="eyebrow">Part 8 · Deep Learning</span>Convolutional Neural Networks from Scratch</h1>
  <p>Fully-connected networks ignore spatial structure — a pixel at (0,0) and a pixel at (27,27) get treated independently. CNNs use <strong>locality</strong> (nearby pixels relate) and <strong>translation invariance</strong> (a cat in the top-left should still be recognized as a cat in the bottom-right). Conv filters slide across the image, sharing weights.</p>

  <h3>The convolution operation</h3>
  ${mathBlock("(X * K)_{i,j} = \\sum_{a=0}^{k-1} \\sum_{b=0}^{k-1} X_{i+a, j+b} \\cdot K_{a,b}")}
  <p>A k×k kernel K slides over input X, computing dot products. Small kernel (typically 3×3) with shared weights across all positions = massive parameter reduction vs fully-connected.</p>

  ${py(`import torch
import torch.nn.functional as F

# Manual 2D convolution from scratch
def conv2d(X, K):
    h, w = K.shape
    Y = torch.zeros((X.shape[0] - h + 1, X.shape[1] - w + 1))
    for i in range(Y.shape[0]):
        for j in range(Y.shape[1]):
            Y[i, j] = (X[i:i+h, j:j+w] * K).sum()
    return Y

# Detect vertical edges
X = torch.tensor([[0., 1, 0, 1, 0],
                  [0, 1, 0, 1, 0],
                  [0, 1, 0, 1, 0]])
K = torch.tensor([[1., -1]])
print(conv2d(X, K))
# Non-zero where there are vertical transitions

# In practice, use nn.Conv2d
conv = torch.nn.Conv2d(
    in_channels=1,      # grayscale
    out_channels=32,    # number of filters (feature maps)
    kernel_size=3,      # 3x3 filter
    padding=1,          # keep spatial size
    stride=1
)
x = torch.randn(8, 1, 28, 28)     # batch of 8 Fashion-MNIST images
y = conv(x)
print(y.shape)   # torch.Size([8, 32, 28, 28])`)}

  <h3>Padding and stride</h3>
  <ul>
    <li><strong>Padding=1 with 3×3 kernel:</strong> output size == input size (the standard choice)</li>
    <li><strong>Padding=0 (valid):</strong> output shrinks by k-1 in each dim</li>
    <li><strong>Stride=2:</strong> skip every other position — output is half-size (downsampling)</li>
  </ul>

  ${mathBlock("\\text{output size} = \\frac{(\\text{input} + 2 \\cdot \\text{padding} - \\text{kernel})}{\\text{stride}} + 1")}

  <h3>Channels</h3>
  <p>Color images are 3-channel (RGB). After a conv layer with 32 output channels, you have 32 feature maps — each one learns a different pattern. A filter with <code>in_channels=3, out_channels=32, kernel=3</code> has <code>3·3·3·32 = 864</code> weights. Small.</p>

  <h3>Pooling</h3>
  <p>Downsamples feature maps. Max pooling (most common) takes the max in each window, making features translation-invariant and reducing resolution.</p>

  ${py(`# Max pooling halves spatial size
pool = torch.nn.MaxPool2d(kernel_size=2, stride=2)
x = torch.randn(1, 32, 28, 28)
y = pool(x)
print(y.shape)   # (1, 32, 14, 14)`)}

  <h3>LeNet-5 — the first successful CNN (1998)</h3>
  ${py(`import torch
from torch import nn

class LeNet(nn.Module):
    def __init__(self):
        super().__init__()
        self.net = nn.Sequential(
            nn.Conv2d(1, 6, kernel_size=5, padding=2),     # 28x28 → 28x28
            nn.Sigmoid(),
            nn.AvgPool2d(2, 2),                            # 28x28 → 14x14
            nn.Conv2d(6, 16, kernel_size=5),               # 14x14 → 10x10
            nn.Sigmoid(),
            nn.AvgPool2d(2, 2),                            # 10x10 → 5x5
            nn.Flatten(),
            nn.Linear(16 * 5 * 5, 120), nn.Sigmoid(),
            nn.Linear(120, 84), nn.Sigmoid(),
            nn.Linear(84, 10)
        )
    def forward(self, x):
        return self.net(x)

# Verify shapes
net = LeNet()
x = torch.randn(1, 1, 28, 28)
for layer in net.net:
    x = layer(x)
    print(layer.__class__.__name__, x.shape)

# Train on Fashion-MNIST — reaches ~88% in 10 epochs`)}

  ${tipBox("Modern CNN defaults", `<p>LeNet used sigmoid + average pooling. Modern CNNs use: <strong>ReLU</strong> instead of sigmoid, <strong>max pooling</strong> instead of avg, <strong>BatchNorm</strong> after convs, and <strong>Kaiming init</strong>. These were all major advances around 2012-2015.</p>`)}

  ${exercises([
    {
      difficulty: 'Quick',
      title: 'Shape calculation',
      body: `Input: (batch, 3, 224, 224). Apply Conv2d(3, 64, kernel_size=7, stride=2, padding=3), then MaxPool2d(3, stride=2, padding=1). What's the output shape after each step? This is the opening of ResNet.`,
      hint: `After conv: (B, 64, 112, 112). After pool: (B, 64, 56, 56).`
    },
    {
      difficulty: 'Medium',
      title: 'Handmade edge detector',
      body: `Create a 3x3 Sobel-x kernel: <code>[[-1,0,1],[-2,0,2],[-1,0,1]]</code>. Apply to a grayscale Fashion-MNIST image via <code>F.conv2d</code>. Visualize input and output side by side with matplotlib. You should see vertical edges highlighted.`,
      hint: `The kernel needs shape (1, 1, 3, 3) for conv2d — batch and channel dims.`
    },
    {
      difficulty: 'Harder',
      title: 'Modernize LeNet',
      body: `Replace Sigmoid with ReLU, AvgPool with MaxPool, add BatchNorm2d after each Conv. Retrain on Fashion-MNIST. Test accuracy should jump from ~88% (classic LeNet) to ~91%.`,
      hint: `<code>nn.Sequential(nn.Conv2d(...), nn.BatchNorm2d(channels), nn.ReLU(), nn.MaxPool2d(2))</code>.`
    },
  ])}

  ${project({
    title: 'CNN vs MLP showdown on CIFAR-10',
    goal: 'Demonstrate why CNNs beat MLPs on image data',
    time: '90 minutes',
    dataset: 'CIFAR-10 (60k natural images, 32×32 RGB, 10 classes)',
    intro: `On Fashion-MNIST (28×28 greyscale, simple), MLPs do OK. On CIFAR-10 (real photos, color, more complex), the gap explodes. Time to see it firsthand.`,
    steps: [
      {
        title: 'Load CIFAR-10',
        body: `<code>transforms.Compose([transforms.ToTensor(), transforms.Normalize((0.5,)*3, (0.5,)*3)])</code>. Download train and test sets. DataLoader batch=128.`
      },
      {
        title: 'Build MLP baseline',
        body: `Flatten input (3×32×32 = 3072 features), then (3072 → 512 → 256 → 10) with ReLU + Dropout 0.3. Total params: check with <code>sum(p.numel() for p in net.parameters())</code>.`
      },
      {
        title: 'Build CNN',
        body: `Standard small CNN: Conv2d(3,32,3,padding=1) → ReLU → MaxPool → Conv2d(32,64,3,padding=1) → ReLU → MaxPool → Conv2d(64,128,3,padding=1) → ReLU → MaxPool → Flatten → Linear(128·4·4, 256) → ReLU → Linear(256, 10).`
      },
      {
        title: 'Train both for 20 epochs',
        body: `Adam lr=1e-3, same batch size, same epochs. Record train+test accuracy per epoch.`
      },
      {
        title: 'Compare',
        body: `MLP plateaus around ~50% test. CNN reaches ~72-75%. Plot both learning curves on one chart.`
      },
      {
        title: 'Interpret filters',
        body: `Visualize the first conv layer's filters: <code>W = net.conv1.weight.detach().cpu()</code>, then plot each of the 32 filters as a 3×3 RGB patch. Early filters usually learn edge/color detectors.`
      },
      {
        title: 'Add augmentation',
        body: `Add <code>RandomHorizontalFlip</code> and <code>RandomCrop(32, padding=4)</code> to training transforms only. Retrain CNN. Test accuracy should jump 3-5% more.`
      },
    ],
    extension: `Use a pretrained ResNet-18 and fine-tune on CIFAR-10 (see §10.5 for the recipe). Expect ~93%+ test accuracy with surprisingly little training.`
  })}
`};

// ============================================================
// 8.10 MODERN CNNs
// ============================================================
register('p8-modern-cnn', '8.10 Modern CNNs', 'Part 8 — Deep Learning', `
  <h1><span class="eyebrow">Part 8 · Deep Learning</span>Modern CNN Architectures</h1>
  <p>From LeNet (1998) to ConvNeXt (2022) — a quarter-century of architectural innovation, mostly driven by the ImageNet competition. Each architecture introduced an idea that became standard practice.</p>

  <h3>AlexNet (2012) — the one that started the DL revolution</h3>
  <p>8 layers deep, ReLU instead of sigmoid, dropout, GPU training. Won ImageNet by 10 percentage points. Essentially a bigger LeNet with modern tricks.</p>

  <h3>VGG (2014) — deep with small filters</h3>
  <p>Only 3×3 convs, stacked deep (11, 13, 16, 19 layers). Showed that depth matters more than filter size. Simple, clean, still used as a feature extractor.</p>

  <h3>Inception / GoogLeNet (2014)</h3>
  <p>"Inception module" — parallel branches with 1×1, 3×3, 5×5 convs, concatenated. Learns at multiple scales. 1×1 convs for channel reduction.</p>

  <h3>BatchNorm (2015) — the game changer</h3>
  <p>Normalize activations across the batch to zero mean, unit variance, then scale and shift with learned params. Enables: higher learning rates, less sensitive to init, mild regularization, faster convergence.</p>

  ${mathBlock("\\text{BN}(x) = \\gamma \\cdot \\frac{x - \\mu_B}{\\sqrt{\\sigma_B^2 + \\epsilon}} + \\beta")}

  ${py(`import torch
from torch import nn

# BatchNorm is a layer — put it after Conv, before activation
block = nn.Sequential(
    nn.Conv2d(64, 128, 3, padding=1),
    nn.BatchNorm2d(128),       # normalizes across batch
    nn.ReLU(),
    nn.MaxPool2d(2, 2)
)

# LayerNorm — for transformers/RNNs, normalizes across feature dim, not batch
layer_norm = nn.LayerNorm(512)`)}

  <h3>ResNet (2015) — the biggest idea</h3>
  <p>Problem: very deep networks (50+ layers) were HARDER to train than shallow ones. Not overfitting — optimization itself failed. Solution: residual connections.</p>
  ${mathBlock("y = \\mathcal{F}(x) + x")}
  <p>Instead of learning <code>y = F(x)</code>, learn the residual <code>F(x) = y - x</code>. Gradients flow through both the transformation AND the identity path, so early layers always get some gradient signal.</p>

  ${py(`import torch
from torch import nn
import torch.nn.functional as F

class BasicBlock(nn.Module):
    def __init__(self, in_channels, out_channels, stride=1):
        super().__init__()
        self.conv1 = nn.Conv2d(in_channels, out_channels, 3, stride, 1, bias=False)
        self.bn1 = nn.BatchNorm2d(out_channels)
        self.conv2 = nn.Conv2d(out_channels, out_channels, 3, 1, 1, bias=False)
        self.bn2 = nn.BatchNorm2d(out_channels)

        # If shapes differ, need a projection on the skip path
        if stride != 1 or in_channels != out_channels:
            self.shortcut = nn.Sequential(
                nn.Conv2d(in_channels, out_channels, 1, stride, bias=False),
                nn.BatchNorm2d(out_channels)
            )
        else:
            self.shortcut = nn.Identity()

    def forward(self, x):
        out = F.relu(self.bn1(self.conv1(x)))
        out = self.bn2(self.conv2(out))
        out = out + self.shortcut(x)      # THE residual connection
        return F.relu(out)

class MiniResNet(nn.Module):
    def __init__(self, num_classes=10):
        super().__init__()
        self.stem = nn.Sequential(
            nn.Conv2d(3, 64, 3, padding=1, bias=False),
            nn.BatchNorm2d(64),
            nn.ReLU()
        )
        self.layer1 = nn.Sequential(BasicBlock(64, 64), BasicBlock(64, 64))
        self.layer2 = nn.Sequential(BasicBlock(64, 128, stride=2), BasicBlock(128, 128))
        self.layer3 = nn.Sequential(BasicBlock(128, 256, stride=2), BasicBlock(256, 256))
        self.pool = nn.AdaptiveAvgPool2d((1, 1))
        self.fc = nn.Linear(256, num_classes)

    def forward(self, x):
        x = self.stem(x)
        x = self.layer1(x)
        x = self.layer2(x)
        x = self.layer3(x)
        x = self.pool(x).flatten(1)
        return self.fc(x)

# Test
net = MiniResNet()
out = net(torch.randn(4, 3, 32, 32))
print(out.shape)   # torch.Size([4, 10])
print(f'Params: {sum(p.numel() for p in net.parameters()):,}')`)}

  <h3>DenseNet (2016)</h3>
  <p>Every layer connects to every subsequent layer. Encourages feature reuse. Fewer parameters than ResNet for similar accuracy but slower in practice.</p>

  <h3>EfficientNet (2019) — compound scaling</h3>
  <p>Instead of scaling just depth or width, scale all three (depth, width, input resolution) together using a single coefficient. EfficientNet-B0 through B7 — same recipe, different sizes. Still the Pareto frontier for accuracy vs FLOPs.</p>

  <h3>ConvNeXt (2022)</h3>
  <p>CNNs strike back against transformers. Modernizes ResNet with lessons from ViT: larger kernels (7×7), LayerNorm instead of BatchNorm, GELU, inverted bottlenecks. Competitive with Vision Transformers without the complexity.</p>

  <h3>Vision Transformer (ViT, 2020)</h3>
  <p>Not a CNN but worth knowing: splits image into 16×16 patches, flattens each, treats as a sequence, runs a transformer. Beats CNNs at scale (needs lots of data). See §8.14.</p>

  ${tipBox("What should YOU use in 2026?", `<p><strong>Production / transfer learning:</strong> EfficientNet-B0 to B3, ConvNeXt-Tiny, or ResNet-50. All from torchvision/timm with pretrained weights.<br><strong>From scratch (rare):</strong> ResNet-18 or -50 — the well-understood baseline.<br><strong>Research / big data:</strong> Swin Transformer or ConvNeXt-Large.<br><strong>Edge / mobile:</strong> MobileNetV3 or EfficientNet-B0 with quantization.</p>`)}

  ${exercises([
    {
      difficulty: 'Quick',
      title: 'Count parameters',
      body: `Load <code>torchvision.models.resnet18(weights='DEFAULT')</code> and <code>resnet50(weights='DEFAULT')</code>. Print parameter counts. How does param count scale from ResNet-18 to ResNet-50?`,
      hint: `ResNet-18: ~11.7M. ResNet-50: ~25.5M. 2.2× more params for 3× the layers — depth doesn't explode params when width is controlled.`
    },
    {
      difficulty: 'Medium',
      title: 'Remove the skip',
      body: `In MiniResNet above, replace <code>out = out + self.shortcut(x)</code> with just <code>out = out</code> (remove the skip). Retrain on CIFAR-10 for 20 epochs. How much worse is it? At depth 6 like this, not dramatic. At depth 50+, it can fail to converge.`,
      hint: `Expect 1-3% drop at this depth. The effect is more dramatic at 50+ layers where the original ResNet paper showed 56-layer plain-CNN actually WORSE than 20-layer.`
    },
    {
      difficulty: 'Harder',
      title: 'Build ResNet-18 from scratch',
      body: `Using the BasicBlock above, construct a full ResNet-18: stem + 2+2+2+2 blocks in 4 stages (channels 64, 128, 256, 512) + global pool + FC. Compare your parameter count to <code>torchvision.models.resnet18</code>. Should be within a few %.`,
      hint: `11.7M params total. Biggest source of params is the last 512 → 1000 FC layer (~512k).`
    },
  ])}

  ${project({
    title: 'Transfer learning with a pretrained ResNet on a small custom dataset',
    goal: 'Get 90%+ accuracy on a 5-class dataset with only 50 images per class',
    time: '75 minutes',
    dataset: 'Hymenoptera (ants vs bees) from PyTorch tutorials OR any small image dataset you have',
    intro: `Training a CNN from scratch on 250 images → near random. Transfer learning from ImageNet → 90%+. You'll see this dramatic difference in one experiment.`,
    steps: [
      {
        title: 'Get the dataset',
        body: `Download hymenoptera: <code>!wget https://download.pytorch.org/tutorial/hymenoptera_data.zip</code>, unzip. Or use any set of labeled image folders. Structure should be: <code>data/train/class_a/*.jpg</code> etc.`
      },
      {
        title: 'Data transforms',
        body: `Train: Resize(256), RandomCrop(224), RandomHorizontalFlip, ToTensor, Normalize with ImageNet mean/std. Val: Resize(256), CenterCrop(224), same normalization.`
      },
      {
        title: 'Scratch baseline (sanity check)',
        body: `Train a <em>fresh</em> ResNet-18 from scratch for 20 epochs. Record val accuracy. Expect ~50-60% (near random for 2 classes, or worse for more).`
      },
      {
        title: 'Pretrained + feature extraction',
        body: `<code>model = models.resnet18(weights='DEFAULT')</code>. Freeze: <code>for p in model.parameters(): p.requires_grad=False</code>. Replace final FC: <code>model.fc = nn.Linear(model.fc.in_features, num_classes)</code>. Train only <code>model.fc</code> for 10 epochs.`
      },
      {
        title: 'Pretrained + fine-tuning',
        body: `Unfreeze everything. Lower LR (1e-4 for backbone, 1e-3 for head — use param groups). Train 10 more epochs.`
      },
      {
        title: 'Compare',
        body: `Tabulate: scratch vs feature-extraction vs fine-tuning. Usually: scratch 50-60%, extraction 85-92%, fine-tune 92-96%. Transfer learning is almost always the right choice for small data.`
      },
      {
        title: 'Visualize test predictions',
        body: `Pick 8 val images. Show each with model prediction and ground truth. Celebrate the model's correct picks, interrogate the wrong ones.`
      },
    ],
    extension: `Try different backbones: EfficientNet-B0, ConvNeXt-Tiny. Report accuracy and training time for each. Which is the best tradeoff?`
  })}
`);

// ============================================================
// 8.11 RNNS & SEQUENCE MODELS (rewrite of existing)
// ============================================================
CONTENT.sections['p8-rnn'] = {
  id: 'p8-rnn', title: '8.11 RNNs & Sequence Models', part: 'Part 8 — Deep Learning',
  html: `
  <h1><span class="eyebrow">Part 8 · Deep Learning</span>RNNs & Sequence Models</h1>
  <p>Some data has order: text, time series, audio, DNA. MLPs and CNNs don't exploit order directly. RNNs process one timestep at a time, carrying a hidden state that summarizes everything seen so far.</p>

  <h3>The vanilla RNN cell</h3>
  ${mathBlock("h_t = \\tanh(W_{hh} h_{t-1} + W_{xh} x_t + b_h)")}
  ${mathBlock("y_t = W_{hy} h_t + b_y")}
  <p>At each timestep, combine the previous hidden state with the current input to produce a new hidden state. Same weights across all timesteps (weight sharing in time).</p>

  <h3>Sequence models — the framing</h3>
  <p>Given a sequence x₁, x₂, ..., x_T, the model's output at time t can be used for:</p>
  <ul>
    <li><strong>Sequence classification</strong> — single label for the whole sequence (sentiment)</li>
    <li><strong>Sequence labeling</strong> — label each position (POS tagging, NER)</li>
    <li><strong>Sequence generation</strong> — predict next token (language models)</li>
    <li><strong>Sequence-to-sequence</strong> — encode one sequence, decode another (translation)</li>
  </ul>

  <h3>Text preprocessing</h3>
  ${py(`import collections
import re

def tokenize(text):
    return re.findall(r'\\b\\w+\\b', text.lower())

# Build vocab
class Vocab:
    def __init__(self, tokens, min_freq=1):
        counter = collections.Counter(tokens)
        self.idx_to_token = ['<unk>', '<pad>', '<bos>', '<eos>']
        self.idx_to_token += [t for t, c in counter.most_common() if c >= min_freq]
        self.token_to_idx = {t: i for i, t in enumerate(self.idx_to_token)}

    def __len__(self):
        return len(self.idx_to_token)

    def __getitem__(self, tokens):
        if isinstance(tokens, str):
            return self.token_to_idx.get(tokens, 0)   # 0 = <unk>
        return [self[t] for t in tokens]

text = "The quick brown fox jumps over the lazy dog. The dog sleeps."
tokens = tokenize(text)
vocab = Vocab(tokens)
print(len(vocab), vocab['the'], vocab['cat'])   # 'cat' is <unk>`)}

  <h3>RNN in PyTorch</h3>
  ${py(`import torch
from torch import nn

# Character-level RNN
class CharRNN(nn.Module):
    def __init__(self, vocab_size, hidden_size=256):
        super().__init__()
        self.embed = nn.Embedding(vocab_size, hidden_size)
        self.rnn = nn.RNN(hidden_size, hidden_size, num_layers=1, batch_first=True)
        self.fc = nn.Linear(hidden_size, vocab_size)

    def forward(self, x, h=None):
        # x: (batch, seq_len) of token ids
        x = self.embed(x)                      # (batch, seq_len, hidden)
        out, h = self.rnn(x, h)                # (batch, seq_len, hidden)
        logits = self.fc(out)                  # (batch, seq_len, vocab)
        return logits, h

# Forward a batch
net = CharRNN(vocab_size=len(vocab))
x = torch.randint(0, len(vocab), (4, 10))     # batch=4, seq_len=10
logits, h = net(x)
print(logits.shape)    # (4, 10, vocab_size)`)}

  <h3>Backpropagation Through Time (BPTT)</h3>
  <p>To train, unroll the RNN across the entire sequence, compute loss, and backprop through all timesteps. Gradients flow backward through time via chain rule.</p>
  <p>Problem: at each timestep, the gradient is multiplied by a Jacobian. For long sequences, this product either vanishes or explodes exponentially.</p>

  <h3>Truncated BPTT</h3>
  ${py(`# For language modeling, split long sequences into chunks
seq_len = 50                    # backprop through at most 50 steps
# Detach hidden state between chunks to cut gradient
for batch in loader:
    hidden = hidden.detach()    # STOP gradient from flowing further back
    logits, hidden = net(batch, hidden)
    ...`)}

  ${warnBox("Vanilla RNNs struggle", `<p>Pure RNNs rarely learn dependencies longer than ~10-20 timesteps due to vanishing/exploding gradients. For real work use LSTM or GRU (§8.12). Vanilla RNNs are mostly educational — understanding them makes LSTMs make sense.</p>`)}

  ${exercises([
    {
      difficulty: 'Quick',
      title: 'Predict shape',
      body: `<code>rnn = nn.LSTM(input_size=64, hidden_size=128, num_layers=2, batch_first=True, bidirectional=True)</code>. Input shape (8, 50, 64). What's the output shape?`,
      hint: `(8, 50, 256). Bidirectional doubles the hidden dimension by concatenating forward + backward.`
    },
    {
      difficulty: 'Medium',
      title: 'Character-level generation',
      body: `Train the CharRNN above on a small text (e.g., the first chapter of a public-domain book on Project Gutenberg). After training, sample 200 characters by feeding the model its own output one step at a time. Does it learn word-like chunks?`,
      hint: `For sampling: <code>next_token = torch.multinomial(torch.softmax(logits[0, -1] / temperature, dim=-1), 1)</code>. Use temperature=0.8.`
    },
    {
      difficulty: 'Harder',
      title: 'Gradient norms over depth',
      body: `Track gradient norms at each timestep during BPTT for a vanilla RNN. Use <code>register_hook</code> on intermediate tensors. You should see gradients shrink exponentially as you go back in time. Try with LSTM and the gradient should be far more stable.`,
      hint: `This visually shows the vanishing gradient problem that LSTMs/GRUs solve.`
    },
  ])}

  ${project({
    title: 'Sensor time-series forecasting with RNN',
    goal: 'Forecast the next value in a noisy multivariate time series',
    time: '75 minutes',
    dataset: 'Synthetic: sum of sine waves + noise, or UCI energy consumption dataset',
    intro: `This is the foundation for your C-MAPSS predictive maintenance project. Start with synthetic, then try real sensor data.`,
    steps: [
      {
        title: 'Generate synthetic data',
        body: `<code>t = np.arange(0, 1000, 0.1)</code>, <code>signal = np.sin(t) + 0.5*np.sin(3*t) + 0.2*np.random.randn(len(t))</code>. Train on first 80%, test on last 20%.`
      },
      {
        title: 'Create sliding windows',
        body: `Input: 30 timesteps. Target: next value. Sliding window produces ~8000 training examples.`
      },
      {
        title: 'Build the model',
        body: `<code>nn.LSTM(input_size=1, hidden_size=64, num_layers=2, batch_first=True, dropout=0.1)</code> then <code>nn.Linear(64, 1)</code> on the final timestep.`
      },
      {
        title: 'Train',
        body: `MSE loss, Adam lr=1e-3, 30 epochs. Record train+val loss per epoch.`
      },
      {
        title: 'Evaluate',
        body: `On test, make one-step forecasts. Plot predictions vs actual. Also try multi-step (autoregressive): predict, feed prediction as input, repeat. Error compounds.`
      },
      {
        title: 'Compare to baselines',
        body: `Naïve: predict y_t = y_{t-1}. Persistence is surprisingly competitive on stationary series. LSTM should beat it but not by 10x.`
      },
      {
        title: 'Extend to multivariate',
        body: `Add a second feature (e.g., a different-frequency sine). Change <code>input_size=2</code>. Should still train similarly.`
      },
    ],
    extension: `Swap in the UCI household energy consumption data (hourly power, 2 million readings). Predict power 24 steps ahead. This is closer to real predictive maintenance.`
  })}
`};

// ============================================================
// 8.12 LSTM, GRU & SEQ2SEQ
// ============================================================
register('p8-modern-rnn', '8.12 LSTM, GRU & Seq2Seq', 'Part 8 — Deep Learning', `
  <h1><span class="eyebrow">Part 8 · Deep Learning</span>Modern RNNs — LSTM, GRU, Seq2Seq</h1>
  <p>LSTM (Long Short-Term Memory) and GRU (Gated Recurrent Unit) solve the vanilla RNN's vanishing-gradient problem with gates that control what to remember, what to forget, and what to output. These two cells dominated sequence modeling from 2014-2018 before transformers took over.</p>

  <h3>LSTM — three gates + cell state</h3>
  ${mathBlock("\\begin{aligned} f_t &= \\sigma(W_f [h_{t-1}, x_t] + b_f) \\quad \\text{(forget gate)} \\\\ i_t &= \\sigma(W_i [h_{t-1}, x_t] + b_i) \\quad \\text{(input gate)} \\\\ o_t &= \\sigma(W_o [h_{t-1}, x_t] + b_o) \\quad \\text{(output gate)} \\\\ \\tilde{c}_t &= \\tanh(W_c [h_{t-1}, x_t] + b_c) \\\\ c_t &= f_t \\odot c_{t-1} + i_t \\odot \\tilde{c}_t \\quad \\text{(cell state)} \\\\ h_t &= o_t \\odot \\tanh(c_t) \\end{aligned}")}
  <p>The cell state <code>c_t</code> flows through the network with minimal transformation (just gated additions). Gradients flowing backward through c don't vanish because the path is additive, not multiplicative.</p>

  <h3>GRU — simpler cousin, similar performance</h3>
  ${mathBlock("\\begin{aligned} r_t &= \\sigma(W_r [h_{t-1}, x_t]) \\quad \\text{(reset gate)} \\\\ z_t &= \\sigma(W_z [h_{t-1}, x_t]) \\quad \\text{(update gate)} \\\\ \\tilde{h}_t &= \\tanh(W [r_t \\odot h_{t-1}, x_t]) \\\\ h_t &= (1 - z_t) \\odot h_{t-1} + z_t \\odot \\tilde{h}_t \\end{aligned}")}
  <p>Merges the cell state and hidden state, uses only two gates. Fewer params, often similar accuracy. Trains faster.</p>

  ${py(`import torch
from torch import nn

# LSTM
lstm = nn.LSTM(input_size=64, hidden_size=128, num_layers=2,
               batch_first=True, dropout=0.3, bidirectional=True)
x = torch.randn(8, 50, 64)
out, (h_n, c_n) = lstm(x)
print(out.shape)      # (8, 50, 256) — *2 for bidirectional
print(h_n.shape)      # (4, 8, 128) — 4 = num_layers * num_directions
print(c_n.shape)      # (4, 8, 128)

# GRU — same API, simpler output
gru = nn.GRU(input_size=64, hidden_size=128, num_layers=2, batch_first=True)
out, h_n = gru(x)`)}

  <h3>Seq2Seq (Encoder-Decoder)</h3>
  <p>For tasks where input and output are both sequences but of different length (translation, summarization).</p>
  <ol>
    <li><strong>Encoder:</strong> Read input sequence, produce a single "context" vector (or sequence of vectors).</li>
    <li><strong>Decoder:</strong> Given the context, generate output sequence one token at a time.</li>
  </ol>

  ${py(`import torch
from torch import nn

class Encoder(nn.Module):
    def __init__(self, vocab_size, hidden_size, num_layers=1):
        super().__init__()
        self.embedding = nn.Embedding(vocab_size, hidden_size)
        self.gru = nn.GRU(hidden_size, hidden_size, num_layers, batch_first=True)

    def forward(self, x):
        x = self.embedding(x)
        outputs, hidden = self.gru(x)
        return outputs, hidden          # hidden = the context

class Decoder(nn.Module):
    def __init__(self, vocab_size, hidden_size, num_layers=1):
        super().__init__()
        self.embedding = nn.Embedding(vocab_size, hidden_size)
        self.gru = nn.GRU(hidden_size, hidden_size, num_layers, batch_first=True)
        self.fc = nn.Linear(hidden_size, vocab_size)

    def forward(self, x, hidden):
        x = self.embedding(x)
        outputs, hidden = self.gru(x, hidden)
        logits = self.fc(outputs)
        return logits, hidden

class Seq2Seq(nn.Module):
    def __init__(self, enc, dec):
        super().__init__()
        self.encoder = enc
        self.decoder = dec

    def forward(self, src, tgt):
        _, hidden = self.encoder(src)
        logits, _ = self.decoder(tgt, hidden)
        return logits`)}

  <h3>Teacher forcing</h3>
  <p>During training, feed the decoder the <em>true</em> previous token at each step (not its own predicted token). This stabilizes training. At inference, you have no choice — feed the model's own output.</p>

  <h3>Beam search</h3>
  <p>Greedy decoding (pick highest-prob token at each step) is locally optimal, globally suboptimal. Beam search keeps K candidate sequences at each step. K=4 or K=5 is typical. More = better translations but slower.</p>

  ${py(`# Simplified beam search for a sequence generator
def beam_search(model, src, beam_size=4, max_len=50):
    _, hidden = model.encoder(src)
    # Start with BOS token
    beams = [([BOS], 0.0, hidden)]   # (tokens, log_prob, hidden)

    for _ in range(max_len):
        candidates = []
        for tokens, score, h in beams:
            if tokens[-1] == EOS:
                candidates.append((tokens, score, h))
                continue
            last_token = torch.tensor([[tokens[-1]]])
            logits, new_h = model.decoder(last_token, h)
            log_probs = torch.log_softmax(logits[0, -1], dim=-1)
            top_k = log_probs.topk(beam_size)
            for log_p, tok in zip(top_k.values, top_k.indices):
                candidates.append((tokens + [tok.item()], score + log_p.item(), new_h))
        beams = sorted(candidates, key=lambda x: x[1], reverse=True)[:beam_size]
        if all(b[0][-1] == EOS for b in beams):
            break
    return beams[0][0]`)}

  ${tipBox("Where are LSTMs still used?", `<p><strong>Still strong:</strong> time series forecasting, sensor data (your C-MAPSS project), speech recognition front-ends, small-data regimes.<br><strong>Displaced by transformers:</strong> translation, summarization, language modeling, most NLP tasks. Transformers scale better with data and compute, and parallelize training.</p>`)}

  ${exercises([
    {
      difficulty: 'Quick',
      title: 'LSTM vs GRU parameter count',
      body: `Create <code>lstm = nn.LSTM(100, 200, batch_first=True)</code> and <code>gru = nn.GRU(100, 200, batch_first=True)</code>. Count parameters in each. LSTM has 4 gates × (W_ii + W_hi + biases). GRU has 3. LSTM should have ~4/3× the params.`,
      hint: `LSTM params: 4 × (100 + 200) × 200 + 4 × 200 × 2 ≈ 242k. GRU params: 3 × same ≈ 181k.`
    },
    {
      difficulty: 'Medium',
      title: 'Bidirectional vs unidirectional on sentiment',
      body: `On the SST-2 sentiment dataset (or IMDB), train two small LSTM classifiers: one <code>bidirectional=False</code>, one <code>bidirectional=True</code>. Compare test accuracy. Bidirectional should be 1-3% better because sentiment depends on both directions of context.`,
      hint: `For classification, take the final hidden state (unidirectional) or concat the last forward and first backward hidden states (bidirectional).`
    },
    {
      difficulty: 'Harder',
      title: 'Teacher forcing ratio',
      body: `In seq2seq training, instead of 100% teacher forcing, use a scheduled sampling: 100% teacher-forced early, then linearly anneal to 50% over training. Compare final BLEU/accuracy to 100% teacher-forcing. Scheduled sampling often helps because at inference the model sees its own predictions.`,
      hint: `Sample a Bernoulli with the current teacher-forcing probability to decide at each step whether to use the true token or the model's prediction.`
    },
  ])}

  ${project({
    title: 'Character-level seq2seq: English to pig Latin',
    goal: 'Build a tiny seq2seq translator to solidify encoder-decoder mechanics',
    time: '90 minutes',
    dataset: 'Generate synthetically: English word → pig Latin (e.g., "hello" → "ellohay")',
    intro: `Pig Latin rules: move first consonant cluster to end + "ay"; if starts with vowel, add "way". A perfect toy task for seq2seq — deterministic, short sequences, no labeled data needed (you generate the pairs).`,
    steps: [
      {
        title: 'Generate training pairs',
        body: `Grab a list of 10,000 English words (nltk words corpus or wordfreq). Write a rule-based function <code>to_pig_latin(word)</code>. Generate 10k (input, target) pairs.`
      },
      {
        title: 'Build char vocab',
        body: `Include a-z, <bos>, <eos>, <pad>. Encode inputs and targets. Pad to same length within a batch.`
      },
      {
        title: 'Define encoder-decoder',
        body: `Encoder: Embedding + GRU(hidden_size=64). Decoder: Embedding + GRU(64) + Linear(64, vocab_size).`
      },
      {
        title: 'Training loop with teacher forcing',
        body: `During training, feed decoder the true previous target char. CrossEntropyLoss over all output positions (ignore <pad>). 30 epochs, Adam lr=1e-3.`
      },
      {
        title: 'Evaluate: greedy decode',
        body: `For each word in a held-out test set, run encoder, then decoder one step at a time, always feeding its own argmax prediction. Compute exact-match accuracy.`
      },
      {
        title: 'Add beam search',
        body: `Implement beam search with K=3. Accuracy should be same or slightly better (pig Latin is deterministic so greedy is already optimal once the model learns well).`
      },
      {
        title: 'Test edge cases',
        body: `Try: "apple", "strong", "computer", "deep-learning". Did the model learn to handle consonant clusters correctly?`
      },
    ],
    extension: `Replace GRU with LSTM. Any measurable difference? For this tiny task, probably not. LSTMs shine on longer sequences.`
  })}
`);

// ============================================================
// 8.13 ATTENTION MECHANISMS
// ============================================================
register('p8-attention', '8.13 Attention Mechanisms', 'Part 8 — Deep Learning', `
  <h1><span class="eyebrow">Part 8 · Deep Learning</span>Attention Mechanisms</h1>
  <p>RNNs have a problem: the entire context is compressed into a fixed-size hidden state. For long sequences, this becomes a bottleneck. Attention lets each decoder position look directly at <em>all</em> encoder positions, weighted by relevance.</p>

  <h3>Bahdanau attention (2014) — the original</h3>
  <p>In seq2seq with attention, at decoder timestep t, compute attention weights over all encoder hidden states, then weighted-sum them into a context vector.</p>
  ${mathBlock("\\alpha_{t,s} = \\text{softmax}_s(a(h_{t-1}^{dec}, h_s^{enc}))")}
  ${mathBlock("c_t = \\sum_s \\alpha_{t,s} h_s^{enc}")}
  <p>The scoring function <code>a</code> learns to match query (decoder state) to keys (encoder states). Popular: additive (Bahdanau) and dot-product (Luong).</p>

  <h3>Scaled dot-product attention — the workhorse</h3>
  ${mathBlock("\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right) V")}
  <ul>
    <li><strong>Q (queries):</strong> what am I looking for?</li>
    <li><strong>K (keys):</strong> what content is available at each position?</li>
    <li><strong>V (values):</strong> actual content to retrieve</li>
    <li><strong>1/√d_k:</strong> prevents softmax saturation for large dims</li>
  </ul>

  ${py(`import torch
import torch.nn.functional as F

def scaled_dot_product_attention(Q, K, V, mask=None):
    # Q: (batch, n_queries, d_k)
    # K: (batch, n_keys, d_k)
    # V: (batch, n_keys, d_v)
    d_k = Q.size(-1)
    scores = Q @ K.transpose(-2, -1) / (d_k ** 0.5)   # (batch, n_q, n_k)
    if mask is not None:
        scores = scores.masked_fill(mask == 0, float('-inf'))
    attn = F.softmax(scores, dim=-1)
    return attn @ V, attn

# Test
Q = torch.randn(4, 10, 64)
K = torch.randn(4, 15, 64)
V = torch.randn(4, 15, 32)
output, attn = scaled_dot_product_attention(Q, K, V)
print(output.shape, attn.shape)  # (4, 10, 32) and (4, 10, 15)`)}

  <h3>Self-attention</h3>
  <p>When Q, K, and V all come from the same sequence: each position attends to every other position. This is what transformers do.</p>

  ${py(`# Self-attention from one sequence
def self_attention(X, W_q, W_k, W_v):
    Q = X @ W_q
    K = X @ W_k
    V = X @ W_v
    out, attn = scaled_dot_product_attention(Q, K, V)
    return out, attn

X = torch.randn(4, 10, 64)
W_q = torch.randn(64, 64)
W_k = torch.randn(64, 64)
W_v = torch.randn(64, 64)
out, attn = self_attention(X, W_q, W_k, W_v)`)}

  <h3>Multi-head attention</h3>
  <p>Run attention in parallel multiple times ("heads") with different linear projections. Different heads learn different relations (e.g., one head for syntactic, one for semantic).</p>

  ${py(`import torch
from torch import nn

# Built into PyTorch
mha = nn.MultiheadAttention(embed_dim=512, num_heads=8, batch_first=True)
# embed_dim must be divisible by num_heads → each head sees 64-dim

X = torch.randn(4, 100, 512)
out, attn_weights = mha(X, X, X)     # self-attention: Q=K=V=X
print(out.shape)                      # (4, 100, 512)
print(attn_weights.shape)             # (4, 100, 100) averaged across heads`)}

  <h3>Positional encoding</h3>
  <p>Attention is permutation-invariant — it doesn't know word order. Add positional info to the input.</p>
  ${mathBlock("\\text{PE}_{pos, 2i} = \\sin(pos / 10000^{2i/d})")}
  ${mathBlock("\\text{PE}_{pos, 2i+1} = \\cos(pos / 10000^{2i/d})")}
  <p>Sinusoidal encodings let the model attend to relative positions. Modern variants: learned embeddings, RoPE (rotary position embeddings, used in LLaMA), ALiBi.</p>

  ${py(`import torch
import math

class PositionalEncoding(torch.nn.Module):
    def __init__(self, d_model, max_len=5000):
        super().__init__()
        pe = torch.zeros(max_len, d_model)
        position = torch.arange(max_len).unsqueeze(1).float()
        div_term = torch.exp(torch.arange(0, d_model, 2).float() * (-math.log(10000.0) / d_model))
        pe[:, 0::2] = torch.sin(position * div_term)
        pe[:, 1::2] = torch.cos(position * div_term)
        self.register_buffer('pe', pe.unsqueeze(0))

    def forward(self, x):
        return x + self.pe[:, :x.size(1)]`)}

  ${exercises([
    {
      difficulty: 'Quick',
      title: 'Attention weight sanity check',
      body: `For a query that is <strong>identical</strong> to one of the keys, what do you expect the attention weights to look like? Run scaled_dot_product_attention with Q[0] = K[3] specifically. Verify weight at position 3 is highest.`,
      hint: `Dot product is maximized when vectors align. Before scaling/softmax, score at position 3 should be ||K[3]||². After softmax, position 3 gets the highest attention weight.`
    },
    {
      difficulty: 'Medium',
      title: 'Implement multi-head from scratch',
      body: `Don't use <code>nn.MultiheadAttention</code>. Write a class <code>MyMultiHeadAttention</code> that: (1) projects input to Q/K/V with three Linear layers, (2) reshapes to (batch, n_heads, seq, d_head), (3) applies scaled dot-product, (4) concatenates heads, (5) applies output projection. Verify outputs match <code>nn.MultiheadAttention</code> numerically by copying weights.`,
      hint: `reshape: <code>X.reshape(batch, seq, n_heads, d_head).transpose(1, 2)</code>.`
    },
    {
      difficulty: 'Harder',
      title: 'Attention visualization',
      body: `On a pretrained transformer (use <code>transformers</code> library with <code>output_attentions=True</code>), feed a sentence through and visualize one attention head's weights as a heatmap. Sentence: "The animal didn't cross the street because it was too tired". Find a head where "it" attends strongly to "animal" (coreference).`,
      hint: `<code>from transformers import BertModel, BertTokenizer; model = BertModel.from_pretrained('bert-base-uncased', output_attentions=True)</code>.`
    },
  ])}

  ${project({
    title: 'Attention-augmented seq2seq translator',
    goal: 'Add Bahdanau attention to the pig Latin seq2seq from §8.12 and measure improvement',
    time: '90 minutes',
    dataset: 'Use your pig Latin pairs from §8.12 OR swap for an English↔Spanish small parallel corpus',
    steps: [
      {
        title: 'Start from §8.12 project',
        body: `Copy your working seq2seq. This is the "no attention" baseline.`
      },
      {
        title: 'Add attention module',
        body: `In the decoder, before the RNN step, compute attention over all encoder outputs using the previous decoder hidden state as query. Concatenate the attention context with the decoder input before the RNN.`
      },
      {
        title: 'Use all encoder outputs, not just last hidden',
        body: `Modify encoder to return <code>outputs</code> (all timesteps), not just the final <code>hidden</code>. Decoder now attends to outputs.`
      },
      {
        title: 'Train',
        body: `Same hyperparameters as baseline. Same number of epochs.`
      },
      {
        title: 'Compare',
        body: `Exact-match accuracy: baseline vs with-attention. For pig Latin, both should be near-perfect since the task is deterministic. If you swapped to a longer/harder parallel corpus, attention will help 5-20%.`
      },
      {
        title: 'Visualize attention',
        body: `For one test input, plot the (output_length, input_length) attention matrix as a heatmap. For pig Latin "hello" → "ellohay", you should see the decoder attending back to 'h' when producing 'h' at the end.`
      },
    ],
    extension: `Replace Bahdanau additive attention with scaled dot-product. Performance should be similar but the implementation is cleaner. This is the bridge to transformers (§8.14).`
  })}
`);

// ============================================================
// 8.14 TRANSFORMERS (rewrite)
// ============================================================
CONTENT.sections['p8-transformer'] = {
  id: 'p8-transformer', title: '8.14 Transformers', part: 'Part 8 — Deep Learning',
  html: `
  <h1><span class="eyebrow">Part 8 · Deep Learning</span>Transformers</h1>
  <p>Transformers replaced RNNs on almost every NLP task and now dominate CV too (ViT). The architecture (2017 "Attention Is All You Need" paper) removes recurrence entirely — just stacks of self-attention and feed-forward layers. Parallelizable, scales beautifully with data and compute.</p>

  <h3>Architecture overview</h3>
  <p>A transformer block has 4 essential sub-layers:</p>
  <ol>
    <li><strong>Multi-head self-attention</strong> — each token attends to every other token</li>
    <li><strong>Add & LayerNorm</strong> — residual + normalization</li>
    <li><strong>Position-wise feed-forward</strong> — 2 linear layers with activation, applied per token</li>
    <li><strong>Add & LayerNorm</strong> — residual + normalization again</li>
  </ol>

  <h3>Encoder vs Decoder vs Encoder-Decoder</h3>
  <ul>
    <li><strong>Encoder-only (BERT, RoBERTa):</strong> bidirectional self-attention. Good for understanding: classification, NER, embeddings.</li>
    <li><strong>Decoder-only (GPT, Llama, Claude):</strong> causal (masked) self-attention. Can only attend to past tokens. Good for generation.</li>
    <li><strong>Encoder-Decoder (T5, BART):</strong> encoder reads input, decoder generates output while cross-attending to encoder. Good for translation, summarization.</li>
  </ul>

  <h3>Building a transformer block from scratch</h3>
  ${py(`import torch
from torch import nn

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
        # Pre-norm variant (modern, more stable)
        attn_out, _ = self.attn(self.ln1(x), self.ln1(x), self.ln1(x), attn_mask=mask)
        x = x + self.dropout(attn_out)
        x = x + self.dropout(self.ff(self.ln2(x)))
        return x

# Stack multiple blocks to form encoder or decoder
class TransformerEncoder(nn.Module):
    def __init__(self, vocab_size, d_model=512, n_heads=8, n_layers=6, max_len=5000, num_classes=2):
        super().__init__()
        self.embed = nn.Embedding(vocab_size, d_model)
        self.pos_enc = PositionalEncoding(d_model, max_len)
        self.blocks = nn.ModuleList([TransformerBlock(d_model, n_heads) for _ in range(n_layers)])
        self.cls_head = nn.Linear(d_model, num_classes)

    def forward(self, x):
        x = self.embed(x)
        x = self.pos_enc(x)
        for block in self.blocks:
            x = block(x)
        return self.cls_head(x[:, 0])   # use first token (like BERT's [CLS])`)}

  <h3>Causal masking for decoder-only models</h3>
  ${py(`# Create a causal mask: position i can only attend to positions <= i
def causal_mask(seq_len, device):
    return torch.triu(torch.ones(seq_len, seq_len, device=device) * float('-inf'), diagonal=1)

# In the attention call:
mask = causal_mask(x.size(1), x.device)
attn_out, _ = attn(q, k, v, attn_mask=mask)
# This is how GPT-style models prevent cheating (attending to future tokens)`)}

  <h3>Use pretrained via Hugging Face</h3>
  <p>You'll almost never train transformers from scratch. Use Hugging Face's <code>transformers</code> library.</p>

  ${py(`# pip install transformers

from transformers import AutoTokenizer, AutoModelForSequenceClassification

# Load a pretrained small BERT
tokenizer = AutoTokenizer.from_pretrained('distilbert-base-uncased')
model = AutoModelForSequenceClassification.from_pretrained(
    'distilbert-base-uncased', num_labels=2
)

# Tokenize and predict
inputs = tokenizer("I love this movie!", return_tensors='pt', padding=True, truncation=True)
outputs = model(**inputs)
print(outputs.logits)`)}

  ${tipBox("Transformer fine-tuning recipe", `
    <ul>
      <li><strong>LR:</strong> 2e-5 to 5e-5. Higher LR destroys pretrained weights.</li>
      <li><strong>Epochs:</strong> 2-5. More overfits. Use early stopping.</li>
      <li><strong>Optimizer:</strong> AdamW with weight_decay=0.01.</li>
      <li><strong>Warmup:</strong> 10% of total steps. Linear warmup then linear decay.</li>
      <li><strong>Batch size:</strong> 16-32. Use gradient accumulation if you can't fit.</li>
      <li><strong>Precision:</strong> bf16 on A100+, fp16 elsewhere.</li>
    </ul>
  `)}

  ${exercises([
    {
      difficulty: 'Quick',
      title: 'Causal mask visualization',
      body: `Create a causal mask for seq_len=8. Print it. Verify: row 0 can only see column 0, row 5 can see columns 0-5, etc. The upper triangle is -inf.`,
      hint: `<code>torch.triu(..., diagonal=1)</code> puts -inf strictly above the diagonal.`
    },
    {
      difficulty: 'Medium',
      title: 'Count transformer parameters',
      body: `For a transformer with d_model=768, n_heads=12, n_layers=12, vocab_size=30000, compute the parameter count analytically. Verify against PyTorch. This matches BERT-base's ~110M params.`,
      hint: `Per block: 4 × d_model² (attention Q/K/V/out) + 2 × d_model × d_ff (FFN). 12 blocks × ~7M/block ≈ 85M + embeddings ~23M.`
    },
    {
      difficulty: 'Harder',
      title: 'Sentiment classifier with fine-tuned DistilBERT',
      body: `Fine-tune DistilBERT on the SST-2 sentiment dataset. Target: 90%+ validation accuracy in under 3 epochs. Use HuggingFace's <code>Trainer</code> API.`,
      hint: `<code>from datasets import load_dataset; dataset = load_dataset('sst2')</code>. Batch 32, lr 2e-5, AdamW.`
    },
  ])}

  ${project({
    title: 'Aerospace document QA with a fine-tuned transformer',
    goal: 'Build a question-answering system over a technical PDF (aerospace-relevant for Lockheed portfolio)',
    time: '3 hours',
    dataset: 'Any public NASA technical report or aerospace handbook PDF + manually created QA pairs',
    intro: `This is a mini version of your RAG project (see §9.5) but here we fine-tune instead of retrieve. Good for when documents are small and stable.`,
    steps: [
      {
        title: 'Get a document',
        body: `Download a NASA technical report (ntrs.nasa.gov) or any aerospace reference PDF. Extract text with <code>pypdf</code> or <code>pdfplumber</code>. Clean up headers/footers.`
      },
      {
        title: 'Split into paragraphs',
        body: `Chunk to ~500 token paragraphs with 50-token overlap. You should end up with ~50-200 chunks for a typical 30-page doc.`
      },
      {
        title: 'Generate QA pairs',
        body: `For each paragraph, use Claude (or GPT) via API to generate 2-3 question-answer pairs where the answer is a direct span. Save as JSONL: <code>{context, question, answer_text, answer_start}</code>.`
      },
      {
        title: 'Load a QA model',
        body: `<code>AutoModelForQuestionAnswering.from_pretrained('distilbert-base-uncased-distilled-squad')</code>. Already fine-tuned on SQuAD.`
      },
      {
        title: 'Zero-shot evaluation',
        body: `Run your QA pairs through the pretrained model without fine-tuning. Compute exact-match accuracy. Should be 50-70%.`
      },
      {
        title: 'Fine-tune on your data',
        body: `Use HuggingFace's <code>Trainer</code> for question-answering. 3 epochs, LR 3e-5, batch 8. Should take 20-40 min on Colab T4 or a local GPU.`
      },
      {
        title: 'Compare',
        body: `Zero-shot vs fine-tuned accuracy. On a focused domain, fine-tuning usually lifts 10-20%.`
      },
      {
        title: 'Build a mini UI',
        body: `<code>pip install gradio</code>. Wrap your model in a Gradio Interface with a text box for question and a dropdown for which document section to search. Launch <code>demo.launch(share=True)</code> — you now have a public demo link.`
      },
    ],
    extension: `Replace with a retrieval-augmented approach (see §9.5) — retrieve relevant chunks first, then answer from them. Compare accuracy and robustness.`
  })}
`};

// ============================================================
// 8.15 OPTIMIZATION ALGORITHMS
// ============================================================
register('p8-optimization', '8.15 Optimization Algorithms', 'Part 8 — Deep Learning', `
  <h1><span class="eyebrow">Part 8 · Deep Learning</span>Optimization Algorithms</h1>
  <p>The optimizer chooses how to update weights given the gradient. SGD does the simplest thing. Adam and AdamW do adaptive things and usually converge faster. Schedulers lower the learning rate over time for final convergence.</p>

  <h3>SGD — the baseline</h3>
  ${mathBlock("w_{t+1} = w_t - \\eta \\nabla L(w_t)")}
  <ul>
    <li>Simple. Sometimes gives the best generalization (ResNet training on ImageNet famously uses SGD with momentum).</li>
    <li>Needs careful LR tuning.</li>
  </ul>

  <h3>SGD with momentum</h3>
  ${mathBlock("v_{t+1} = \\mu v_t + \\nabla L(w_t)")}
  ${mathBlock("w_{t+1} = w_t - \\eta v_{t+1}")}
  <p>Accumulates gradients like a ball rolling down a hill. Cuts through saddle points. μ=0.9 is the standard.</p>

  <h3>Adagrad — per-parameter LR</h3>
  <p>Divides the LR by the running sum of squared gradients. Parameters with large gradients get smaller effective LR. Good for sparse gradients. Problem: LR decays too aggressively over time.</p>

  <h3>RMSProp — Adagrad with EMA</h3>
  <p>Replaces the accumulating sum with an exponential moving average. Solves Adagrad's LR decay problem.</p>

  <h3>Adam — momentum + RMSProp</h3>
  ${mathBlock("m_t = \\beta_1 m_{t-1} + (1-\\beta_1) \\nabla L")}
  ${mathBlock("v_t = \\beta_2 v_{t-1} + (1-\\beta_2) (\\nabla L)^2")}
  ${mathBlock("w_{t+1} = w_t - \\eta \\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t} + \\epsilon}")}
  <p>Combines momentum (m) with per-parameter adaptive LR (v). Default in most DL work.</p>

  <h3>AdamW — Adam with decoupled weight decay</h3>
  <p>Adam's <code>weight_decay</code> adds L2 penalty to the gradient (which gets scaled by Adam's adaptive LR). AdamW applies decay as a separate update step. For transformers and modern nets, AdamW is the standard.</p>

  ${py(`import torch
from torch import nn, optim

model = nn.Sequential(nn.Linear(100, 256), nn.ReLU(), nn.Linear(256, 10))

# SGD with momentum
sgd = optim.SGD(model.parameters(), lr=0.1, momentum=0.9, weight_decay=1e-4)

# Adam
adam = optim.Adam(model.parameters(), lr=1e-3, betas=(0.9, 0.999), eps=1e-8)

# AdamW — use this for transformers
adamw = optim.AdamW(model.parameters(), lr=1e-3, weight_decay=0.01, betas=(0.9, 0.999))

# RMSprop — RNNs historically
rmsprop = optim.RMSprop(model.parameters(), lr=1e-3, alpha=0.99)`)}

  <h3>Learning rate scheduling</h3>
  <p>Start high, decrease over time. Critical for final convergence.</p>

  ${py(`from torch.optim.lr_scheduler import StepLR, CosineAnnealingLR, OneCycleLR, ReduceLROnPlateau

optimizer = optim.Adam(model.parameters(), lr=1e-3)

# Step decay: multiply LR by 0.1 every 30 epochs
scheduler = StepLR(optimizer, step_size=30, gamma=0.1)

# Cosine: smoothly anneal from lr to near-zero across all epochs — very popular
scheduler = CosineAnnealingLR(optimizer, T_max=100)

# One-cycle: warmup then cooldown. Good for training from scratch.
scheduler = OneCycleLR(optimizer, max_lr=3e-3, total_steps=len(loader) * epochs)

# Reduce on plateau: halve LR when val loss stops improving
scheduler = ReduceLROnPlateau(optimizer, mode='min', factor=0.5, patience=3)

# In training loop:
for epoch in range(epochs):
    for batch in loader:
        ...
        optimizer.step()
        scheduler.step()  # step-based schedulers
    # For epoch-based:
    # scheduler.step()
    # For plateau:
    # scheduler.step(val_loss)`)}

  ${tipBox("Which optimizer when?", `
    <ul>
      <li><strong>Transformers, modern NNs:</strong> AdamW with cosine schedule + warmup</li>
      <li><strong>ResNet on ImageNet:</strong> SGD+momentum with cosine or step decay (traditionally beats Adam)</li>
      <li><strong>Quick experiments, prototyping:</strong> Adam with constant LR 1e-3 — works for almost everything</li>
      <li><strong>Sparse embeddings (word2vec):</strong> Adagrad or SparseAdam</li>
      <li><strong>RNNs:</strong> RMSprop or Adam, gradient clipping mandatory</li>
    </ul>
  `)}

  ${exercises([
    {
      difficulty: 'Quick',
      title: 'Manual momentum',
      body: `Implement momentum SGD from scratch without using <code>optim.SGD</code>. Track a velocity tensor for each parameter. Verify your implementation matches PyTorch's by training a tiny MLP and comparing loss curves.`,
      hint: `<code>v = mu*v + grad; param -= lr*v</code>. Initialize v to zeros.`
    },
    {
      difficulty: 'Medium',
      title: 'Schedule comparison',
      body: `Train ResNet-18 from scratch on CIFAR-10 for 30 epochs with: (A) constant LR 0.1, (B) StepLR(step=10, gamma=0.1), (C) CosineAnnealing. Plot test accuracy over epochs. Identify the best schedule.`,
      hint: `Cosine usually wins by 1-2% on this task. Constant LR plateaus.`
    },
    {
      difficulty: 'Harder',
      title: 'LR finder',
      body: `Implement Leslie Smith's LR finder: run a few hundred steps of training, linearly increasing LR from 1e-7 to 10. Plot loss vs LR. The LR just before loss explodes is typically a good starting point.`,
      hint: `The <code>torch_lr_finder</code> library implements this, but writing it yourself is illuminating.`
    },
  ])}

  ${project({
    title: 'Optimizer comparison on a real task',
    goal: 'Empirically compare 5 optimizers on the same model and dataset',
    time: '2 hours',
    dataset: 'CIFAR-10',
    steps: [
      {
        title: 'Define the model',
        body: `Use the MiniResNet from §8.10 (or build ResNet-18). Same architecture for all runs.`
      },
      {
        title: 'Define 5 configs',
        body: `(A) SGD momentum=0.9, lr=0.1<br>(B) Adam, lr=1e-3<br>(C) AdamW, lr=1e-3, weight_decay=0.01<br>(D) SGD+cosine annealing<br>(E) AdamW+OneCycleLR`
      },
      {
        title: 'Train each for 30 epochs',
        body: `Same seed. Same batch size (128). Same augmentation (RandomCrop + HorizontalFlip). Record train and test accuracy per epoch.`
      },
      {
        title: 'Plot',
        body: `One figure with 5 test accuracy curves. Annotate best epoch and final accuracy.`
      },
      {
        title: 'Compare',
        body: `Tabulate best accuracy and convergence speed (epochs to reach 70%). Usually: Adam/AdamW converge fastest early; SGD+momentum+cosine achieves highest final accuracy; OneCycle is competitive and fastest-converging.`
      },
      {
        title: 'Interpret',
        body: `Write a 200-word summary of results for your portfolio. Include the plot. This demonstrates hyperparameter rigor.`
      },
    ],
    extension: `Add weight_decay sweep for each optimizer. The interaction between optimizer and regularization is under-studied and often surprising.`
  })}
`);

// ============================================================
// Finalize: update nav and log
// ============================================================
updateNav();
console.log('Part 8 Deep Learning expanded: 15 sections with exercises + mini-projects');

})();
