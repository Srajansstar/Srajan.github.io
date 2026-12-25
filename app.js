'use strict';
const $ = (s, root=document) => root.querySelector(s);
const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const projects = window.PROJECTS || [];

function render(filter='All') {
  const list = projects.filter(p => filter === 'All' || p.category === filter);
  const grid = $('#projects-list');
  if (!grid) return;

  const html = list.map(p => {
    const meta = [];
    if (p.url) {
      const label = p.url.includes('openreview') ? 'OPENREVIEW ↗' : (p.url.includes('arxiv') ? 'ARXIV ↗' : (p.url.includes('ieee') ? 'IEEE XPLORE ↗' : 'PAPER ↗'));
      meta.push(`<a href="${escapeHTML(p.url)}" target="_blank" rel="noopener">${label}</a>`);
    }
    if (p.arxiv) {
      meta.push(`<a href="${escapeHTML(p.arxiv)}" target="_blank" rel="noopener">ARXIV ↗</a>`);
    }
    if (p.github) {
      meta.push(`<a href="${escapeHTML(p.github)}" target="_blank" rel="noopener">GITHUB ↗</a>`);
    }
    meta.push(`<span>${escapeHTML(p.year)}</span>`);
    return `
      <article class="project-block" data-id="${escapeHTML(p.id)}">
        <div class="project-block-top">
          <span class="project-cat">${escapeHTML(p.category)}</span>
          <span class="project-year">${escapeHTML(p.year)}</span>
        </div>
        <h3><button type="button" class="entry-trigger" data-project="${escapeHTML(p.id)}">${escapeHTML(p.title)}</button></h3>
        <p>${escapeHTML(p.text)}</p>
        <div class="project-block-meta">${meta.filter(m => m.includes('<a ')).join('')}</div>
      </article>
    `;
  }).join('');

  grid.innerHTML = html;

  const filterStatus = $('#filter-status');
  if (filterStatus) filterStatus.textContent = `Showing ${list.length} projects${filter === 'All' ? '' : ` in ${filter}`}.`;
  const allCount = $('#all-count');
  if (allCount) allCount.textContent = String(projects.length).padStart(2, '0');
}

render();

const filtersEl = $('.filters');
if (filtersEl) {
  filtersEl.addEventListener('click', e => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    document.querySelectorAll('[data-filter]').forEach(x => {
      x.classList.toggle('active', x === b);
      x.setAttribute('aria-pressed', String(x === b));
    });
    render(b.dataset.filter);
  });
}

const dialog = $('#project-dialog');
const projectsContainer = $('#projects-list');
if (projectsContainer && dialog) {
  projectsContainer.addEventListener('click', e => {
    const button = e.target.closest('[data-project]');
    if (!button) return;
    const p = projects.find(x => x.id === button.dataset.project);
    if (!p) return;
    $('#dialog-body').innerHTML = `
      <p class="eyebrow">${escapeHTML(p.category)} · ${escapeHTML(p.status)}</p>
      <h2 id="dialog-title">${escapeHTML(p.title)}</h2>
      ${p.subtitle ? `<p class="dialog-subtitle"><em>${escapeHTML(p.subtitle)}</em></p>` : ''}
      <p class="dialog-detail">${escapeHTML(p.detail)}</p>
      <div class="tags">${p.tags.map(t => `<span>${escapeHTML(t)}</span>`).join('')}</div>
      <div class="dialog-actions">
        ${p.url ? `<a class="button" href="${escapeHTML(p.url)}" target="_blank" rel="noopener">Read the paper ↗</a>` : ''}
        ${p.arxiv ? `<a class="button button-outline" href="${escapeHTML(p.arxiv)}" target="_blank" rel="noopener">arXiv preprint ↗</a>` : ''}
        ${p.github ? `<a class="button button-outline" href="${escapeHTML(p.github)}" target="_blank" rel="noopener">View code on GitHub ↗</a>` : ''}
        ${!p.url && !p.github ? `<span class="dialog-status-pill">Code &amp; manuscript in preparation</span>` : ''}
      </div>
    `;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  });
}

$('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
  const r = dialog.getBoundingClientRect();
  if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dialog.close();
});
dialog.addEventListener('close', () => document.body.style.overflow = '');

const menu = $('.menu-button'), nav = $('#nav');
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

