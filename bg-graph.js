'use strict';
// Prominent sparse ambient graph + dual-crest luminous wave + lockstep text-hit detection.
(() => {
  const canvas = document.getElementById('bg-graph-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let w = 0, h = 0;
  let nodes = [];
  let waves = [];
  let targets = []; // { el, x, y, hitUntil }

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;

    const count = Math.max(42, Math.min(62, Math.round((w * h) / 24000)));
    nodes = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.08 + Math.random() * 0.14;
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 1.2 + Math.random() * 1.4,
        reveal: 0
      });
    }
  }

  function snapshotTargets() {
    const els = document.querySelectorAll('#publications .entry h3, #publications .entry p strong, .project-block h3');
    targets = [];
    els.forEach(el => {
      const r = el.getBoundingClientRect();
      targets.push({ el, x: r.left + r.width * 0.5, y: r.top + r.height * 0.5, active: false, offAt: 0 });
    });
  }

  window.triggerSiteWave = function (x, y) {
    // Always originate from the exact center of the avatar circle when available
    let cx = typeof x === 'number' ? x : w * 0.78;
    let cy = typeof y === 'number' ? y : h * 0.25;
    const av = document.getElementById('avatar-toggle');
    if (av) {
      const ar = av.getBoundingClientRect();
      if (ar.width > 0 && ar.height > 0) {
        cx = ar.left + ar.width * 0.5;
        cy = ar.top + ar.height * 0.5;
      }
    }
    const maxR = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)) + 160;
    snapshotTargets();
    // Single strong luminous wave
    waves.push({ x: cx, y: cy, r: 10, maxR, speed: 9.5, width: 135, strength: 1.0, primary: true });
  };

  function frame(now) {
    ctx.clearRect(0, 0, w, h);

    if (!reduced.matches) {
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -25) n.x = w + 25;
        if (n.x > w + 25) n.x = -25;
        if (n.y < -25) n.y = h + 25;
        if (n.y > h + 25) n.y = -25;
      }
    }

    // Advance & draw dual-crest luminous waves
    for (let i = waves.length - 1; i >= 0; i--) {
      const wv = waves[i];
      wv.r += wv.speed;
      if (wv.r - wv.width > wv.maxR) {
        waves.splice(i, 1);
        continue;
      }
      if (wv.r <= 0) continue;

      const life = Math.max(0, 1 - wv.r / wv.maxR);
      const grad = ctx.createRadialGradient(wv.x, wv.y, Math.max(0, wv.r - wv.width * 0.8), wv.x, wv.y, wv.r + wv.width * 0.45);
      grad.addColorStop(0, 'rgba(126, 196, 162, 0)');
      grad.addColorStop(0.55, `rgba(126, 196, 162, ${(0.26 * wv.strength * life).toFixed(3)})`);
      grad.addColorStop(0.75, `rgba(180, 240, 210, ${(0.14 * wv.strength * life).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(126, 196, 162, 0)');
      ctx.beginPath();
      ctx.arc(wv.x, wv.y, wv.r + wv.width * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(wv.x, wv.y, wv.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(175, 238, 206, ${(0.52 * wv.strength * life).toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Exact lockstep text trigger: only light each target as the primary wave crest touches it
      if (wv.primary) {
        for (let k = 0; k < targets.length; k++) {
          const tg = targets[k];
          const d = Math.hypot(tg.x - wv.x, tg.y - wv.y);
          if (Math.abs(d - wv.r) < 55) {
            if (!tg.active) {
              tg.active = true;
              tg.el.classList.add('wave-hit');
            }
            tg.offAt = now + 1400; // stay softly green for 1.4s after wave passes
          }
        }
      }
    }

    // Turn off expired text highlights cleanly
    for (let k = 0; k < targets.length; k++) {
      const tg = targets[k];
      if (tg.active && now >= tg.offAt) {
        tg.active = false;
        tg.el.classList.remove('wave-hit');
      }
    }

    // Compute wave energy per node
    const hasWaves = waves.length > 0;
    const energies = new Float32Array(nodes.length);
    for (let i = 0; i < nodes.length; i++) {
      let e = 0;
      if (hasWaves) {
        const n = nodes[i];
        for (let k = 0; k < waves.length; k++) {
          const wv = waves[k];
          if (wv.r <= 0) continue;
          const d = Math.hypot(n.x - wv.x, n.y - wv.y);
          const dist = Math.abs(d - wv.r);
          if (dist < wv.width) {
            const crest = Math.cos((dist / wv.width) * Math.PI * 0.5);
            const life = Math.max(0, 1 - wv.r / wv.maxR);
            const val = crest * crest * wv.strength * (0.4 + 0.6 * life);
            if (val > e) e = val;
          }
        }
      }
      energies[i] = e;
      if (e > nodes[i].reveal) nodes[i].reveal = e;
      else if (nodes[i].reveal > 0) nodes[i].reveal = Math.max(0, nodes[i].reveal - 0.01);
    }

    // Draw sparse edges (subtle at rest, prominently glowing emerald-mint when wave hits)
    const maxDist = 200;
    const maxDistSq = maxDist * maxDist;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dSq = dx * dx + dy * dy;
        if (dSq > maxDistSq) continue;
        const fade = 1 - dSq / maxDistSq;
        const e = Math.max(energies[i], energies[j], a.reveal * 0.45, b.reveal * 0.45);
        const alpha = fade * (0.09 + e * 0.78);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = e > 0.06
          ? `rgba(160, 240, 202, ${alpha.toFixed(3)})`
          : `rgba(126, 196, 162, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.7 + e * 1.45;
        ctx.stroke();
      }
    }

    // Draw nodes (prominent bright glow on wave crest)
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const e = Math.max(energies[i], n.reveal * 0.7);
      const r = n.r + e * 3.0;
      const alpha = Math.min(1, 0.22 + e * 0.78);
      ctx.beginPath();
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      ctx.fillStyle = e > 0.1
        ? `rgba(210, 250, 230, ${alpha.toFixed(3)})`
        : `rgba(126, 196, 162, ${alpha.toFixed(3)})`;
      ctx.fill();
    }

    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  requestAnimationFrame(frame);
})();
