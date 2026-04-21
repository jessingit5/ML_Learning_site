// ============================================================
// ML Complete Reference — App Logic
// ============================================================

const STORAGE_KEY = 'ml_ref_theme';
const LAST_PAGE_KEY = 'ml_ref_last_page';

// ============================================================
// Theme
// ============================================================
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  // Code blocks stay dark in both themes for consistent syntax colors
  document.getElementById('theme-icon').textContent = theme === 'light' ? '☀' : '◐';
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
  applyTheme(next);
}

// Initialize theme from storage
(function () {
  let saved = 'dark';
  try { saved = localStorage.getItem(STORAGE_KEY) || 'dark'; } catch (e) {}
  applyTheme(saved);
})();

// ============================================================
// Sidebar rendering
// ============================================================
function renderNav() {
  const navEl = document.getElementById('nav');
  let html = '';
  CONTENT.nav.forEach((section, idx) => {
    const collapsed = idx > 0 && !['Getting Started'].includes(section.title) ? 'collapsed' : '';
    html += `<div class="nav-section ${collapsed}" data-section="${idx}">
      <div class="nav-section-title" onclick="toggleNavSection(this)">
        <span>${section.title}</span>
        <span class="caret">▼</span>
      </div>
      <div class="nav-items">`;
    section.items.forEach(item => {
      const newCls = item.new ? 'new' : '';
      html += `<a class="nav-link ${newCls}" data-id="${item.id}" onclick="go('${item.id}')">${item.label}</a>`;
    });
    html += `</div></div>`;
  });
  navEl.innerHTML = html;
}

function toggleNavSection(el) {
  el.parentElement.classList.toggle('collapsed');
}

function expandNavSectionFor(sectionId) {
  // If clicked id is in a collapsed section, expand it
  const link = document.querySelector(`.nav-link[data-id="${sectionId}"]`);
  if (link) {
    const section = link.closest('.nav-section');
    if (section) section.classList.remove('collapsed');
  }
}

function setActiveNav(sectionId) {
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const link = document.querySelector(`.nav-link[data-id="${sectionId}"]`);
  if (link) {
    link.classList.add('active');
    // Scroll it into view within the sidebar
    link.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
}

// ============================================================
// Section rendering
// ============================================================
let currentSectionId = null;

function go(sectionId) {
  const section = CONTENT.sections[sectionId];
  if (!section) {
    console.warn('Unknown section:', sectionId);
    return;
  }
  currentSectionId = sectionId;

  // Hide search results if any
  document.getElementById('search-results').classList.remove('active');
  const searchInput = document.getElementById('search');
  if (searchInput.value) searchInput.value = '';

  // Update breadcrumb
  document.getElementById('bc-current').textContent =
    section.part === 'Getting Started' ? section.title : `${section.part} / ${section.title}`;

  // Render content
  const container = document.getElementById('section-container');
  let html = `<div class="section active">${section.html}`;

  // Page nav (prev/next)
  const flat = flattenNav();
  const idx = flat.findIndex(x => x.id === sectionId);
  if (idx >= 0) {
    html += `<div class="page-nav">`;
    if (idx > 0) {
      const prev = flat[idx - 1];
      html += `<a class="page-nav-btn" onclick="go('${prev.id}')">
        <span class="label">← Previous</span>
        <span class="title">${prev.label}</span>
      </a>`;
    } else {
      html += `<div style="flex:1"></div>`;
    }
    if (idx < flat.length - 1) {
      const next = flat[idx + 1];
      html += `<a class="page-nav-btn next" onclick="go('${next.id}')">
        <span class="label">Next →</span>
        <span class="title">${next.label}</span>
      </a>`;
    } else {
      html += `<div style="flex:1"></div>`;
    }
    html += `</div>`;
  }
  html += `</div>`;

  container.innerHTML = html;

  // Render KaTeX
  if (typeof renderMathInElement !== 'undefined') {
    renderMathInElement(container, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  }

  // Render code highlighting
  if (typeof hljs !== 'undefined') {
    container.querySelectorAll('pre code').forEach(el => {
      hljs.highlightElement(el);
    });
  }

  // Update nav state
  expandNavSectionFor(sectionId);
  setActiveNav(sectionId);

  // Update URL hash
  history.replaceState(null, '', '#' + sectionId);

  // Remember last visited
  try { localStorage.setItem(LAST_PAGE_KEY, sectionId); } catch (e) {}

  // Scroll content to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Close mobile sidebar
  document.getElementById('sidebar').classList.remove('open');
}

function flattenNav() {
  const out = [];
  CONTENT.nav.forEach(s => s.items.forEach(i => out.push(i)));
  return out;
}

// ============================================================
// Copy code buttons
// ============================================================
function copyCode(btn) {
  const pre = btn.closest('.code-block').querySelector('pre code');
  const text = pre.textContent;
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = '✓ Copied';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'Copy';
      btn.classList.remove('copied');
    }, 1500);
  }).catch(() => {
    // Fallback for older browsers
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); btn.textContent = '✓ Copied'; } catch (e) {}
    document.body.removeChild(ta);
    setTimeout(() => btn.textContent = 'Copy', 1500);
  });
}