function setupCopy(btnId, text, defaultLabel) {
  const btn = $(btnId);
  if (!btn) return;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = 'Copied ✓';
      $('#copy-status').textContent = `${text} copied to clipboard.`;
      setTimeout(() => btn.textContent = defaultLabel, 2200);
    } catch {
      btn.textContent = text;
      $('#copy-status').textContent = 'Copy unavailable. Select the address manually.';
    }
  });
}
setupCopy('#copy-email', 'srajan22@iisertvm.ac.in', 'Copy IISER email');
setupCopy('#copy-gmail', 'srajansstar@gmail.com', 'Copy Gmail');

$('#year').textContent = new Date().getFullYear();

// Render Srajan's original artwork (statically rendered in HTML, fallback dynamic)
const sketches = window.SKETCHES || [];
const sketchGallery = $('#sketch-gallery');
if (sketchGallery && sketchGallery.children.length === 0) {
  sketchGallery.innerHTML = sketches.map((s, i) => {
    const isLandscape = s.orientation === 'landscape';
    return `
      <div class="sketch-mini-card ${isLandscape ? 'landscape' : 'portrait'}" data-index="${i}">
        <div class="sketch-thumb-wrap ${isLandscape ? 'landscape' : 'portrait'}" data-sketch-index="${i}" role="button" tabindex="0" aria-label="Hand-drawn study ${i+1}" onclick="handleSketchClick(this, ${i})">
          <img src="${escapeHTML(s.image)}" alt="Hand-drawn study ${i+1}" loading="lazy">
          <div class="sketch-tap-prompt">
            <span class="sketch-tap-pill">Tap to reveal</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Sample sketches toggle (bulletproof, works directly & inline)
window.setSketchesVisible = function(show) {
  const wrap = $('#sketch-gallery-wrap');
  const btn = $('#toggle-sketches');
  if (!wrap) return;

  if (typeof show !== 'boolean') {
    const isHidden = wrap.hasAttribute('hidden') || wrap.hidden || wrap.style.display === 'none' || (window.getComputedStyle && getComputedStyle(wrap).display === 'none');
    show = isHidden;
  }

  if (show) {
    wrap.removeAttribute('hidden');
    wrap.hidden = false;
    wrap.style.setProperty('display', 'flex', 'important');
    if (btn) {
      btn.textContent = 'Hide sample sketches ↑';
      btn.setAttribute('aria-expanded', 'true');
    }
  } else {
    wrap.setAttribute('hidden', '');
    wrap.hidden = true;
    wrap.style.setProperty('display', 'none', 'important');
    if (btn) {
      btn.textContent = 'View sample sketches ↓';
      btn.setAttribute('aria-expanded', 'false');
    }
  }
};
window.toggleSketchGallery = window.setSketchesVisible;

const sketchDialog = $('#sketch-dialog');
if (sketchDialog) {
  const openSketch = (index) => {
    const s = sketches[index];
    if (!s) return;
    const isLandscape = s.orientation === 'landscape';
    $('#sketch-dialog-body').innerHTML = `
      <div class="sketch-dialog-content ${isLandscape ? 'landscape' : 'portrait'}">
        <img src="${escapeHTML(s.image)}" alt="Original sketch">
        <div class="sketch-dialog-meta">
          <span class="sketch-meta-badge">${isLandscape ? 'Landscape study' : 'Portrait study'}</span>
          <a class="button button-outline" href="${escapeHTML(s.image)}" target="_blank" rel="noopener">Open full resolution ↗</a>
        </div>
      </div>
    `;
    sketchDialog.showModal();
    document.body.style.overflow = 'hidden';
  };
  window.openSketchModal = openSketch;

  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const thumb = document.activeElement?.closest('.sketch-thumb-wrap');
      if (thumb) {
        e.preventDefault();
        const index = Number(thumb.dataset.sketchIndex);
        if (typeof window.handleSketchClick === 'function') {
          window.handleSketchClick(e, thumb, index);
        }
      }
    }
  });

  const closeSketchBtn = $('.close-sketch-dialog');
  if (closeSketchBtn) closeSketchBtn.addEventListener('click', () => sketchDialog.close());
  sketchDialog.addEventListener('click', e => {
    const r = sketchDialog.getBoundingClientRect();
    if (e.target === sketchDialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) {
      sketchDialog.close();
    }
  });
  sketchDialog.addEventListener('close', () => document.body.style.overflow = '');
}