// ============================================================
// Search
// ============================================================
let searchTimer;
function handleSearch(query) {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => doSearch(query), 150);
}

function doSearch(query) {
  const resultsEl = document.getElementById('search-results');
  const sectionEl = document.querySelector('#section-container .section');
  query = query.trim();
  if (query.length < 2) {
    resultsEl.classList.remove('active');
    if (sectionEl) sectionEl.style.display = '';
    return;
  }

  const lc = query.toLowerCase();
  const matches = [];
  Object.values(CONTENT.sections).forEach(section => {
    // Strip HTML for search
    const text = section.html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
    const titleMatch = section.title.toLowerCase().includes(lc);
    const partMatch = section.part.toLowerCase().includes(lc);
    const bodyMatch = text.toLowerCase().includes(lc);
    if (titleMatch || partMatch || bodyMatch) {
      // Extract snippet around the match
      let snippet = '';
      const bodyIdx = text.toLowerCase().indexOf(lc);
      if (bodyIdx >= 0) {
        const start = Math.max(0, bodyIdx - 60);
        const end = Math.min(text.length, bodyIdx + query.length + 120);
        snippet = (start > 0 ? '…' : '') + text.substring(start, end) + (end < text.length ? '…' : '');
        const regex = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
        snippet = snippet.replace(regex, m => `<mark>${m}</mark>`);
      } else {
        snippet = text.substring(0, 180) + '…';
      }
      const score = (titleMatch ? 100 : 0) + (partMatch ? 10 : 0) + (bodyMatch ? 1 : 0);
      matches.push({ section, snippet, score });
    }
  });

  matches.sort((a, b) => b.score - a.score);

  if (matches.length === 0) {
    resultsEl.innerHTML = `<p style="color:var(--text-muted); padding: 20px 0;">No results for "<strong>${query}</strong>"</p>`;
  } else {
    resultsEl.innerHTML = `
      <h2 style="margin-top: 0;">Search results (${matches.length})</h2>
      ${matches.slice(0, 20).map(m => `
        <div class="search-result" onclick="go('${m.section.id}')">
          <div class="search-result-section">${m.section.part}</div>
          <div class="search-result-title">${m.section.title}</div>
          <div class="search-result-snippet">${m.snippet}</div>
        </div>
      `).join('')}
    `;
  }

  resultsEl.classList.add('active');
  if (sectionEl) sectionEl.style.display = 'none';
}

// ============================================================
// Init
// ============================================================
function init() {
  renderNav();

  // Theme toggle
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

  // Search
  const searchInput = document.getElementById('search');
  searchInput.addEventListener('input', e => handleSearch(e.target.value));
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      searchInput.value = '';
      document.getElementById('search-results').classList.remove('active');
      go(currentSectionId || 'home');
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      searchInput.focus();
    }
  });

  // Initial route
  const hash = window.location.hash.replace('#', '');
  let last = null;
  try { last = localStorage.getItem(LAST_PAGE_KEY); } catch (e) {}
  const initial = (hash && CONTENT.sections[hash]) ? hash
                : (last && CONTENT.sections[last]) ? last
                : 'home';
  go(initial);

  // Hash change (browser back/forward)
  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '');
    if (h && CONTENT.sections[h] && h !== currentSectionId) go(h);
  });
}

// Wait for DOM + libraries
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
