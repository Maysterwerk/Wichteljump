window.__wichtelBooted = true;
(() => {
  function showFatalError(msg) {
    const eb = document.getElementById('errBanner');
    if (eb) {
      eb.style.display = 'block';
      eb.textContent = 'Fehler: ' + msg;
    }
  }
  window.addEventListener('error', (ev) => {
    showFatalError((ev.message || 'Unbekannter Fehler') + (ev.lineno ? ' (Zeile ' + ev.lineno + ')' : ''));
  });
  window.addEventListener('unhandledrejection', (ev) => {
    showFatalError('Promise-Fehler: ' + (ev.reason && ev.reason.message ? ev.reason.message : String(ev.reason)));
  });

  if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, r) {
      const rad = Array.isArray(r) ? r[0] : (r || 0);
      const radius = Math.min(rad, w / 2, h / 2);
      this.beginPath();
      this.moveTo(x + radius, y);
      this.arcTo(x + w, y, x + w, y + h, radius);
      this.arcTo(x + w, y + h, x, y + h, radius);
      this.arcTo(x, y + h, x, y, radius);
      this.arcTo(x, y, x + w, y, radius);
      this.closePath();
      return this;
    };
  }

  const TILE = window.TILE;
  const WORLD_H = window.WORLD_H;
  const DIFFICULTIES = window.DIFFICULTIES;
  const POWERUP_DUR = window.POWERUP_DUR;
  const BAUBLE_SPOTS = window.BAUBLE_SPOTS;
  const GIFT_SPOTS = window.GIFT_SPOTS;
  const LEVELS = window.LEVELS;
  const { unlockAudio, SFX } = window.WichtelAudio;

  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const itemSlotsEl = document.getElementById('itemSlots');
  const itemsSummaryEl = document.getElementById('itemsSummary');
  const levelBadgeEl = document.getElementById('levelBadge');
  const livesRowEl = document.getElementById('livesRow');
  const scoreHudEl = document.getElementById('scoreHud');
  const highScoreListEl = document.getElementById('highScoreList');
  const menuHighScoreListEl = document.getElementById('menuHighScoreList');
  let score = 0;
  let starsCollected = 0;
  let levelStars = [];
  const HS_KEY = 'wichtel_sprung_highscores_v1';

  function loadHighScores() {
    try {
      const raw = localStorage.getItem(HS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function saveHighScore(pts, stars, lvlReached) {
    const list = loadHighScores();
    const now = new Date();
    const dateStr = now.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' });
    list.push({ score: pts, stars, lvl: lvlReached, diff: currentDiff, date: dateStr });
    list.sort((a, b) => b.score - a.score);
    const top = list.slice(0, 5);
    try { localStorage.setItem(HS_KEY, JSON.stringify(top)); } catch (e) {}
    return top;
  }

  function renderHighScores(list) {
    const diffNames = { very_easy: 'Sehr einfach', easy: 'Entspannt', normal: 'Normal', hard: 'Knackig' };
    const html = (!list || list.length === 0)
      ? '<div style="text-align:center;color:#94a3b8;">Noch keine Highscores</div>'
      : '<div style="font-weight:700;color:#ffd166;margin-bottom:6px;text-align:center;">🏆 Bestenliste</div>' +
        list.map((e, i) => `<div style="display:flex;justify-content:space-between;padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.08);"><span>${i + 1}. <strong>${e.score}</strong> Pkt</span><span style="color:#cbd5e1;">⭐ ${e.stars || 0} · ${diffNames[e.diff] || e.diff} · ${e.date || ''}</span></div>`).join('');
    if (highScoreListEl) highScoreListEl.innerHTML = html;
    if (menuHighScoreListEl) menuHighScoreListEl.innerHTML = html;
  }

  const startOverlay = document.getElementById('startOverlay');
  const levelClearOverlay = document.getElementById('levelClearOverlay');
  const levelClearTitle = document.getElementById('levelClearTitle');
  const levelClearDetails = document.getElementById('levelClearDetails');
  const nextLevelBtn = document.getElementById('nextLevelBtn');
  const levelClearScoresBtn = document.getElementById('levelClearScoresBtn');
  const scoreMenuBtn = document.getElementById('scoreMenuBtn');
  const scoreOverlay = document.getElementById('scoreOverlay');
  const closeScoreBtn = document.getElementById('closeScoreBtn');
  const winOverlay = document.getElementById('winOverlay');
  const loseOverlay = document.getElementById('loseOverlay');
  const winDetails = document.getElementById('winDetails');
  const teaToast = document.getElementById('teaToast');
  const levelBanner = document.getElementById('levelBanner');
  const stageTransition = document.getElementById('stageTransition');
  const transitionTitle = document.getElementById('transitionTitle');
  const transitionSub = document.getElementById('transitionSub');
  const powerupHudEl = document.getElementById('powerupHud');
  const soundBtn = document.getElementById('soundBtn');
  const soundIcon = document.getElementById('soundIcon');
  const soundLabel = document.getElementById('soundLabel');

  let overlayGuardUntil = 0;
  function showOverlayWithGuard(el, guardMs = 380) {
    if (!el) return;
    overlayGuardUntil = performance.now() + guardMs;
    el.classList.add('show');
  }
  function isOverlayGuarded() {
    return performance.now() < overlayGuardUntil;
  }

  let currentDiff = 'normal';
  let MAX_LIVES = DIFFICULTIES[currentDiff].maxLives;
  let currentLevelIdx = 0;
  let level = LEVELS[0];

  function getWorldH() {
    return level && level.worldH ? level.worldH : WORLD_H;
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const aspect = rect.height > 0 ? rect.width / rect.height : (16 / 9);
    const logicH = WORLD_H;
    const logicW = Math.max(8 * TILE, Math.round(logicH * aspect));
    canvas.width = Math.round(logicW * dpr);
    canvas.height = Math.round(logicH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function getLogicViewW() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    return canvas.width / dpr;
  }

  const keys = { left: false, right: false, jump: false };
  let jumpPressedEdge = false;

  window.addEventListener('keydown', (e) => {
    unlockAudio();
    if (['ArrowLeft', 'KeyA'].includes(e.code)) keys.left = true;
    if (['ArrowRight', 'KeyD'].includes(e.code)) keys.right = true;
    if (['Space', 'ArrowUp', 'KeyW'].includes(e.code)) {
      if (!keys.jump) jumpPressedEdge = true;
      keys.jump = true;
      e.preventDefault();
    }
  });
  window.addEventListener('keyup', (e) => {
    if (['ArrowLeft', 'KeyA'].includes(e.code)) keys.left = false;
    if (['ArrowRight', 'KeyD'].includes(e.code)) keys.right = false;
    if (['Space', 'ArrowUp', 'KeyW'].includes(e.code)) keys.jump = false;
  });

  document.querySelectorAll('.tbtn').forEach(btn => {
    const k = btn.dataset.key;
    const down = (e) => {
      e.preventDefault();
      unlockAudio();
      btn.classList.add('active');
      if (k === 'jump' && !keys.jump) jumpPressedEdge = true;
      keys[k] = true;
    };
    const up = (e) => {
      e.preventDefault();
      btn.classList.remove('active');
      keys[k] = false;
    };
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('pointerleave', up);
  });

  soundBtn.addEventListener('click', () => {
    const next = !window.WichtelAudio.isEnabled();
    window.WichtelAudio.setEnabled(next);
    soundBtn.setAttribute('aria-pressed', String(next));
    soundIcon.textContent = next ? '🔊' : '🔇';
    soundLabel.textContent = next ? 'Ton an' : 'Ton aus';
  });

  function getTargetSpotForItem(it, deliveredList) {
    const sameKind = deliveredList.filter(x => x.kind === it.kind);
    const idx = sameKind.indexOf(it);
    const listIdx = idx >= 0 ? idx : sameKind.length;
    return it.kind === 'bauble'
      ? BAUBLE_SPOTS[listIdx % BAUBLE_SPOTS.length]
      : GIFT_SPOTS[listIdx % GIFT_SPOTS.length];
  }

  let selectedVariant = 'girl';
  let gameStarted = false;
  const activePowerups = { shield: 0, jump: 0, magnet: 0, candy: 0 };
  let checkpoint = null;
  let levelPowerups = [];
  let levelCheckpoints = [];

  const player = {
    x: level.spawn.x,
    y: level.spawn.y,
    w: 28,
    h: 42,
    vx: 0,
    vy: 0,
    facing: 1,
    onGround: false,
    coyote: 0,
    jumpBuffer: 0,
    scaleX: 1,
    scaleY: 1,
    runTime: 0,
    hatAngle: 0,
    sackSwing: 0,
    sackPop: 0
  };

  let treePulse = 0;
  let teaHitState = null;
  let respawnGraceTimer = 0;
  let treeAnimState = null;
  let finaleCelebration = null;

  function startFinaleCelebration() {
    if (SFX.finaleFanfare) SFX.finaleFanfare();
    const viewW = getLogicViewW();
    const colors = ['#ffd166', '#ff5d8f', '#4cc9f0', '#52b788', '#ffffff', '#ff9f1c'];
    const particles = [];
    const bursts = [
      { cx: viewW * 0.25, cy: WORLD_H * 0.34, count: 55, delay: 0.0 },
      { cx: viewW * 0.75, cy: WORLD_H * 0.32, count: 55, delay: 0.25 },
      { cx: viewW * 0.50, cy: WORLD_H * 0.28, count: 80, delay: 0.50 }
    ];
    for (const b of bursts) {
      for (let i = 0; i < b.count; i++) {
        const angle = (Math.PI * 2 * i) / b.count + (Math.random() - 0.5) * 0.25;
        const speed = 90 + Math.random() * 250;
        particles.push({
          x: b.cx,
          y: b.cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 60,
          size: 5 + Math.random() * 7,
          color: colors[Math.floor(Math.random() * colors.length)],
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 9,
          delay: b.delay,
          life: 0,
          maxLife: 2.2 + Math.random() * 1.4,
          shape: i % 3 === 0 ? 'star' : 'rect'
        });
      }
    }
    finaleCelebration = {
      timer: 0,
      overlayDelay: 3.1,
      overlayShown: false,
      nextBurstTimer: 0.55,
      particles,
      colors
    };
  }

  function updateFinaleCelebration(dt) {
    if (!finaleCelebration) return;
    const fc = finaleCelebration;
    const viewW = getLogicViewW();
    fc.timer += dt;
    fc.nextBurstTimer -= dt;
    if (fc.timer < 2.6 && fc.nextBurstTimer <= 0) {
      fc.nextBurstTimer = 0.55 + Math.random() * 0.35;
      const bx = viewW * (0.18 + Math.random() * 0.64);
      const by = WORLD_H * (0.18 + Math.random() * 0.32);
      for (let i = 0; i < 36; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 70 + Math.random() * 200;
        fc.particles.push({
          x: bx, y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 40,
          size: 4 + Math.random() * 6,
          color: fc.colors[Math.floor(Math.random() * fc.colors.length)],
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 8,
          delay: 0,
          life: 0,
          maxLife: 1.8 + Math.random() * 1.1,
          shape: i % 4 === 0 ? 'star' : 'rect'
        });
      }
    }

    for (let i = fc.particles.length - 1; i >= 0; i--) {
      const p = fc.particles[i];
      if (p.delay > 0) {
        p.delay -= dt;
        continue;
      }
      p.life += dt;
      p.vy += 240 * dt;
      p.vx *= 0.985;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vRot * dt;
      if (p.life >= p.maxLife) {
        fc.particles.splice(i, 1);
      }
    }

    if (!fc.overlayShown && fc.timer >= fc.overlayDelay) {
      fc.overlayShown = true;
      const wt = document.getElementById('winTitle');
      if (wt) wt.textContent = `Alle ${LEVELS.length} Level gemeistert!`;
      const heartBonus = lives * 25;
      const perfectBonus = deaths === 0 ? 50 : 0;
      const bonus = heartBonus + perfectBonus;
      score += bonus;
      updateHUD();
      const top = saveHighScore(score, starsCollected, LEVELS.length);
      renderHighScores(top);
      const bonusText = perfectBonus > 0
        ? `+${heartBonus} Herz-Bonus (${lives}×25), +${perfectBonus} Perfekt-Bonus`
        : `+${heartBonus} Herz-Bonus (${lives}×25)`;
      winDetails.textContent = `Endstand: ${score} Punkte (${bonusText}) · ${starsCollected} Goldsterne gesammelt!`;
      showOverlayWithGuard(winOverlay);
    }
  }

  function drawFinaleCelebration(viewW) {
    if (!finaleCelebration) return;
    const fc = finaleCelebration;
    ctx.save();
    const pulse = 0.08 + 0.05 * Math.sin(fc.timer * 4);
    ctx.fillStyle = `rgba(255, 215, 102, ${pulse})`;
    ctx.fillRect(0, 0, viewW, WORLD_H);

    for (const p of fc.particles) {
      if (p.delay > 0) continue;
      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === 'star') {
        ctx.beginPath();
        for (let s = 0; s < 5; s++) {
          const a1 = (s * 2 * Math.PI) / 5 - Math.PI / 2;
          const a2 = a1 + Math.PI / 5;
          ctx.lineTo(Math.cos(a1) * p.size, Math.sin(a1) * p.size);
          ctx.lineTo(Math.cos(a2) * p.size * 0.45, Math.sin(a2) * p.size * 0.45);
        }
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillRect(-p.size * 0.6, -p.size * 0.35, p.size * 1.2, p.size * 0.7);
      }
      ctx.restore();
    }

    if (!fc.overlayShown) {
      const bob = Math.sin(fc.timer * 6) * 6;
      ctx.save();
      ctx.translate(viewW / 2, WORLD_H * 0.24 + bob);
      ctx.fillStyle = 'rgba(18, 12, 32, 0.85)';
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-220, -34, 440, 68, 20);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fff3b0';
      ctx.font = 'bold 26px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`Alle ${LEVELS.length} Level geschafft!`, 0, 0);
      ctx.restore();
    }
    ctx.restore();
  }

  let transitionState = null;
  let toastTimeout = null;
  let bannerTimeout = null;

  let cameraX = 0;
  let cameraY = 0;
  let won = false;
  let lost = false;
  let lives = MAX_LIVES;
  let deaths = 0;

  let shakeTime = 0;
  let shakeIntensity = 0;
  let flashAlpha = 0;
  const particles = [];

  const snowflakes = Array.from({ length: 64 }, () => ({
    x: Math.random() * 2500,
    y: Math.random() * 190,
    r: 1 + Math.random() * 1.8,
    speed: 14 + Math.random() * 22,
    drift: Math.random() * Math.PI * 2
  }));

  function showLevelBanner() {
    levelBanner.textContent = level.name;
    levelBanner.classList.add('show');
    clearTimeout(bannerTimeout);
    bannerTimeout = setTimeout(() => levelBanner.classList.remove('show'), 2400);
  }

  function showToast(msg) {
    teaToast.textContent = msg;
    teaToast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => teaToast.classList.remove('show'), 1700);
  }

  function triggerShake(intensity = 3, duration = 0.1) {
    shakeIntensity = Math.max(shakeIntensity, intensity);
    shakeTime = Math.max(shakeTime, duration);
  }

  function spawnParticles(x, y, count, opts = {}) {
    const {
      color = '#fff6e5',
      speedMin = 25,
      speedMax = 95,
      sizeMin = 2,
      sizeMax = 4.5,
      lifeMin = 0.25,
      lifeMax = 0.55,
      gravity = 180,
      angleMin = 0,
      angleMax = Math.PI * 2
    } = opts;
    for (let i = 0; i < count; i++) {
      const a = angleMin + Math.random() * (angleMax - angleMin);
      const sp = speedMin + Math.random() * (speedMax - speedMin);
      particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        r: sizeMin + Math.random() * (sizeMax - sizeMin),
        color,
        life: lifeMin + Math.random() * (lifeMax - lifeMin),
        maxLife: lifeMax,
        gravity
      });
    }
  }

  function hit(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function getCounts() {
    let carried = 0, delivered = 0;
    for (const it of level.items) {
      if (it.status === 'carried') carried++;
      if (it.status === 'delivered') delivered++;
    }
    return { carried, delivered };
  }

  function itemIconSvg(it) {
    if (it.kind === 'bauble') {
      return `<svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="9" y="2" width="6" height="4" rx="1" fill="#f4c95d"/>
        <circle cx="12" cy="14" r="8" fill="${it.color}"/>
        <circle cx="9.2" cy="11.2" r="2.2" fill="rgba(255,255,255,0.55)"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2.5" fill="${it.color}"/>
      <rect x="10.2" y="5" width="3.6" height="16" fill="#d63638"/>
      <rect x="3" y="11.2" width="18" height="3.6" fill="#d63638"/>
    </svg>`;
  }

  function heartSvg(active) {
    return `<svg class="heart ${active ? '' : 'lost'}" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 20.6l-1.3-1.2C5.2 14.5 2 11.6 2 7.9 2 5 4.3 2.8 7.2 2.8c1.7 0 3.4.8 4.8 2.2 1.4-1.4 3.1-2.2 4.8-2.2C19.7 2.8 22 5 22 7.9c0 3.7-3.2 6.6-8.7 11.5L12 20.6z" fill="#e84855"/>
    </svg>`;
  }

  function updateHUD() {
    levelBadgeEl.textContent = `Level ${level.id} / ${LEVELS.length}`;
    const c = getCounts();
    itemSlotsEl.innerHTML = level.items.map(it => {
      const cls = it.status === 'carried' ? 'carried' : (it.status === 'delivered' ? 'delivered' : '');
      return `<div class="slot ${cls}">${itemIconSvg(it)}</div>`;
    }).join('');
    itemsSummaryEl.textContent = c.carried > 0
      ? `${c.carried} im Sack · ${c.delivered}/${level.items.length}`
      : `${c.delivered} / ${level.items.length} am Baum`;

    let heartsHtml = '';
    for (let i = 0; i < MAX_LIVES; i++) {
      heartsHtml += heartSvg(i < lives);
    }
    livesRowEl.innerHTML = heartsHtml;
    if (scoreHudEl) scoreHudEl.textContent = `⭐ ${score} Pkt`;
  }

  function updatePowerupHUD() {
    const defs = [
      { key: 'shield', icon: '⭐', label: 'Schutz', color: '#f4c95d' },
      { key: 'jump', icon: '🍪', label: 'Sprung+', color: '#6fe39c' },
      { key: 'magnet', icon: '🧲', label: 'Magnet', color: '#56c2ff' },
      { key: 'candy', icon: '🍬', label: 'Zucker-Boost', color: '#ff5d8f' }
    ];
    const parts = [];
    for (const d of defs) {
      if (activePowerups[d.key] > 0) {
        const pct = Math.max(0, Math.min(100, (activePowerups[d.key] / POWERUP_DUR[d.key]) * 100));
        parts.push(`<div class="pu-pill"><span>${d.icon} ${d.label}</span><div class="pu-bar"><div class="pu-fill" style="width:${pct.toFixed(0)}%;background:${d.color}"></div></div></div>`);
      }
    }
    powerupHudEl.innerHTML = parts.join('');
  }

  function applyPlayerPhysics(dt, allowInput = true) {
    const moveSpeed = activePowerups.candy > 0 ? 345 : 250;
    const gravity = 1350;
    const jumpForce = activePowerups.jump > 0 ? -615 : -525;

    if (allowInput) {
      const dir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      if (dir !== 0) {
        player.vx = dir * moveSpeed;
        player.facing = dir;
        if (player.onGround) player.runTime += dt * 12;
      } else {
        player.vx *= Math.pow(0.001, dt);
        if (Math.abs(player.vx) < 4) player.vx = 0;
      }

      if (player.onGround) player.coyote = 0.1;
      else player.coyote = Math.max(0, player.coyote - dt);

      if (jumpPressedEdge) {
        player.jumpBuffer = 0.12;
        jumpPressedEdge = false;
      } else {
        player.jumpBuffer = Math.max(0, player.jumpBuffer - dt);
      }

      if (player.jumpBuffer > 0 && player.coyote > 0) {
        player.vy = jumpForce;
        player.onGround = false;
        player.coyote = 0;
        player.jumpBuffer = 0;
        player.scaleX = 0.84;
        player.scaleY = 1.2;
        player.sackSwing = 0.35;
        SFX.jump();
        spawnParticles(player.x + player.w / 2, player.y + player.h - 2, 6, {
          color: 'rgba(245,239,230,0.75)',
          speedMin: 20, speedMax: 65,
          sizeMin: 2, sizeMax: 4,
          gravity: -20,
          angleMin: Math.PI, angleMax: Math.PI * 2
        });
      }
    } else {
      player.vx *= Math.pow(0.01, dt);
      if (Math.abs(player.vx) < 4) player.vx = 0;
    }

    if (allowInput && level.windZones) {
      for (const wz of level.windZones) {
        if (hit(player, wz)) {
          if (wz.fx) player.x += wz.fx * dt;
          if (wz.fy) player.vy += wz.fy * dt;
        }
      }
    }

    player.vy = Math.min(player.vy + gravity * dt, 780);
    player.x += player.vx * dt;
    player.x = Math.max(0, Math.min(level.worldW - player.w, player.x));

    const wasOnGround = player.onGround;
    player.onGround = false;
    const prevBottom = player.y + player.h;
    player.y += player.vy * dt;

    let standingMoving = null;
    for (const p of level.platforms) {
      if (p.type === 'crumbly' && p.state === 'gone') continue;
      if (p.bridgeId && !p.active) continue;
      if (hit(player, p)) {
        const allowLand = player.vy >= 0 && prevBottom <= p.y + (p.oneWay ? 18 : 16);
        if (allowLand) {
          player.y = p.y - player.h;
          if (p.type === 'moving') standingMoving = p;
          if (p.type === 'spring' && allowInput) {
            player.vy = level.vertical ? -735 : -660;
            p.bounce = 1;
            player.scaleX = 0.78;
            player.scaleY = 1.28;
            player.sackSwing = -0.45;
            SFX.spring();
            triggerShake(2.5, 0.08);
            spawnParticles(p.x + p.w / 2, p.y, 10, {
              color: '#f4c95d',
              speedMin: 40, speedMax: 120,
              gravity: 160,
              angleMin: Math.PI * 1.1, angleMax: Math.PI * 1.9
            });
          } else {
            if (!wasOnGround && player.vy > 180) {
              player.scaleX = 1.2;
              player.scaleY = 0.8;
              player.sackSwing = -0.22;
              spawnParticles(player.x + player.w / 2, player.y + player.h, 7, {
                color: 'rgba(245,239,230,0.7)',
                speedMin: 18, speedMax: 60,
                sizeMin: 2, sizeMax: 4,
                gravity: 40,
                angleMin: Math.PI * 1.05, angleMax: Math.PI * 1.95
              });
            }
            player.vy = 0;
            player.onGround = true;
            if (standingMoving) {
              player.x += (standingMoving.dx || 0);
              player.y += (standingMoving.dy || 0);
            }
            if (allowInput && p.type === 'crumbly' && !DIFFICULTIES[currentDiff].disableCrumbly && p.state === 'idle') {
              p.state = 'shaking';
              p.timer = DIFFICULTIES[currentDiff].crumblyHold;
            }
          }
        }
      }
    }

    player.scaleX += (1 - player.scaleX) * Math.min(1, dt * 14);
    player.scaleY += (1 - player.scaleY) * Math.min(1, dt * 14);
    player.hatAngle += ((-player.vx * 0.0012) - player.hatAngle) * Math.min(1, dt * 10);

    const targetSwing = (-player.vx * 0.0011) + (player.onGround && Math.abs(player.vx) > 20 ? Math.sin(player.runTime) * 0.14 : 0);
    player.sackSwing += (targetSwing - player.sackSwing) * Math.min(1, dt * 11);
    player.sackPop = Math.max(0, player.sackPop - dt * 3.2);
  }

  function startTeaHitSequence(kind = 'tea') {
    if (teaHitState || lost || transitionState || respawnGraceTimer > 0) return;
    if (kind !== 'gap' && activePowerups.shield > 0) {
      spawnParticles(player.x + player.w / 2, player.y + player.h / 2, 10, {
        color: '#f4c95d',
        speedMin: 35, speedMax: 110,
        gravity: 60
      });
      return;
    }
    deaths++;
    lives = Math.max(0, lives - 1);
    SFX.teaHit();
    triggerShake(4.5, 0.18);
    flashAlpha = 0.42;

    const dropped = [];
    let droppedCount = 0;
    const dropCap = DIFFICULTIES[currentDiff].dropCap;
    const keepCarried = !!DIFFICULTIES[currentDiff].keepCarriedOnRespawn;
    level.items.forEach((it, idx) => {
      if (it.status === 'carried' && !keepCarried && droppedCount < dropCap) {
        const snap = checkpoint && checkpoint.lit && checkpoint.itemStatuses && checkpoint.itemStatuses[idx];
        if (snap === 'delivered' || snap === 'carried') return;
        droppedCount++;
        it.status = 'respawning';
        it.respawnTimer = 2.2 + idx * 0.2;
        const angle = -Math.PI * 0.8 + idx * 0.45;
        dropped.push({
          kind: it.kind,
          color: it.color,
          x: player.x + player.w / 2,
          y: player.y + 8,
          vx: Math.cos(angle) * (110 + idx * 25),
          vy: -240 - idx * 35
        });
      }
    });

    spawnParticles(player.x + player.w / 2, player.y + player.h, 16, {
      color: '#ff9b6a',
      speedMin: 40,
      speedMax: 135,
      gravity: 240,
      angleMin: Math.PI * 1.1,
      angleMax: Math.PI * 1.9
    });

    if (lives <= 0) {
      showToast('Oh nein – das letzte Herz ist weg!');
    } else {
      const hitLabel = kind === 'drone' ? 'Erwischt von der Brief-Drohne!' : (kind === 'bat' ? 'Erwischt von der Fledermaus!' : (kind === 'bird' ? 'Erwischt von der Eule!' : (kind === 'mouse' ? 'Über die Maus gestolpert!' : (kind === 'gap' ? 'In die Lücke gefallen!' : (kind === 'ember' ? 'Heiße Glut!' : (kind === 'candle' ? 'Heiße Kerze!' : (kind === 'ice' ? 'Eisige Pfütze!' : 'Nasser Tee!')))))));
      showToast(
        dropped.length > 0
          ? `${hitLabel} −1 Herz · ${dropped.length} Sache${dropped.length === 1 ? '' : 'n'} rausgepurzelt.`
          : `${hitLabel} −1 Herz · noch ${lives} übrig.`
      );
    }

    teaHitState = { timer: 0, duration: 1.05, dropped };
    updateHUD();
  }

  function startTreeDeliveryAnimation(itemsToAnimate, levelComplete, isFinalLevel) {
    if (treeAnimState) return;
    const already = level.items.filter(it => it.status === 'delivered');
    const combined = [...already, ...itemsToAnimate];

    const animItems = itemsToAnimate.map((it, i) => {
      const sp = getTargetSpotForItem(it, combined);
      return {
        item: it,
        startX: player.x + player.w / 2,
        startY: player.y + 6,
        targetX: level.tree.x + sp.dx,
        targetY: level.tree.y + sp.dy,
        delay: i * 0.14,
        done: false
      };
    });
    treeAnimState = {
      timer: 0,
      duration: 0.95 + animItems.length * 0.16,
      animItems,
      levelComplete,
      isFinalLevel,
      completed: false
    };
  }

  function loadLevel(idx) {
    currentLevelIdx = idx;
    level = LEVELS[idx];
    const wh = getWorldH();

    level.items.forEach(it => {
      it.status = 'world';
      it.respawnTimer = 0;
    });
    level.platforms.forEach(p => {
      if (p.type === 'crumbly') { p.state = 'idle'; p.timer = 0; }
      if (p.type === 'spring') { p.bounce = 0; }
      if (p.type === 'moving') {
        if (p.homeX === undefined) p.homeX = p.x;
        if (p.homeY === undefined) p.homeY = p.y;
        p.x = p.homeX; p.y = p.homeY; p.dx = 0; p.dy = 0;
      }
      if (p.bridgeId) { p.active = false; }
    });
    (level.switches || []).forEach(sw => { sw.active = false; });
    (level.heartBoxes || []).forEach(hb => {
      hb.opened = false;
      hb.bump = 0;
    });
    level.extraHeartBoxes = [];
    if (DIFFICULTIES[currentDiff].extraHeartBoxes > 0 && !level.vertical) {
      level.extraHeartBoxes.push(
        { id: 'xhb1', x: Math.round(level.worldW * 0.32), y: 6.2 * TILE, w: 30, h: 30, opened: false, bump: 0 },
        { id: 'xhb2', x: Math.round(level.worldW * 0.68), y: 6.0 * TILE, w: 30, h: 30, opened: false, bump: 0 }
      );
    }

    const puKinds = ['shield', 'jump', 'magnet'];
    for (let i = puKinds.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [puKinds[i], puKinds[j]] = [puKinds[j], puKinds[i]];
    }
    const candidateSpots = [];
    for (const p of (level.platforms || [])) {
      if (p.type === 'spring' || p.bridgeId) continue;
      if (level.vertical) {
        if (p.y < wh - 2 * TILE && p.y > 4.5 * TILE && p.w >= 3 * TILE) {
          candidateSpots.push({ x: p.x + p.w * 0.5, y: p.y - 1.1 * TILE });
        }
        continue;
      }
      const isFloor = p.y >= 7.9 * TILE;
      const startX = p.x + (isFloor ? 3.2 * TILE : p.w * 0.5);
      const endX = p.x + p.w - (isFloor ? 4.5 * TILE : p.w * 0.5);
      if (isFloor && endX > startX) {
        const count = Math.max(1, Math.floor((endX - startX) / (4.5 * TILE)));
        for (let k = 0; k < count; k++) {
          const sx = startX + ((k + 0.5) / count) * (endX - startX);
          candidateSpots.push({ x: sx, y: p.y - 1.15 * TILE });
        }
      } else if (!isFloor && p.w >= 1.7 * TILE) {
        candidateSpots.push({ x: p.x + p.w * 0.5, y: p.y - 1.05 * TILE });
      }
    }
    const safeSpots = candidateSpots.filter(sp => {
      if (Math.abs(sp.x - level.spawn.x) < 2.2 * TILE && Math.abs(sp.y - level.spawn.y) < 2.5 * TILE) return false;
      if (Math.abs(sp.x - level.tree.x) < 2.5 * TILE && Math.abs(sp.y - level.tree.y) < 2.5 * TILE) return false;
      const hitsHazard = (level.hazards || []).some(h =>
        sp.x >= h.x - 0.9 * TILE && sp.x <= h.x + h.w + 0.9 * TILE
      );
      if (hitsHazard) return false;
      if (!level.vertical) {
        const nearGap = (level.platforms || []).some(p =>
          p.y >= 7.9 * TILE && (Math.abs(sp.x - p.x) < 1.1 * TILE || Math.abs(sp.x - (p.x + p.w)) < 1.1 * TILE)
        );
        return !nearGap;
      }
      return true;
    });

    for (let i = safeSpots.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [safeSpots[i], safeSpots[j]] = [safeSpots[j], safeSpots[i]];
    }

    const pickedSpots = [];
    const minSpacing = level.vertical ? 3.5 * TILE : 6.2 * TILE;
    for (const sp of safeSpots) {
      if (pickedSpots.length >= puKinds.length) break;
      const tooClose = pickedSpots.some(prev => Math.hypot(prev.x - sp.x, prev.y - sp.y) < minSpacing);
      if (!tooClose) pickedSpots.push(sp);
    }
    for (const sp of safeSpots) {
      if (pickedSpots.length >= puKinds.length) break;
      if (!pickedSpots.includes(sp)) pickedSpots.push(sp);
    }

    levelPowerups = puKinds.map((kind, idx) => {
      const fallbackX = Math.round(level.worldW * (0.24 + idx * 0.24));
      const spot = pickedSpots[idx] || { x: fallbackX, y: Math.min(6.4 * TILE, wh - 3 * TILE) };
      return { kind, x: Math.round(spot.x), y: Math.round(spot.y), taken: false };
    });

    if (level.vertical) {
      const cpPlat = (level.platforms || []).find(p => p.type === 'solid' && !p.bridgeId && p.w >= 5 * TILE) || level.platforms[0];
      const cpX = Math.round(cpPlat.x + cpPlat.w * 0.35);
      const cpY = Math.round(cpPlat.y - 47);
      levelCheckpoints = [{ x: cpX, y: cpY, lit: false }];
    } else {
      const hasFloor = (level.platforms || []).some(p => p.y >= 7.9 * TILE);
      if (hasFloor) {
        const cpRatio = level.id === 1 ? 0.44 : (level.id === 2 ? 0.41 : 0.39);
        let cpX = Math.round(level.worldW * cpRatio);
        const minGapFromHazard = 1.45 * TILE;
        const minGapFromGap = 1.5 * TILE;
        for (let attempt = 0; attempt < 18; attempt++) {
          const hitsHazard = (level.hazards || []).some(h => Math.abs((h.x + h.w / 2) - cpX) < minGapFromHazard);
          const onFloor = (level.platforms || []).some(p => p.y >= 7.9 * TILE && cpX >= p.x + 28 && cpX <= p.x + p.w - 28);
          const nearEdge = (level.platforms || []).some(p => p.y >= 7.9 * TILE && (Math.abs(cpX - p.x) < minGapFromGap || Math.abs(cpX - (p.x + p.w)) < minGapFromGap));
          if (onFloor && !hitsHazard && !nearEdge) break;
          cpX -= 0.7 * TILE;
        }
        levelCheckpoints = [{ x: cpX, y: 7.05 * TILE, lit: false }];
      } else {
        const solidPlats = (level.platforms || []).filter(p =>
          p.type === 'solid' && !p.bridgeId && p.w >= 2.6 * TILE && p.x > 6 * TILE && p.x < level.worldW - 10 * TILE
        );
        const midX = level.worldW * 0.47;
        let cpPlat = solidPlats.sort((a, b) => Math.abs((a.x + a.w / 2) - midX) - Math.abs((b.x + b.w / 2) - midX))[0];
        if (!cpPlat) {
          cpPlat = (level.platforms || []).find(p => p.type === 'solid' && !p.bridgeId) || { x: level.spawn.x, y: level.spawn.y + TILE, w: 2 * TILE };
        }
        const cpX = Math.round(cpPlat.x + cpPlat.w * 0.5);
        const cpY = Math.round(cpPlat.y - 47);
        levelCheckpoints = [{ x: cpX, y: cpY, lit: false }];
      }
    }

    checkpoint = {
      x: level.spawn.x,
      y: level.spawn.y,
      itemStatuses: level.items.map(it => it.status)
    };
    activePowerups.shield = 0;
    activePowerups.jump = 0;
    activePowerups.magnet = 0;
    activePowerups.candy = 0;
    if (level.candyBoost) level.candyBoost.taken = false;

    levelStars = [];
    for (const p of (level.platforms || [])) {
      if (p.type === 'spring' || p.bridgeId) continue;
      if (!level.vertical && p.y >= 7.9 * TILE) continue;
      if (p.w < 1.8 * TILE) continue;
      const count = p.w >= 4.2 * TILE ? 3 : 2;
      for (let s = 0; s < count; s++) {
        const sx = p.x + p.w * ((s + 0.5) / count);
        const sy = p.y - 26 - (s % 2) * 8;
        const nearItem = (level.items || []).some(it => Math.hypot(it.x - sx, it.y - sy) < 34);
        if (!nearItem) levelStars.push({ x: sx, y: sy, taken: false, phase: s * 1.1 + p.x * 0.02 });
      }
    }
    updatePowerupHUD();

    player.x = level.spawn.x;
    player.y = level.spawn.y;
    player.vx = 0;
    player.vy = 0;
    player.scaleX = 1;
    player.scaleY = 1;
    player.sackSwing = 0;
    player.sackPop = 0;
    cameraX = 0;
    cameraY = Math.max(0, wh - WORLD_H);
    teaHitState = null;
    treeAnimState = null;
    respawnGraceTimer = 0;
    particles.length = 0;
    updateHUD();
    showLevelBanner();
  }

  function startLevelTransition(nextIdx) {
    const nextLvl = LEVELS[nextIdx];
    const lvlHeartBonus = lives * 5;
    score += lvlHeartBonus;
    if (lives < MAX_LIVES) {
      lives++;
      SFX.heartUp();
    }
    updateHUD();
    if (levelClearTitle) levelClearTitle.textContent = `${level.name} geschafft!`;
    if (levelClearDetails) {
      levelClearDetails.textContent = `Herz-Bonus: +${lvlHeartBonus} Pkt · +1 Herz regeneriert · Gesamt: ${score} Pkt · Als Nächstes: ${nextLvl.name}`;
    }
    transitionState = {
      nextIdx,
      waiting: true
    };
    showOverlayWithGuard(levelClearOverlay);
  }

  function resetRun(fullReset = false) {
    if (fullReset) {
      won = false;
      lost = false;
      lives = MAX_LIVES;
      deaths = 0;
      score = 0;
      starsCollected = 0;
      transitionState = null;
      stageTransition.classList.remove('show');
      if (levelClearOverlay) levelClearOverlay.classList.remove('show');
      winOverlay.classList.remove('show');
      finaleCelebration = null;
      loseOverlay.classList.remove('show');
      loadLevel(0);
    } else {
      loadLevel(currentLevelIdx);
    }
  }

  document.querySelectorAll('#startOverlay .diff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (gameStarted && !won && !lost) {
        showToast('Schwierigkeit nur vor dem Start änderbar.');
        return;
      }
      document.querySelectorAll('#startOverlay .diff-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      currentDiff = btn.dataset.diff;
      MAX_LIVES = DIFFICULTIES[currentDiff].maxLives;
      lives = MAX_LIVES;
      updateHUD();
    });
  });

  document.querySelectorAll('.char-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.char-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedVariant = card.dataset.variant;
    });
  });

  document.getElementById('startGameBtn').addEventListener('click', () => {
    gameStarted = true;
    syncRunLockUI();
    startOverlay.classList.remove('show');
    showLevelBanner();
  });

  const charBtn = document.getElementById('charBtn');
  function syncRunLockUI() {
    const locked = gameStarted && !won && !lost;
    charBtn.disabled = locked;
    charBtn.style.opacity = locked ? '0.45' : '1';
    charBtn.style.pointerEvents = locked ? 'none' : 'auto';
    document.querySelectorAll('#startOverlay .diff-btn').forEach(btn => {
      btn.disabled = locked;
      btn.style.opacity = locked ? '0.55' : '1';
      btn.style.cursor = locked ? 'not-allowed' : 'pointer';
    });
  }
  charBtn.addEventListener('click', () => {
    if (gameStarted && !won && !lost) {
      showToast('Wichtel-Wechsel nur am Start oder nach dem Lauf.');
      return;
    }
    gameStarted = false;
    syncRunLockUI();
    startOverlay.classList.add('show');
  });

  if (nextLevelBtn) {
    nextLevelBtn.addEventListener('click', () => {
      if (isOverlayGuarded() || !transitionState) return;
      const nextIdx = transitionState.nextIdx;
      transitionState = null;
      if (levelClearOverlay) levelClearOverlay.classList.remove('show');
      loadLevel(nextIdx);
    });
  }
  if (levelClearScoresBtn) {
    levelClearScoresBtn.addEventListener('click', () => {
      if (isOverlayGuarded()) return;
      renderHighScores(loadHighScores());
      showOverlayWithGuard(scoreOverlay, 150);
    });
  }
  if (scoreMenuBtn && scoreOverlay) {
    scoreMenuBtn.addEventListener('click', () => {
      renderHighScores(loadHighScores());
      showOverlayWithGuard(scoreOverlay, 150);
    });
  }
  if (closeScoreBtn && scoreOverlay) {
    closeScoreBtn.addEventListener('click', () => scoreOverlay.classList.remove('show'));
  }

  document.getElementById('restartBtn').addEventListener('click', () => {
    resetRun(true);
    gameStarted = false;
    syncRunLockUI();
    startOverlay.classList.add('show');
  });
  document.getElementById('playAgainBtn').addEventListener('click', () => {
    if (isOverlayGuarded()) return;
    resetRun(true);
  });
  document.getElementById('retryBtn').addEventListener('click', () => {
    if (isOverlayGuarded()) return;
    resetRun(true);
  });

  function updateCamera(dt, viewW) {
    const wh = getWorldH();
    const maxCamX = Math.max(0, level.worldW - viewW);
    const targetCamX = Math.max(0, Math.min(maxCamX, player.x + player.w / 2 - viewW * 0.5));
    cameraX += (targetCamX - cameraX) * Math.min(1, dt * 7.5);

    const maxCamY = Math.max(0, wh - WORLD_H);
    const targetCamY = Math.max(0, Math.min(maxCamY, player.y + player.h / 2 - WORLD_H * 0.56));
    cameraY += (targetCamY - cameraY) * Math.min(1, dt * 7.0);
  }

  function update(dt) {
    const viewW = getLogicViewW();
    const wh = getWorldH();

    for (const s of snowflakes) {
      s.y += s.speed * dt;
      s.x += Math.sin(s.drift + performance.now() * 0.001) * 8 * dt;
      if (s.y > 190) { s.y = -4; s.x = Math.random() * 2500; }
      if (s.x < 0) s.x = 2500;
      if (s.x > 2500) s.x = 0;
    }

    for (const it of level.items) {
      if (it.status === 'respawning') {
        it.respawnTimer -= dt;
        if (it.respawnTimer <= 0) {
          it.status = 'world';
          it.respawnTimer = 0;
          spawnParticles(it.x, it.y, 10, { color: '#f4c95d', speedMin: 20, speedMax: 70, gravity: 40 });
          updateHUD();
        }
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      pt.vy += pt.gravity * dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
    }

    if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);
    if (flashAlpha > 0) flashAlpha = Math.max(0, flashAlpha - dt * 2.2);
    if (treePulse > 0) treePulse = Math.max(0, treePulse - dt * 1.65);

    if (respawnGraceTimer > 0) respawnGraceTimer = Math.max(0, respawnGraceTimer - dt);
    if (!gameStarted || lost) return;

    if (transitionState && transitionState.waiting) {
      return;
    }

    updateFinaleCelebration(dt);
    if (treeAnimState) {
      applyPlayerPhysics(dt, false);
      treeAnimState.timer += dt;
      for (const entry of treeAnimState.animItems) {
        const t = Math.max(0, Math.min(1, (treeAnimState.timer - entry.delay) / 0.5));
        if (t >= 1 && !entry.done) {
          entry.done = true;
          entry.item.status = 'delivered';
          score += 20;
          treePulse = Math.min(1.35, treePulse + 0.78);
          SFX.deliverSnap(treeAnimState.animItems.indexOf(entry));
          spawnParticles(entry.targetX, entry.targetY, 14, { color: '#fff3b0', speedMin: 35, speedMax: 115, gravity: 50 });
          updateHUD();
        }
      }
      if (treeAnimState.timer >= treeAnimState.duration && !treeAnimState.completed) {
        treeAnimState.completed = true;
        const doneLevel = treeAnimState.levelComplete;
        const isFinal = treeAnimState.isFinalLevel;
        treeAnimState = null;
        if (!doneLevel) {
          const left = level.items.length - getCounts().delivered;
          showToast(`Am Baum gesichert! Noch ${left} ${left === 1 ? 'Sache fehlt' : 'Sachen fehlen'}.`);
        } else {
          SFX.levelClear();
          if (isFinal) {
            won = true;
            startFinaleCelebration();
            syncRunLockUI();
          } else if (currentLevelIdx + 1 < LEVELS.length) {
            startLevelTransition(currentLevelIdx + 1);
          }
        }
      }
      return;
    }

    if (teaHitState) {
      teaHitState.timer += dt;
      for (const d of teaHitState.dropped) {
        d.vy += 680 * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
      }
      if (teaHitState.timer >= teaHitState.duration) {
        teaHitState = null;
        if (lives <= 0) {
          lost = true;
          const loseDetails = document.getElementById('loseDetails');
          if (loseDetails) loseDetails.textContent = `Alle ${MAX_LIVES} Herzen sind verbraucht. Versuch es gleich noch einmal!`;
          syncRunLockUI();
          showOverlayWithGuard(loseOverlay);
          return;
        }
        if (DIFFICULTIES[currentDiff].keepCarriedOnRespawn) {
          level.items.forEach(it => {
            if (it.status === 'respawning') {
              it.status = 'carried';
              it.respawnTimer = 0;
            }
          });
          updateHUD();
        } else if (checkpoint && checkpoint.lit && Array.isArray(checkpoint.itemStatuses)) {
          level.items.forEach((it, idx) => {
            const snap = checkpoint.itemStatuses[idx];
            if (snap === 'delivered') {
              it.status = 'delivered';
            } else if (snap === 'carried' && it.status === 'respawning') {
              it.status = 'carried';
              it.respawnTimer = 0;
            }
          });
          updateHUD();
        }
        player.x = checkpoint ? checkpoint.x : level.spawn.x;
        player.y = checkpoint ? checkpoint.y : level.spawn.y;
        player.vx = 0;
        player.vy = 0;
        respawnGraceTimer = 1.6;
        player.scaleX = 1.15;
        player.scaleY = 0.85;
        const respawnX = checkpoint ? checkpoint.x : level.spawn.x;
        const respawnY = checkpoint ? checkpoint.y : level.spawn.y;
        level.platforms.forEach(p => {
          if (p.type === 'crumbly') { p.state = 'idle'; p.timer = 0; }
          if (p.bridgeId) {
            const behindBridge = level.vertical ? (respawnY > p.y) : (respawnX < p.x + p.w * 0.5);
            if (behindBridge) {
              p.active = false;
              (level.switches || []).forEach(sw => {
                if (sw.bridgeId === p.bridgeId) sw.active = false;
              });
            }
          }
        });
      }
      updateCamera(dt, viewW);
      return;
    }

    if (won) return;

    for (const p of level.platforms) {
      if (p.type === 'crumbly') {
        if (p.state === 'shaking') {
          p.timer -= dt;
          if (Math.random() < 0.35) {
            spawnParticles(p.x + Math.random() * p.w, p.y + p.h, 1, {
              color: '#d9a466', speedMin: 5, speedMax: 25, sizeMin: 1.5, sizeMax: 3, lifeMin: 0.25, lifeMax: 0.45, gravity: 260, angleMin: Math.PI * 0.2, angleMax: Math.PI * 0.8
            });
          }
          if (p.timer <= 0) {
            p.state = 'gone';
            p.timer = DIFFICULTIES[currentDiff].crumblyRespawn;
            spawnParticles(p.x + p.w / 2, p.y + p.h / 2, 10, { color: '#c99355', speedMin: 25, speedMax: 85, gravity: 300 });
          }
        } else if (p.state === 'gone') {
          p.timer -= dt;
          if (p.timer <= 0) p.state = 'idle';
        }
      }
      if (p.type === 'spring' && p.bounce > 0) {
        p.bounce = Math.max(0, p.bounce - dt * 5);
      }
      if (p.type === 'moving') {
        const oldX = p.x, oldY = p.y;
        const speedMult = DIFFICULTIES[currentDiff].disableMovers ? 0.45 : (DIFFICULTIES[currentDiff].moverSpeedMult || 1.0);
        const step = (p.speed || 70) * speedMult * dt;
        if (p.axis === 'x') {
          p.x += p.dir * step;
          if (p.x <= p.minX) { p.x = p.minX; p.dir = 1; }
          if (p.x + p.w >= p.maxX) { p.x = p.maxX - p.w; p.dir = -1; }
        } else if (p.axis === 'y') {
          p.y += p.dir * step;
          if (p.y <= p.minY) { p.y = p.minY; p.dir = 1; }
          if (p.y >= p.maxY) { p.y = p.maxY; p.dir = -1; }
        }
        p.dx = p.x - oldX;
        p.dy = p.y - oldY;
      }
    }

    if (!DIFFICULTIES[currentDiff].disableMovers) {
      for (const m of (level.movers || [])) {
        m.x += m.dir * (m.speed * DIFFICULTIES[currentDiff].moverSpeedMult) * dt;
        if (m.x <= m.minX) { m.x = m.minX; m.dir = 1; }
        if (m.x + m.w >= m.maxX) { m.x = m.maxX - m.w; m.dir = -1; }
      }
    }

    applyPlayerPhysics(dt, true);

    for (const sw of (level.switches || [])) {
      if (sw.active) continue;
      const sbox = { x: sw.x - 16, y: sw.y - 16, w: 32, h: 32 };
      if (hit(player, sbox)) {
        sw.active = true;
        level.platforms.forEach(p => {
          if (p.bridgeId === sw.bridgeId) p.active = true;
        });
        SFX.bell();
        showToast(level.vertical ? '🔔 Glocke geläutet! Licht-Ranke gewachsen.' : '🔔 Glocke geläutet! Brücke aktiviert.');
        spawnParticles(sw.x, sw.y, 16, { color: '#ffd166', speedMin: 35, speedMax: 120, gravity: 45 });
      }
    }

    const allHBs = [...(level.heartBoxes || []), ...(level.extraHeartBoxes || [])];
    for (const hb of allHBs) {
      if (hb.bump > 0) hb.bump = Math.max(0, hb.bump - dt * 5);
      if (hb.opened) continue;
      if (hit(player, hb) && lives < MAX_LIVES) {
        hb.opened = true;
        hb.bump = 1;
        lives++;
        SFX.heartUp();
        showToast('Herz-Kiste! +1 Herz zurückgewonnen.');
        spawnParticles(hb.x + hb.w / 2, hb.y + hb.h / 2, 16, { color: '#ff6b81', speedMin: 35, speedMax: 120, gravity: 50 });
        updateHUD();
      }
    }

    updateCamera(dt, viewW);

    if (player.y > wh + 24) {
      startTeaHitSequence('gap');
      return;
    }

    for (const h of level.hazards) {
      const shrinkX = h.kind === 'candle' ? h.w * 0.34 : (h.kind === 'ember' ? h.w * 0.24 : h.w * 0.26);
      const shrinkTop = h.kind === 'candle' ? 6 : (h.kind === 'ember' ? 4 : 3);
      const hbox = {
        x: h.x + shrinkX,
        y: h.y + shrinkTop,
        w: Math.max(8, h.w - shrinkX * 2),
        h: Math.max(6, h.h - shrinkTop)
      };
      if (hit(player, hbox)) {
        if (h.kind === 'jam') {
          player.vx *= 0.45;
          if (!player._jamToastCd || player._jamToastCd <= 0) {
            player._jamToastCd = 1.4;
            showToast('🍓 Marmeladen-Klecks! Kurz abgebremst …');
          }
        } else {
          startTeaHitSequence(h.kind);
          return;
        }
      }
    }
    if (player._jamToastCd > 0) player._jamToastCd = Math.max(0, player._jamToastCd - dt);

    if (!DIFFICULTIES[currentDiff].disableMovers) {
      for (let i = (level.movers || []).length - 1; i >= 0; i--) {
        const m = level.movers[i];
        if (m.stomped) {
          m.stompTimer = (m.stompTimer || 0) + dt;
          m.y += 140 * dt;
          if (m.stompTimer > 0.35) level.movers.splice(i, 1);
          continue;
        }
        const bobY = (m.kind === 'bird' || m.kind === 'bat' || m.kind === 'drone') ? Math.sin(performance.now() * 0.007 + m.phase) * 8 : 0;
        const box = { x: m.x + 6, y: m.y + bobY + 4, w: m.w - 12, h: m.h - 6 };
        if (hit(player, box)) {
          const playerBottom = player.y + player.h;
          const stompLine = m.y + bobY + m.h * 0.52;
          const isStomp = player.vy > 0 && playerBottom <= stompLine && (player.x + player.w - 4) > m.x && (player.x + 4) < (m.x + m.w);
          if (isStomp) {
            m.stomped = true;
            m.stompTimer = 0;
            player.vy = -450;
            player.onGround = false;
            player.scaleX = 1.24;
            player.scaleY = 0.78;
            if (SFX.stomp) SFX.stomp();
            triggerShake(2.2, 0.09);
            spawnParticles(m.x + m.w / 2, m.y + bobY + m.h / 2, 14, {
              color: '#ffd166',
              speedMin: 35,
              speedMax: 125,
              gravity: 160
            });
            const label = m.kind === 'drone' ? 'Drohne' : (m.kind === 'bat' ? 'Fledermaus' : (m.kind === 'bird' ? 'Eule' : 'Maus'));
            score += 15; updateHUD(); showToast(`✨ ${label} erwischt! +15`);
            continue;
          }
          startTeaHitSequence(m.kind);
          return;
        }
      }
    }

    let puChanged = false;
    for (const k of ['shield', 'jump', 'magnet', 'candy']) {
      if (activePowerups[k] > 0) {
        activePowerups[k] = Math.max(0, activePowerups[k] - dt);
        puChanged = true;
      }
    }
    if (puChanged) updatePowerupHUD();

    if (level.candyBoost && !level.candyBoost.taken) {
      const cb = level.candyBoost;
      const cbox = { x: cb.x - 18, y: cb.y - 18, w: 36, h: 36 };
      if (hit(player, cbox)) {
        cb.taken = true;
        activePowerups.candy = POWERUP_DUR.candy;
        SFX.heartUp();
        showToast('🍬 Zuckerstangen-Boost! Tempo & Sprung-Schwung!');
        spawnParticles(cb.x, cb.y, 16, { color: '#ff5d8f', speedMin: 40, speedMax: 130, gravity: 40 });
        updatePowerupHUD();
      }
    }

    for (const pu of levelPowerups) {
      if (pu.taken) continue;
      const pbox = { x: pu.x - 16, y: pu.y - 16, w: 32, h: 32 };
      if (hit(player, pbox)) {
        pu.taken = true;
        activePowerups[pu.kind] = POWERUP_DUR[pu.kind];
        SFX.heartUp();
        const msg = pu.kind === 'shield' ? '⭐ Zimtstern-Schutz aktiv!'
          : (pu.kind === 'jump' ? '🍪 Spritzgebäck: Sprung+ aktiv!' : '🧲 Magnet-Stern aktiv!');
        showToast(msg);
        spawnParticles(pu.x, pu.y, 14, { color: '#f4c95d', speedMin: 35, speedMax: 120, gravity: 50 });
        updatePowerupHUD();
      }
    }

    for (const cp of levelCheckpoints) {
      if (cp.lit) continue;
      const cbox = { x: cp.x - 18, y: cp.y - 24, w: 36, h: 52 };
      if (hit(player, cbox)) {
        cp.lit = true;
        level.items.forEach(it => {
          if (level.vertical) {
            if (it.status === 'world' && it.y > cp.y + 10) it.status = 'carried';
          } else {
            if (it.status === 'world' && it.x < cp.x - 24) it.status = 'carried';
          }
        });
        checkpoint = {
          lit: true,
          x: cp.x - player.w / 2,
          y: cp.y - 10,
          itemStatuses: level.items.map(it => it.status)
        };
        updateHUD();
        SFX.pickup();
        showToast('🏮 Checkpoint! Items davor gesichert.');
        spawnParticles(cp.x, cp.y, 16, { color: '#ffcf6e', speedMin: 25, speedMax: 95, gravity: 20 });
      }
    }

    for (const st of levelStars) {
      if (st.taken) continue;
      const sbox = { x: st.x - 16, y: st.y - 16, w: 32, h: 32 };
      if (hit(player, sbox)) {
        st.taken = true;
        score += 5;
        starsCollected++;
        if (SFX.star) SFX.star();
        spawnParticles(st.x, st.y, 8, { color: '#ffe066', speedMin: 25, speedMax: 85, gravity: 40 });
        updateHUD();
      }
    }

    for (const it of level.items) {
      if (it.status === 'world') {
        if (activePowerups.magnet > 0) {
          const dx = (player.x + player.w / 2) - it.x;
          const dy = (player.y + player.h / 2) - it.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 170) {
            it.x += (dx / dist) * 280 * dt;
            it.y += (dy / dist) * 280 * dt;
          }
        }
        const box = { x: it.x - 14, y: it.y - 14, w: 28, h: 28 };
        if (hit(player, box)) {
          it.status = 'carried';
          player.sackPop = 1;
          player.sackSwing = 0.42;
          SFX.pickup();
          spawnParticles(it.x, it.y, 12, { color: '#f4c95d', speedMin: 35, speedMax: 110, sizeMin: 2, sizeMax: 4, gravity: 60 });
          updateHUD();
        }
      }
    }

    if (hit(player, level.tree)) {
      const carried = level.items.filter(it => it.status === 'carried');
      if (carried.length > 0) {
        carried.forEach(it => it.status = 'delivering');
        player.sackPop = 0.5;
        updateHUD();
        const allItemsAccountedFor = (getCounts().delivered + carried.length) >= level.items.length;
        const isFinal = allItemsAccountedFor && currentLevelIdx === LEVELS.length - 1;
        startTreeDeliveryAnimation(carried, allItemsAccountedFor, isFinal);
      }
    }
  }

  function drawPlayerShadow(p) {
    const wh = getWorldH();
    let shadowY = wh;
    const cx = p.x + p.w / 2;
    for (const pl of level.platforms) {
      if (pl.type === 'crumbly' && pl.state === 'gone') continue;
      if (pl.bridgeId && !pl.active) continue;
      if (cx >= pl.x && cx <= pl.x + pl.w && pl.y >= p.y + p.h - 4) {
        if (pl.y < shadowY) shadowY = pl.y;
      }
    }
    const dist = Math.max(0, shadowY - (p.y + p.h));
    const factor = Math.max(0.25, 1 - dist / 180);
    ctx.save();
    ctx.fillStyle = `rgba(0, 0, 0, ${0.38 * factor})`;
    ctx.beginPath();
    ctx.ellipse(cx, shadowY + 2, 18 * factor, 4.5 * factor, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawSack(carriedItems, bob, pop) {
    const count = carriedItems.length;
    const maxItems = Math.max(1, level.items.length);
    const fill = Math.min(1, count / maxItems);
    const swell = 1 + fill * 0.3 + pop * 0.14;

    ctx.save();
    ctx.translate(-13, -15 - bob);
    ctx.rotate(player.sackSwing);
    ctx.scale(swell, 1 + fill * 0.2 + pop * 0.08);

    carriedItems.slice(0, 4).forEach((it, idx) => {
      const ox = -4 + idx * 4.5;
      const oy = -12 - (idx % 2) * 3;
      drawItemShape(it.kind, it.color, ox, oy, 0.38);
    });

    const sg = ctx.createLinearGradient(-12, -14, 10, 12);
    sg.addColorStop(0, '#c89b63');
    sg.addColorStop(0.6, '#9e703d');
    sg.addColorStop(1, '#6f4b25');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(-6, -10);
    ctx.bezierCurveTo(-17, -4, -17, 13, -3, 14);
    ctx.bezierCurveTo(10, 14, 13, 4, 5, -10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(42, 24, 10, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle = '#d63638';
    ctx.beginPath();
    ctx.roundRect(-7, -12, 13, 4.2, 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCharacterFigure(targetCtx, variant, opts = {}) {
    const {
      facing = 1,
      scaleX = 1,
      scaleY = 1,
      bob = 0,
      step = 0,
      hatAngle = 0,
      carried = [],
      showSack = true,
      wobble = 0
    } = opts;

    const isGirl = variant === 'girl';
    const coatMain = isGirl ? '#c43a56' : '#2f7a5b';
    const coatDark = isGirl ? '#8e243b' : '#1f543e';
    const hatMain = isGirl ? '#c43a56' : '#d63638';
    const hatDark = isGirl ? '#8e243b' : '#9c2224';
    const hairColor = isGirl ? '#6e3b1f' : '#7b4a26';

    targetCtx.save();
    targetCtx.scale(facing * scaleX, scaleY);
    if (wobble) targetCtx.rotate(wobble);

    if (showSack) drawSack(carried, bob, opts.sackPop || 0);

    targetCtx.fillStyle = '#3b2416';
    targetCtx.beginPath();
    targetCtx.roundRect(-10 + step, -7, 9, 7, 3);
    targetCtx.roundRect(1 - step, -7, 9, 7, 3);
    targetCtx.fill();
    targetCtx.fillStyle = '#6c4932';
    targetCtx.fillRect(-9 + step, -2, 7, 2);
    targetCtx.fillRect(2 - step, -2, 7, 2);

    targetCtx.fillStyle = coatDark;
    targetCtx.beginPath();
    targetCtx.ellipse(-10, -17 - bob, 4, 6.5, 0.35, 0, Math.PI * 2);
    targetCtx.fill();

    const cg = targetCtx.createLinearGradient(-12, -24, 12, -4);
    cg.addColorStop(0, coatMain);
    cg.addColorStop(1, coatDark);
    targetCtx.fillStyle = cg;
    targetCtx.beginPath();
    if (isGirl) {
      targetCtx.moveTo(-8, -24 - bob);
      targetCtx.lineTo(8, -24 - bob);
      targetCtx.lineTo(14, -6 - bob);
      targetCtx.quadraticCurveTo(0, -3 - bob, -14, -6 - bob);
    } else {
      targetCtx.roundRect(-11, -24 - bob, 22, 19, 6);
    }
    targetCtx.closePath();
    targetCtx.fill();
    targetCtx.strokeStyle = 'rgba(20,12,10,0.28)';
    targetCtx.lineWidth = 1.2;
    targetCtx.stroke();

    targetCtx.fillStyle = '#fff5e4';
    targetCtx.beginPath();
    targetCtx.roundRect(isGirl ? -14.5 : -11.5, -8.5 - bob, isGirl ? 29 : 23, 4.2, 2);
    targetCtx.fill();

    targetCtx.fillStyle = '#f4c95d';
    targetCtx.beginPath();
    targetCtx.roundRect(-9.5, -26 - bob, 19, 5, 2.5);
    targetCtx.fill();
    targetCtx.fillStyle = '#e0ae38';
    targetCtx.beginPath();
    targetCtx.roundRect(2, -22 - bob, 4.5, 9, 2);
    targetCtx.fill();

    targetCtx.fillStyle = coatMain;
    targetCtx.beginPath();
    targetCtx.ellipse(9.5, -17 - bob, 4, 6.2, -0.35, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.fillStyle = '#fff5e4';
    targetCtx.beginPath();
    targetCtx.arc(11.5, -13 - bob, 3, 0, Math.PI * 2);
    targetCtx.fill();

    const headY = -33 - bob;
    const hg = targetCtx.createRadialGradient(2, headY - 2, 2, 0, headY, 12.5);
    hg.addColorStop(0, '#ffe0c4');
    hg.addColorStop(1, '#f0b892');
    targetCtx.fillStyle = hg;
    targetCtx.beginPath();
    targetCtx.arc(0, headY, 11.5, 0, Math.PI * 2);
    targetCtx.fill();

    targetCtx.fillStyle = '#f0b892';
    targetCtx.beginPath();
    targetCtx.arc(-10.5, headY + 1, 2.7, 0, Math.PI * 2);
    targetCtx.fill();

    targetCtx.fillStyle = hairColor;
    if (isGirl) {
      targetCtx.beginPath();
      targetCtx.ellipse(-11.5, headY + 4, 3.8, 7, 0.25, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.fillStyle = '#f4c95d';
      targetCtx.beginPath();
      targetCtx.arc(-10, headY - 1.5, 2.8, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.fillStyle = hairColor;
      targetCtx.beginPath();
      targetCtx.arc(1, headY - 7, 10, Math.PI, Math.PI * 2);
      targetCtx.fill();
    } else {
      targetCtx.beginPath();
      targetCtx.arc(-2, headY - 5, 8.5, Math.PI * 0.9, Math.PI * 1.9);
      targetCtx.fill();
    }

    targetCtx.fillStyle = '#231610';
    targetCtx.beginPath();
    targetCtx.ellipse(1.8, headY - 0.5, 2, 2.4, 0, 0, Math.PI * 2);
    targetCtx.ellipse(7.8, headY - 0.5, 2, 2.4, 0, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.fillStyle = '#fff';
    targetCtx.beginPath();
    targetCtx.arc(2.5, headY - 1.4, 0.85, 0, Math.PI * 2);
    targetCtx.arc(8.5, headY - 1.4, 0.85, 0, Math.PI * 2);
    targetCtx.fill();

    targetCtx.fillStyle = 'rgba(232, 95, 118, 0.48)';
    targetCtx.beginPath();
    targetCtx.ellipse(-1.2, headY + 3.2, 2.8, 1.7, 0, 0, Math.PI * 2);
    targetCtx.ellipse(9.4, headY + 3.2, 2.4, 1.5, 0, 0, Math.PI * 2);
    targetCtx.fill();

    targetCtx.fillStyle = '#e59d78';
    targetCtx.beginPath();
    targetCtx.arc(5.4, headY + 1.8, 1.5, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.strokeStyle = '#6e3a28';
    targetCtx.lineWidth = 1.6;
    targetCtx.lineCap = 'round';
    targetCtx.beginPath();
    targetCtx.arc(4.8, headY + 3.6, 3, 0.15 * Math.PI, 0.85 * Math.PI);
    targetCtx.stroke();

    targetCtx.save();
    targetCtx.translate(0, headY - 6.5);
    targetCtx.rotate(hatAngle);
    const mg = targetCtx.createLinearGradient(-14, -18, 12, 0);
    mg.addColorStop(0, hatDark);
    mg.addColorStop(0.55, hatMain);
    mg.addColorStop(1, hatDark);
    targetCtx.fillStyle = mg;
    targetCtx.beginPath();
    targetCtx.moveTo(-12.5, 0);
    targetCtx.quadraticCurveTo(-4, -20, -17, -19);
    targetCtx.quadraticCurveTo(2, -16, 12.5, 0);
    targetCtx.closePath();
    targetCtx.fill();
    targetCtx.fillStyle = '#fff5e4';
    targetCtx.beginPath();
    targetCtx.roundRect(-13.5, -3.5, 27, 6.2, 3.1);
    targetCtx.fill();
    targetCtx.beginPath();
    targetCtx.arc(-17, -19, 3.8, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.restore();

    targetCtx.restore();
  }

  function drawWichtel(p) {
    const cx = p.x + p.w / 2;
    const bottom = p.y + p.h;
    const isMoving = p.onGround && Math.abs(p.vx) > 20;
    const bob = isMoving ? Math.abs(Math.sin(p.runTime)) * 2.5 : 0;
    const step = isMoving ? Math.sin(p.runTime) * 4 : 0;
    const carried = level.items.filter(it => it.status === 'carried');
    const wobble = teaHitState ? Math.sin(teaHitState.timer * 24) * 0.22 : 0;

    ctx.save();
    ctx.translate(cx, bottom);
    drawCharacterFigure(ctx, selectedVariant, {
      facing: p.facing,
      scaleX: p.scaleX,
      scaleY: p.scaleY,
      bob,
      step,
      hatAngle: p.hatAngle,
      carried,
      showSack: true,
      sackPop: p.sackPop,
      wobble
    });
    ctx.restore();
  }

  function drawPreviews() {
    try {
      const gCanvas = document.getElementById('previewGirl');
      const bCanvas = document.getElementById('previewBoy');
      if (!gCanvas || !bCanvas) return;
      const gCtx = gCanvas.getContext('2d');
      const bCtx = bCanvas.getContext('2d');
      if (!gCtx || !bCtx) return;
      gCtx.clearRect(0, 0, 88, 88);
      bCtx.clearRect(0, 0, 88, 88);

      gCtx.save();
      gCtx.translate(46, 78);
      gCtx.scale(1.26, 1.26);
      drawCharacterFigure(gCtx, 'girl', { showSack: false });
      gCtx.restore();

      bCtx.save();
      bCtx.translate(46, 78);
      bCtx.scale(1.26, 1.26);
      drawCharacterFigure(bCtx, 'boy', { showSack: false });
      bCtx.restore();
    } catch (e) { showFatalError('Vorschau: ' + e.message); }
  }
  drawPreviews();

  function drawItemShape(kind, color, x, y, s = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    if (kind === 'bauble') {
      const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 18);
      g.addColorStop(0, 'rgba(255,255,255,0.22)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(-3, -3, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#f4c95d';
      ctx.fillRect(-3, -13, 6, 4);
    } else {
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      ctx.fillRect(-9, -8, 20, 20);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(-10, -10, 20, 20, 3);
      ctx.fill();
      ctx.fillStyle = '#d63638';
      ctx.fillRect(-2.5, -10, 5, 20);
      ctx.fillRect(-10, -2.5, 20, 5);
    }
    ctx.restore();
  }

  function drawBackground(viewW) {
    const grad = ctx.createLinearGradient(0, 0, 0, WORLD_H);
    grad.addColorStop(0, level.bgTop);
    grad.addColorStop(0.6, level.bgMid);
    grad.addColorStop(1, level.bgBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, viewW, WORLD_H);

    if (level.id === 9) {
      const nowF = performance.now() * 0.002;
      const trunkScreenX = level.worldW * 0.5 - cameraX;
      ctx.save();
      const tg = ctx.createLinearGradient(trunkScreenX - 110, 0, trunkScreenX + 110, 0);
      tg.addColorStop(0, '#2a1a10');
      tg.addColorStop(0.35, '#4c301d');
      tg.addColorStop(0.65, '#3b2415');
      tg.addColorStop(1, '#20130b');
      ctx.fillStyle = tg;
      ctx.fillRect(trunkScreenX - 108, 0, 216, WORLD_H);

      const barkOff = -(cameraY * 0.9) % 80;
      ctx.strokeStyle = 'rgba(20, 10, 4, 0.32)';
      ctx.lineWidth = 4;
      for (let by = barkOff - 80; by < WORLD_H + 80; by += 80) {
        ctx.beginPath();
        ctx.moveTo(trunkScreenX - 68, by);
        ctx.lineTo(trunkScreenX - 58, by + 48);
        ctx.moveTo(trunkScreenX + 18, by + 16);
        ctx.lineTo(trunkScreenX + 26, by + 62);
        ctx.moveTo(trunkScreenX + 74, by + 4);
        ctx.lineTo(trunkScreenX + 66, by + 50);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(255, 224, 140, 0.65)';
      for (const s of snowflakes) {
        const sx = ((s.x * 0.7 - cameraX * 0.2) % viewW + viewW) % viewW;
        const sy = ((s.y * 2.2 - cameraY * 0.35) % WORLD_H + WORLD_H) % WORLD_H;
        const r = Math.max(1.2, s.r * (0.85 + Math.sin(nowF * 2 + s.drift) * 0.25));
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      return;
    }

    if (level.id === 10) {
      const nowA = performance.now() * 0.001;
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.beginPath();
        for (let x = 0; x <= viewW; x += 40) {
          const y = 64 + i * 24 + Math.sin(x * 0.006 + nowA * 0.8 + i * 1.3) * 22;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i === 0 ? 'rgba(62, 234, 165, 0.24)' : (i === 1 ? 'rgba(86, 194, 255, 0.22)' : 'rgba(255, 93, 143, 0.16)');
        ctx.lineWidth = 30;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
      }
      const roofSpacing = 280;
      const rOff = -(cameraX * 0.3) % roofSpacing;
      for (let rx = rOff - roofSpacing; rx < viewW + roofSpacing; rx += roofSpacing) {
        ctx.fillStyle = '#0e1b33';
        ctx.fillRect(rx + 24, 230, 170, WORLD_H);
        ctx.beginPath();
        ctx.moveTo(rx + 12, 232);
        ctx.lineTo(rx + 109, 174);
        ctx.lineTo(rx + 206, 232);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(235, 246, 255, 0.55)';
        ctx.beginPath();
        ctx.moveTo(rx + 12, 232);
        ctx.lineTo(rx + 109, 174);
        ctx.lineTo(rx + 206, 232);
        ctx.lineTo(rx + 190, 238);
        ctx.lineTo(rx + 109, 188);
        ctx.lineTo(rx + 28, 238);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 214, 102, 0.55)';
        ctx.fillRect(rx + 56, 260, 24, 30);
        ctx.fillRect(rx + 132, 260, 24, 30);
      }
      ctx.fillStyle = 'rgba(255,255,255,0.78)';
      for (const s of snowflakes) {
        const sx = ((s.x - cameraX * 0.55) % viewW + viewW) % viewW;
        const sy = (s.y / 190) * WORLD_H;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r * 1.15, 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }

    if (level.id === 1) {
      const winSpacing = 540;
      const winParallax = -(cameraX * 0.35) % winSpacing;
      for (let wx = winParallax - winSpacing; wx < viewW + winSpacing; wx += winSpacing) {
        ctx.save();
        ctx.translate(wx + 120, 52);
        ctx.fillStyle = '#1b2b3d';
        ctx.beginPath();
        ctx.roundRect(0, 0, 220, 190, 8);
        ctx.fill();
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(0, 0, 220, 190, 8);
        ctx.clip();
        const sky = ctx.createLinearGradient(0, 0, 0, 190);
        sky.addColorStop(0, '#102033');
        sky.addColorStop(1, '#26435e');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, 220, 190);
        ctx.fillStyle = 'rgba(255, 246, 214, 0.85)';
        ctx.beginPath();
        ctx.arc(170, 42, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        for (const s of snowflakes) {
          const sx = ((s.x - cameraX * 0.2) % 220 + 220) % 220;
          ctx.beginPath();
          ctx.arc(sx, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        ctx.strokeStyle = '#3a2519';
        ctx.lineWidth = 8;
        ctx.strokeRect(0, 0, 220, 190);
        ctx.beginPath();
        ctx.moveTo(110, 0); ctx.lineTo(110, 190);
        ctx.moveTo(0, 95); ctx.lineTo(220, 95);
        ctx.stroke();
        ctx.restore();
      }
    } else if (level.id === 3) {
      ctx.fillStyle = 'rgba(255, 249, 224, 0.92)';
      ctx.beginPath();
      ctx.arc(viewW * 0.78, 72, 28, 0, Math.PI * 2);
      ctx.fill();
      const mGlow = ctx.createRadialGradient(viewW * 0.78, 72, 22, viewW * 0.78, 72, 92);
      mGlow.addColorStop(0, 'rgba(210, 232, 255, 0.28)');
      mGlow.addColorStop(1, 'rgba(210, 232, 255, 0)');
      ctx.fillStyle = mGlow;
      ctx.beginPath();
      ctx.arc(viewW * 0.78, 72, 92, 0, Math.PI * 2);
      ctx.fill();
      const hillSpacing = 380;
      const hillOff = -(cameraX * 0.22) % hillSpacing;
      for (let hx = hillOff - hillSpacing; hx < viewW + hillSpacing; hx += hillSpacing) {
        ctx.fillStyle = '#1f3e60';
        ctx.beginPath();
        ctx.moveTo(hx - 60, WORLD_H);
        ctx.lineTo(hx + 140, 185);
        ctx.lineTo(hx + 340, WORLD_H);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(235, 246, 255, 0.85)';
        ctx.beginPath();
        ctx.moveTo(hx + 140, 185);
        ctx.lineTo(hx + 94, 232);
        ctx.lineTo(hx + 124, 224);
        ctx.lineTo(hx + 148, 240);
        ctx.lineTo(hx + 186, 232);
        ctx.closePath();
        ctx.fill();
      }
      const treeSpacing = 170;
      const treeOff = -(cameraX * 0.42) % treeSpacing;
      for (let tx = treeOff - treeSpacing; tx < viewW + treeSpacing; tx += treeSpacing) {
        ctx.fillStyle = '#132d42';
        ctx.beginPath();
        ctx.moveTo(tx + 40, 240);
        ctx.lineTo(tx + 4, 384);
        ctx.lineTo(tx + 76, 384);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(235, 246, 255, 0.55)';
        ctx.beginPath();
        ctx.moveTo(tx + 40, 240);
        ctx.lineTo(tx + 24, 294);
        ctx.lineTo(tx + 56, 294);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(255,255,255,0.78)';
      for (const s of snowflakes) {
        const sx = ((s.x - cameraX * 0.6) % viewW + viewW) % viewW;
        const sy = (s.y / 190) * WORLD_H;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r * 1.15, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (level.id === 4) {
      const beamSpacing = 360;
      const beamOff = -(cameraX * 0.28) % beamSpacing;
      for (let bx = beamOff - beamSpacing; bx < viewW + beamSpacing; bx += beamSpacing) {
        ctx.fillStyle = '#3b281b';
        ctx.fillRect(bx + 40, 0, 22, WORLD_H);
        ctx.fillStyle = '#2d1e14';
        ctx.beginPath();
        ctx.moveTo(bx + 40, 0);
        ctx.lineTo(bx + 180, 0);
        ctx.lineTo(bx + 62, 130);
        ctx.closePath();
        ctx.fill();
        ctx.save();
        ctx.translate(bx + 170, 56);
        ctx.fillStyle = '#18283a';
        ctx.beginPath();
        ctx.roundRect(0, 0, 120, 96, 6);
        ctx.fill();
        ctx.strokeStyle = '#5c3d28';
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 245, 200, 0.85)';
        ctx.beginPath();
        ctx.arc(88, 28, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = 'rgba(92, 54, 38, 0.55)';
        ctx.fillRect(bx + 150, WORLD_H - 96, 56, 48);
        ctx.fillStyle = 'rgba(130, 86, 48, 0.45)';
        ctx.fillRect(bx + 210, WORLD_H - 80, 44, 32);
      }
    } else if (level.id === 5) {
      const nowF = performance.now() * 0.002;
      const floorGlow = ctx.createLinearGradient(0, WORLD_H - 130, 0, WORLD_H);
      floorGlow.addColorStop(0, 'rgba(255, 140, 62, 0)');
      floorGlow.addColorStop(1, 'rgba(255, 125, 48, 0.18)');
      ctx.fillStyle = floorGlow;
      ctx.fillRect(0, WORLD_H - 130, viewW, 130);
      const bakeSpacing = 440;
      const bakeOff = -(cameraX * 0.28) % bakeSpacing;
      for (let kx = bakeOff - bakeSpacing; kx < viewW + bakeSpacing; kx += bakeSpacing) {
        ctx.save();
        ctx.translate(kx + 42, 46);
        ctx.fillStyle = 'rgba(155, 198, 224, 0.35)';
        ctx.beginPath();
        ctx.roundRect(0, 0, 150, 116, 10);
        ctx.fill();
        ctx.strokeStyle = 'rgba(92, 62, 42, 0.9)';
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(75, 0); ctx.lineTo(75, 116);
        ctx.moveTo(0, 58); ctx.lineTo(150, 58);
        ctx.stroke();
        ctx.restore();
        ctx.save();
        ctx.translate(kx + 225, 102);
        ctx.fillStyle = 'rgba(122, 84, 56, 0.85)';
        ctx.beginPath();
        ctx.roundRect(0, 0, 175, 10, 4);
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(0, 74, 175, 10, 4);
        ctx.fill();
        ctx.fillStyle = 'rgba(42, 26, 18, 0.6)';
        ctx.beginPath();
        ctx.roundRect(22, 128, 130, 88, 10);
        ctx.fill();
        ctx.strokeStyle = 'rgba(182, 120, 74, 0.65)';
        ctx.lineWidth = 4;
        ctx.stroke();
        const oGlow = ctx.createRadialGradient(87, 174, 6, 87, 174, 64);
        oGlow.addColorStop(0, `rgba(255, 148, 62, ${0.42 + Math.sin(nowF * 2.2) * 0.08})`);
        oGlow.addColorStop(1, 'rgba(255, 148, 62, 0)');
        ctx.fillStyle = oGlow;
        ctx.beginPath();
        ctx.arc(87, 174, 64, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = 'rgba(255, 250, 240, 0.34)';
      for (const s of snowflakes) {
        const fx = ((s.x * 1.15 - cameraX * 0.12) % viewW + viewW) % viewW;
        const fy = (s.y * 0.92 + performance.now() * 0.018 * (s.speed * 0.02 + 0.6)) % WORLD_H;
        ctx.beginPath();
        ctx.arc(fx, fy, Math.max(1.2, s.r * 0.95), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (level.id === 6) {
      const archSpacing = 400;
      const archOff = -(cameraX * 0.3) % archSpacing;
      for (let ax = archOff - archSpacing; ax < viewW + archSpacing; ax += archSpacing) {
        ctx.fillStyle = 'rgba(18, 30, 44, 0.85)';
        ctx.fillRect(ax + 30, 0, 26, WORLD_H);
        ctx.fillStyle = 'rgba(244, 201, 93, 0.14)';
        ctx.beginPath();
        ctx.moveTo(ax + 200, 0); ctx.lineTo(ax + 120, 200); ctx.lineTo(ax + 280, 200);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#f4c95d';
        ctx.beginPath();
        ctx.roundRect(ax + 184, 16, 32, 10, 4);
        ctx.fill();
      }
    } else if (level.id === 7) {
      const nowA = performance.now() * 0.001;
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.beginPath();
        for (let x = 0; x <= viewW; x += 40) {
          const y = 78 + i * 28 + Math.sin(x * 0.006 + nowA * 0.7 + i * 1.4) * 26;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i === 0 ? 'rgba(62, 234, 165, 0.22)' : (i === 1 ? 'rgba(86, 194, 255, 0.2)' : 'rgba(199, 125, 255, 0.18)');
        ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      for (const s of snowflakes) {
        const sx = ((s.x * 1.1 - cameraX * 0.08) % viewW + viewW) % viewW;
        const sy = (s.y * 1.1) % (WORLD_H * 0.65);
        ctx.beginPath(); ctx.arc(sx, sy, s.r * 0.85, 0, Math.PI * 2); ctx.fill();
      }
    } else if (level.id === 8) {
      const nowG = performance.now() * 0.0005;
      const gearSpacing = 360;
      const gParallax = -(cameraX * 0.28) % gearSpacing;
      for (let gx = gParallax - gearSpacing; gx < viewW + gearSpacing; gx += gearSpacing) {
        const gy = WORLD_H * 0.48;
        ctx.save();
        ctx.translate(gx + 140, gy);
        ctx.rotate(nowG * (Math.floor(gx) % 2 === 0 ? 1 : -1));
        ctx.strokeStyle = 'rgba(244, 201, 93, 0.14)'; ctx.lineWidth = 14;
        ctx.beginPath(); ctx.arc(0, 0, 86, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 56, 0, Math.PI * 2); ctx.stroke();
        for (let t = 0; t < 12; t++) {
          ctx.save(); ctx.rotate((t / 12) * Math.PI * 2);
          ctx.fillStyle = 'rgba(244, 201, 93, 0.15)'; ctx.fillRect(-10, -104, 20, 22);
          ctx.restore();
        }
        ctx.restore();
      }
      ctx.fillStyle = 'rgba(255, 224, 150, 0.35)';
      for (const s of snowflakes) {
        const sx = ((s.x * 1.15 - cameraX * 0.12) % viewW + viewW) % viewW;
        const sy = (s.y * 1.2 + Math.sin(nowG * 4 + s.x) * 8) % WORLD_H;
        ctx.beginPath(); ctx.arc(sx, sy, s.r * 0.85, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      const nowF = performance.now() * 0.005;
      const archSpacing = 480;
      const archParallax = -(cameraX * 0.35) % archSpacing;
      for (let ax = archParallax - archSpacing; ax < viewW + archSpacing; ax += archSpacing) {
        ctx.save(); ctx.translate(ax + 90, 96);
        ctx.fillStyle = 'rgba(72, 34, 38, 0.65)';
        ctx.fillRect(-16, 0, 24, 290); ctx.fillRect(192, 0, 24, 290);
        const fGlow = ctx.createRadialGradient(100, 195, 16, 100, 195, 165);
        fGlow.addColorStop(0, `rgba(255, 140, 62, ${0.28 + Math.sin(nowF) * 0.04})`);
        fGlow.addColorStop(0.55, 'rgba(200, 72, 42, 0.12)');
        fGlow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = fGlow; ctx.beginPath(); ctx.arc(100, 195, 165, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#2b1922'; ctx.beginPath(); ctx.roundRect(14, 70, 172, 220, [86, 86, 0, 0]); ctx.fill();
        ctx.strokeStyle = '#6c3c3a'; ctx.lineWidth = 6; ctx.stroke();
        ctx.fillStyle = '#d9482b'; ctx.beginPath();
        ctx.moveTo(64, 260); ctx.quadraticCurveTo(85, 178 + Math.sin(nowF * 1.6) * 8, 100, 195);
        ctx.quadraticCurveTo(118, 170 + Math.cos(nowF * 1.3) * 8, 136, 260);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffbe4f'; ctx.beginPath();
        ctx.moveTo(78, 260); ctx.quadraticCurveTo(96, 204 + Math.cos(nowF * 1.9) * 6, 100, 214);
        ctx.quadraticCurveTo(112, 196 + Math.sin(nowF * 1.7) * 6, 122, 260);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#3b2116'; ctx.fillRect(58, 256, 84, 14);
        ctx.fillStyle = '#5e352d'; ctx.beginPath(); ctx.roundRect(-22, 56, 244, 16, 4); ctx.fill();
        ctx.restore();
      }
    }

    const t = performance.now() * 0.0025;
    const chainOffset = -(cameraX * 0.5) % 384;
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = chainOffset - 384; x <= viewW + 384; x += 48) {
      const y = 34 + Math.sin((x / 384) * Math.PI * 2) * 20;
      if (x === chainOffset - 384) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    for (let x = chainOffset - 336; x < viewW + 384; x += 76.8) {
      const ly = 34 + Math.sin((x / 384) * Math.PI * 2) * 20;
      const idx = Math.round(x / 76.8);
      const pulse = 0.75 + Math.sin(t + idx * 1.1) * 0.25;
      const isGold = idx % 2 === 0;
      const glow = ctx.createRadialGradient(x, ly, 1, x, ly, 22 * pulse);
      glow.addColorStop(0, isGold ? 'rgba(244,201,93,0.42)' : 'rgba(232,93,117,0.38)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(x, ly, 22 * pulse, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = isGold ? '#f4c95d' : '#e85d75';
      ctx.beginPath(); ctx.arc(x, ly, 3.6, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawPlatform(p) {
    ctx.save();
    if (p.bridgeId && !p.active) {
      ctx.fillStyle = 'rgba(244, 201, 93, 0.08)';
      ctx.beginPath(); ctx.roundRect(p.x, p.y, p.w, p.h, 5); ctx.fill();
      ctx.strokeStyle = 'rgba(244, 201, 93, 0.55)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.roundRect(p.x, p.y, p.w, p.h, 5); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      return;
    }
    if (p.type === 'crumbly' && p.state === 'shaking') {
      ctx.translate((Math.random() - 0.5) * 4, 0);
    }
    if (p.y < getWorldH() - TILE) {
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath();
      ctx.roundRect(p.x + 3, p.y + 6, p.w, p.h, 4);
      ctx.fill();
    }
    if (p.branch) {
      const g = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
      g.addColorStop(0, p.type === 'crumbly' ? '#7a5a38' : '#5e3c24');
      g.addColorStop(1, p.type === 'crumbly' ? '#4a321d' : '#3a2212');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.w, p.h, 6);
      ctx.fill();
      ctx.fillStyle = p.bridgeId ? '#f4c95d' : (p.type === 'crumbly' ? '#c8a86a' : '#2d7a4f');
      ctx.beginPath();
      ctx.roundRect(p.x + 2, p.y - 2, p.w - 4, 7, 4);
      ctx.fill();
      ctx.restore();
      return;
    }
    if (p.bridgeId && p.active) {
      const glow = ctx.createLinearGradient(0, p.y - 8, 0, p.y + p.h + 4);
      glow.addColorStop(0, 'rgba(255, 224, 125, 0.28)');
      glow.addColorStop(1, 'rgba(244, 201, 93, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(p.x, p.y - 8, p.w, p.h + 12);

      const g = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
      g.addColorStop(0, '#ffe082');
      g.addColorStop(0.5, '#d9a036');
      g.addColorStop(1, '#8c5a14');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.roundRect(p.x, p.y, p.w, p.h, 5); ctx.fill();
      ctx.strokeStyle = '#fff6cc'; ctx.lineWidth = 1.6; ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 240, 179, 0.65)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(p.x + 6, p.y - 11);
      ctx.lineTo(p.x + p.w - 6, p.y - 11);
      ctx.stroke();
      const posts = Math.max(3, Math.floor(p.w / 36));
      for (let i = 0; i <= posts; i++) {
        const px = p.x + 6 + ((p.w - 12) * i) / posts;
        ctx.fillStyle = '#a46c19';
        ctx.fillRect(px - 2, p.y - 12, 4, 12);
        ctx.fillStyle = i % 2 === 0 ? '#fff3b0' : '#ff9f1c';
        ctx.beginPath(); ctx.arc(px, p.y - 12, 2.8, 0, Math.PI * 2); ctx.fill();
      }
    } else if (p.type === 'moving') {
      ctx.save();
      ctx.strokeStyle = 'rgba(244, 201, 93, 0.25)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      if (p.axis === 'x') {
        ctx.beginPath();
        ctx.moveTo(p.minX + 6, p.y + p.h / 2);
        ctx.lineTo(p.maxX - 6, p.y + p.h / 2);
        ctx.stroke();
      } else if (p.axis === 'y') {
        ctx.beginPath();
        ctx.moveTo(p.x + p.w / 2, p.minY + 6);
        ctx.lineTo(p.x + p.w / 2, p.maxY + p.h - 6);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.restore();
      const g = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
      g.addColorStop(0, '#f4c95d');
      g.addColorStop(0.35, '#c69236');
      g.addColorStop(1, '#7a5219');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.w, p.h, 5);
      ctx.fill();
      ctx.strokeStyle = '#fff3b0';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = '#fff9db';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.axis === 'y' ? '⇅' : '⇄', p.x + p.w / 2, p.y + p.h / 2 + 0.5);
    } else if (p.type === 'solid' || (p.type === 'crumbly' && DIFFICULTIES[currentDiff].disableCrumbly)) {
      if (level.id === 3 || level.id === 7 || level.id === 10) {
        const g = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
        g.addColorStop(0, '#5a7894');
        g.addColorStop(0.3, '#3b5670');
        g.addColorStop(1, '#223548');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.roundRect(p.x, p.y, p.w, p.h, 4); ctx.fill();
        ctx.fillStyle = '#eef6ff';
        ctx.beginPath(); ctx.roundRect(p.x - 1, p.y - 1, p.w + 2, 7, [4, 4, 2, 2]); ctx.fill();
      } else if (level.id === 9) {
        const g = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
        g.addColorStop(0, '#294c38'); g.addColorStop(1, '#162b1f');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.roundRect(p.x, p.y, p.w, p.h, 4); ctx.fill();
        ctx.fillStyle = '#4f9a65';
        ctx.fillRect(p.x, p.y, p.w, 6);
      } else if (level.id === 5) {
        const g = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
        g.addColorStop(0, '#c69258'); g.addColorStop(0.35, '#9d6836'); g.addColorStop(1, '#6e4520');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.roundRect(p.x, p.y, p.w, p.h, 5); ctx.fill();
        ctx.fillStyle = '#fffaf4';
        ctx.beginPath(); ctx.roundRect(p.x - 1, p.y - 1, p.w + 2, 7, [5, 5, 2, 2]); ctx.fill();
      } else if (level.id === 8) {
        const g = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
        g.addColorStop(0, '#4a3d66'); g.addColorStop(0.4, '#32284a'); g.addColorStop(1, '#1f1830');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.roundRect(p.x, p.y, p.w, p.h, 4); ctx.fill();
        ctx.fillStyle = '#f4c95d';
        ctx.fillRect(p.x, p.y, p.w, 3);
      } else if (level.id === 6) {
        const g = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
        g.addColorStop(0, '#475569'); g.addColorStop(0.4, '#334155'); g.addColorStop(1, '#1e293b');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.roundRect(p.x, p.y, p.w, p.h, 4); ctx.fill();
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(p.x, p.y, p.w, 3);
      } else {
        const g = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
        g.addColorStop(0, '#8d5f3c'); g.addColorStop(0.25, '#6d452a'); g.addColorStop(1, '#472c1a');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.roundRect(p.x, p.y, p.w, p.h, 3); ctx.fill();
        ctx.fillStyle = '#b4825a';
        ctx.fillRect(p.x, p.y, p.w, 4);
      }
    } else if (p.type === 'crumbly' && !DIFFICULTIES[currentDiff].disableCrumbly) {
      const holdMax = Math.max(0.05, DIFFICULTIES[currentDiff].crumblyHold || 0.6);
      const progress = p.state === 'shaking'
        ? Math.max(0, Math.min(1, 1 - (p.timer / holdMax)))
        : 0;

      const g = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
      g.addColorStop(0, p.state === 'shaking' ? '#ecc486' : '#d8b07a');
      g.addColorStop(1, '#8c5d2d');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.w, p.h, 4);
      ctx.fill();
      ctx.strokeStyle = p.state === 'shaking' ? '#ffcf70' : '#5e3b1f';
      ctx.lineWidth = 2;
      ctx.stroke();

      const crackCount = Math.max(3, Math.floor(p.w / 24));
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.w, p.h, 4);
      ctx.clip();

      for (let i = 1; i <= crackCount; i++) {
        const cx = p.x + (p.w / (crackCount + 1)) * i;
        const seed = Math.sin(i * 19.7 + p.x * 0.13);
        const zig = seed * 4.5;
        const depth = Math.min(p.h + 1, 5 + progress * (p.h - 4) + (i % 2 === 0 ? 2.5 : 0));

        ctx.strokeStyle = p.state === 'shaking' ? 'rgba(38, 18, 6, 0.92)' : 'rgba(58, 34, 14, 0.52)';
        ctx.lineWidth = 1.1 + progress * 2.2;
        ctx.beginPath();
        ctx.moveTo(cx, p.y);
        ctx.lineTo(cx + zig * 0.5, p.y + depth * 0.35);
        ctx.lineTo(cx - zig * 0.7, p.y + depth * 0.7);
        ctx.lineTo(cx + zig * 0.35, p.y + depth);
        ctx.stroke();

        if (progress > 0.08) {
          ctx.strokeStyle = `rgba(255, 214, 112, ${(0.25 + progress * 0.7).toFixed(2)})`;
          ctx.lineWidth = 0.8 + progress * 1.4;
          ctx.beginPath();
          ctx.moveTo(cx + 1.4, p.y);
          ctx.lineTo(cx + 1.4 + zig * 0.5, p.y + depth * 0.35);
          ctx.lineTo(cx + 1.4 - zig * 0.7, p.y + depth * 0.7);
          ctx.stroke();
        }
      }

      if (progress > 0.35) {
        const splitAlpha = Math.min(1, (progress - 0.35) / 0.65);
        ctx.strokeStyle = `rgba(28, 14, 5, ${(0.55 + splitAlpha * 0.45).toFixed(2)})`;
        ctx.lineWidth = 1.6 + splitAlpha * 2.4;
        for (let i = 1; i < crackCount; i++) {
          const sx = p.x + (p.w / crackCount) * i;
          ctx.beginPath();
          ctx.moveTo(sx, p.y + p.h * 0.25);
          ctx.lineTo(sx + 5, p.y + p.h * 0.62);
          ctx.lineTo(sx - 3, p.y + p.h);
          ctx.stroke();
        }
      }
      ctx.restore();
    } else if (p.type === 'spring') {
      const squish = p.bounce * 6;
      const topY = p.y - squish;
      const cx = p.x + p.w / 2;
      ctx.fillStyle = '#3a4a52';
      ctx.fillRect(p.x + 6, topY + 8, 5, p.h + squish - 6);
      ctx.fillRect(p.x + p.w - 11, topY + 8, 5, p.h + squish - 6);
      ctx.strokeStyle = '#c8d6dc'; ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(cx - 10, p.y + p.h); ctx.lineTo(cx + 10, p.y + p.h - 4);
      ctx.lineTo(cx - 10, topY + 7); ctx.lineTo(cx + 10, topY + 4);
      ctx.stroke();
      const kg = ctx.createLinearGradient(0, topY - 4, 0, topY + 8);
      kg.addColorStop(0, '#f04f52'); kg.addColorStop(1, '#a91e21');
      ctx.fillStyle = kg;
      ctx.beginPath(); ctx.roundRect(p.x - 2, topY - 3, p.w + 4, 11, 6); ctx.fill();
      ctx.fillStyle = '#f4c95d';
      ctx.fillRect(p.x + 8, topY - 3, p.w - 16, 3);
      ctx.fillStyle = '#fff5d6';
      ctx.beginPath();
      ctx.moveTo(cx, topY - 1); ctx.lineTo(cx - 6, topY + 5); ctx.lineTo(cx + 6, topY + 5);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  function drawTeaHazard(h, nowT) {
    const cx = h.x + h.w / 2;
    const baseY = h.y + h.h;
    if (h.kind === 'candle') {
      ctx.fillStyle = '#d9a441';
      ctx.beginPath(); ctx.ellipse(cx, baseY - 1, 14, 4, 0, 0, Math.PI * 2); ctx.fill();
      const cg = ctx.createLinearGradient(cx - 8, 0, cx + 8, 0);
      cg.addColorStop(0, '#9e2022'); cg.addColorStop(0.4, '#e04245'); cg.addColorStop(1, '#8c1a1c');
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.roundRect(cx - 7, baseY - 21, 14, 20, [2, 2, 1, 1]); ctx.fill();
      const sway = Math.sin(nowT * 3.1 + h.x) * 1.8;
      ctx.fillStyle = '#ff9824';
      ctx.beginPath();
      ctx.moveTo(cx, baseY - 23);
      ctx.quadraticCurveTo(cx - 6, baseY - 29, cx + sway, baseY - 38);
      ctx.quadraticCurveTo(cx + 6, baseY - 29, cx, baseY - 23);
      ctx.fill();
      ctx.fillStyle = '#fff3b0';
      ctx.beginPath(); ctx.ellipse(cx + sway * 0.4, baseY - 28, 2.5, 4.5, 0, 0, Math.PI * 2); ctx.fill();
      return;
    }
    if (h.kind === 'ember') {
      const glow = ctx.createRadialGradient(cx, baseY - 6, 3, cx, baseY - 6, h.w * 0.65);
      glow.addColorStop(0, 'rgba(255, 175, 55, 0.45)');
      glow.addColorStop(1, 'rgba(255, 70, 15, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, baseY - 6, h.w * 0.65, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#241414';
      ctx.beginPath();
      ctx.ellipse(cx, baseY + 1, h.w * 0.48, 6.2, 0, 0, Math.PI * 2);
      ctx.fill();

      const flameCount = 5;
      for (let i = 0; i < flameCount; i++) {
        const frac = (i / (flameCount - 1)) - 0.5;
        const fx = cx + frac * (h.w * 0.72);
        const pulse = 0.75 + Math.sin(nowT * 3.2 + i * 1.9 + h.x * 0.05) * 0.25;
        const sway = Math.sin(nowT * 4.4 + i * 1.4 + h.x * 0.03) * 3.2;
        const fh = (14 + (i % 2) * 6) * pulse;
        const fw = (7.5 - Math.abs(frac) * 3.5) * pulse;

        ctx.fillStyle = '#ff541e';
        ctx.beginPath();
        ctx.moveTo(fx - fw, baseY);
        ctx.quadraticCurveTo(fx - fw * 1.1, baseY - fh * 0.62, fx + sway, baseY - fh);
        ctx.quadraticCurveTo(fx + fw * 1.1, baseY - fh * 0.62, fx + fw, baseY);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#ffd15c';
        ctx.beginPath();
        ctx.moveTo(fx - fw * 0.52, baseY);
        ctx.quadraticCurveTo(fx - fw * 0.45, baseY - fh * 0.45, fx + sway * 0.55, baseY - fh * 0.72);
        ctx.quadraticCurveTo(fx + fw * 0.45, baseY - fh * 0.45, fx + fw * 0.52, baseY);
        ctx.closePath();
        ctx.fill();
      }
      return;
    }
    if (h.kind === 'ice') {
      const ig = ctx.createRadialGradient(cx, baseY - 2, 3, cx, baseY, h.w * 0.56);
      ig.addColorStop(0, '#eefaff');
      ig.addColorStop(0.45, '#8ee0ff');
      ig.addColorStop(1, '#1d6f96');
      ctx.fillStyle = ig;
      ctx.beginPath();
      ctx.ellipse(cx, baseY + 1, h.w * 0.54, 7.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(220, 248, 255, 0.85)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - h.w * 0.28, baseY - 1);
      ctx.lineTo(cx - h.w * 0.08, baseY - 3);
      ctx.moveTo(cx + h.w * 0.05, baseY + 1);
      ctx.lineTo(cx + h.w * 0.26, baseY - 2);
      ctx.stroke();

      for (let i = 0; i < 3; i++) {
        const kx = cx + (i - 1) * (h.w * 0.26);
        const twinkle = 0.65 + Math.sin(nowT * 3 + i * 2 + h.x) * 0.35;
        ctx.fillStyle = `rgba(235, 252, 255, ${twinkle.toFixed(2)})`;
        ctx.beginPath();
        ctx.moveTo(kx, baseY - 11 - (i === 1 ? 3 : 0));
        ctx.lineTo(kx + 4, baseY - 3);
        ctx.lineTo(kx - 4, baseY - 3);
        ctx.closePath();
        ctx.fill();
      }
      return;
    }
    if (h.kind === 'jam') {
      const jg = ctx.createRadialGradient(cx, baseY - 2, 3, cx, baseY, h.w * 0.58);
      jg.addColorStop(0, '#ff6b8b');
      jg.addColorStop(0.55, '#d61c4e');
      jg.addColorStop(1, '#6f0f2b');
      ctx.fillStyle = jg;
      ctx.beginPath();
      ctx.ellipse(cx, baseY + 1, h.w * 0.54, 7.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx - h.w * 0.42, baseY + 2, 5.2, 0, Math.PI * 2);
      ctx.arc(cx + h.w * 0.43, baseY + 1, 4.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 225, 232, 0.55)';
      ctx.beginPath();
      ctx.ellipse(cx - h.w * 0.14, baseY - 2, h.w * 0.18, 2.2, -0.15, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 232, 163, 0.72)';
      for (let i = 0; i < 5; i++) {
        const kx = cx + (i - 2) * (h.w * 0.14);
        const ky = baseY + (i % 2 === 0 ? 1.8 : -0.8);
        ctx.beginPath();
        ctx.ellipse(kx, ky, 1.3, 0.8, 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }
    const pg = ctx.createRadialGradient(cx, baseY, 3, cx, baseY, h.w * 0.58);
    pg.addColorStop(0, '#d97236');
    pg.addColorStop(0.55, '#96381b');
    pg.addColorStop(1, '#4a170b');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.ellipse(cx, baseY + 1, h.w * 0.56, 6.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 200, 145, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.save();
    for (let s = 0; s < 3; s++) {
      const phase = (nowT * 0.55 + s * 0.37 + h.x * 0.01) % 1;
      const sx = cx + (s - 1) * (h.w * 0.22) + Math.sin(nowT * 1.9 + s * 2.1 + h.x) * 4.5;
      const sy = baseY - 3 - phase * 24;
      const alpha = (1 - phase) * 0.46;
      const rad = 2.6 + phase * 5.2;
      ctx.fillStyle = `rgba(255, 244, 232, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    const cupX = h.x + h.w * 0.22;
    const cupY = baseY - 6;
    ctx.save();
    ctx.translate(cupX, cupY);
    ctx.rotate(-0.22);
    ctx.strokeStyle = '#d9cfb8';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(-8, -1, 4.2, Math.PI * 0.55, Math.PI * 1.55);
    ctx.stroke();

    const cupGrad = ctx.createLinearGradient(-8, -9, 8, 5);
    cupGrad.addColorStop(0, '#fffdf7');
    cupGrad.addColorStop(0.65, '#e8dec8');
    cupGrad.addColorStop(1, '#b8a98e');
    ctx.fillStyle = cupGrad;
    ctx.beginPath();
    ctx.roundRect(-8, -8, 16, 12, [2, 2, 6, 6]);
    ctx.fill();
    ctx.strokeStyle = '#7c6a56';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.fillStyle = '#c93b3b';
    ctx.fillRect(-7.5, -3.5, 15, 2.6);

    ctx.fillStyle = '#7c2d12';
    ctx.beginPath();
    ctx.ellipse(0, -8, 7.2, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();

    const cupSteam = (nowT * 0.65 + h.x * 0.02) % 1;
    ctx.strokeStyle = `rgba(255, 248, 240, ${(1 - cupSteam) * 0.55})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -11);
    ctx.quadraticCurveTo(4, -17 - cupSteam * 6, -1, -23 - cupSteam * 8);
    ctx.stroke();
    ctx.restore();
  }

  function draw() {
    const viewW = getLogicViewW();
    ctx.save();
    if (shakeTime > 0) {
      const s = shakeIntensity * (shakeTime / 0.18);
      ctx.translate((Math.random() - 0.5) * s * 2, (Math.random() - 0.5) * s * 2);
    }

    drawBackground(viewW);

    ctx.save();
    ctx.translate(-cameraX, -cameraY);

    const nowW = performance.now() * 0.004;
    for (const wz of (level.windZones || [])) {
      ctx.save();
      ctx.fillStyle = 'rgba(165, 224, 255, 0.08)';
      ctx.fillRect(wz.x, wz.y, wz.w, wz.h);
      ctx.strokeStyle = 'rgba(200, 240, 255, 0.36)';
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 5; i++) {
        const px = wz.x + ((nowW * 38 + i * (wz.w / 5)) % wz.w);
        const py = wz.y + 18 + ((i * 53) % (wz.h - 30));
        ctx.beginPath();
        ctx.moveTo(px - 10, py);
        ctx.lineTo(px + 12, py + (wz.fy < 0 ? -6 : 0));
        ctx.stroke();
      }
      ctx.restore();
    }

    for (const p of level.platforms) {
      if (p.type === 'crumbly' && p.state === 'gone') continue;
      drawPlatform(p);
    }

    for (const sw of (level.switches || [])) {
      ctx.save();
      ctx.translate(sw.x, sw.y);

      ctx.fillStyle = '#3b2414';
      ctx.strokeStyle = '#7a5230';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-14, 4, 28, 18, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.roundRect(-10, 1, 20, 5, 2);
      ctx.fill();

      ctx.save();
      ctx.translate(0, 2);
      ctx.rotate(sw.active ? 0.58 : -0.58);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-2.5, -20, 5, 20);
      ctx.fillStyle = sw.active ? '#22c55e' : '#ef4444';
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, -21, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      const ledColor = sw.active ? '#4ade80' : '#f87171';
      ctx.fillStyle = ledColor;
      ctx.beginPath();
      ctx.arc(0, 13, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const nowT = performance.now() * 0.004;
    for (const h of level.hazards) drawTeaHazard(h, nowT);

    const allHBs = [...(level.heartBoxes || []), ...(level.extraHeartBoxes || [])];
    for (const hb of allHBs) {
      const by = hb.y - hb.bump * 8;
      ctx.save();
      ctx.fillStyle = hb.opened ? '#4b5563' : '#b45309';
      ctx.beginPath(); ctx.roundRect(hb.x, by, hb.w, hb.h, 6); ctx.fill();
      ctx.strokeStyle = hb.opened ? '#6b7280' : '#fbbf24'; ctx.lineWidth = 2.2; ctx.stroke();
      if (!hb.opened) {
        ctx.fillStyle = '#ff5d8f';
        const hcx = hb.x + hb.w / 2, hcy = by + hb.h / 2 + 1;
        ctx.beginPath();
        ctx.moveTo(hcx, hcy + 7);
        ctx.bezierCurveTo(hcx - 11, hcy - 1, hcx - 9, hcy - 9, hcx, hcy - 3);
        ctx.bezierCurveTo(hcx + 9, hcy - 9, hcx + 11, hcy - 1, hcx, hcy + 7);
        ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.font = 'bold 13px system-ui'; ctx.textAlign = 'center';
        ctx.fillText('✓', hb.x + hb.w / 2, by + hb.h / 2 + 5);
      }
      ctx.restore();
    }

    if (!DIFFICULTIES[currentDiff].disableMovers) for (const m of (level.movers || [])) {
      const bobY = (m.kind === 'bird' || m.kind === 'bat' || m.kind === 'drone') ? Math.sin(performance.now() * 0.007 + m.phase) * 8 : 0;
      const mx = m.x + m.w / 2, my = m.y + bobY + m.h / 2;
      ctx.save();
      if (m.stomped) ctx.globalAlpha = Math.max(0, 1 - (m.stompTimer || 0) / 0.35);
      ctx.translate(mx, my);
      ctx.scale(m.dir, m.stomped ? 0.55 : 1);
      if (m.kind === 'mouse') {
        // Schwanz (dezent geschwungen, vor dem Körper)
        ctx.strokeStyle = '#e5989b';
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-11, 4);
        ctx.quadraticCurveTo(
          -20,
          -2 + Math.sin(performance.now() * 0.014 + m.phase) * 4,
          -25,
          -5 + Math.cos(performance.now() * 0.014 + m.phase) * 3
        );
        ctx.stroke();

        // Körper
        ctx.fillStyle = '#7c8798';
        ctx.strokeStyle = '#2b3340';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.ellipse(0, 2, 13, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Ohr
        ctx.fillStyle = '#b8c2d1';
        ctx.beginPath(); ctx.arc(5, -5, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Auge + Glanzpunkt
        ctx.fillStyle = '#18181b';
        ctx.beginPath(); ctx.arc(7.5, -0.5, 2.0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(8.1, -1.2, 0.7, 0, Math.PI * 2); ctx.fill();

        // Nase
        ctx.fillStyle = '#fda4af';
        ctx.beginPath(); ctx.arc(13.5, 2, 2.2, 0, Math.PI * 2); ctx.fill();
      } else if (m.kind === 'drone') {
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.roundRect(-14, -6, 28, 16, 3); ctx.fill();
        ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.fillStyle = '#38bdf8';
        const propW = 8 + Math.sin(performance.now() * 0.06) * 3;
        ctx.fillRect(-14 - propW / 2, -11, propW, 2.5);
        ctx.fillRect(14 - propW / 2, -11, propW, 2.5);
      } else if (m.kind === 'bat') {
        const wing = Math.sin(performance.now() * 0.022 + m.phase) * 11;

        // Körper + Flügel mit klarer Kontur gegen dunkle Hintergründe
        ctx.fillStyle = '#3b2f4a';
        ctx.strokeStyle = '#e9d8fd';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, -4);
        ctx.quadraticCurveTo(-18, -15 + wing, -23, 4 + wing * 0.4);
        ctx.quadraticCurveTo(-11, 7, 0, 6);
        ctx.quadraticCurveTo(11, 7, 23, 4 + wing * 0.4);
        ctx.quadraticCurveTo(18, -15 + wing, 0, -4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Ohren
        ctx.fillStyle = '#4c3d61';
        ctx.beginPath();
        ctx.moveTo(-6, -3); ctx.lineTo(-9, -11); ctx.lineTo(-2, -6);
        ctx.moveTo(6, -3); ctx.lineTo(9, -11); ctx.lineTo(2, -6);
        ctx.closePath();
        ctx.fill();

        // Leuchtende Augen + Pupillen + kleine Zähnchen
        ctx.fillStyle = '#ffd166';
        ctx.beginPath();
        ctx.arc(-4.2, -1.5, 2.7, 0, Math.PI * 2);
        ctx.arc(4.2, -1.5, 2.7, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#18121e';
        ctx.beginPath();
        ctx.arc(-4.0, -1.5, 1.2, 0, Math.PI * 2);
        ctx.arc(4.0, -1.5, 1.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(-2.5, 3.2); ctx.lineTo(-1.2, 6.2); ctx.lineTo(0, 3.2);
        ctx.moveTo(0, 3.2); ctx.lineTo(1.2, 6.2); ctx.lineTo(2.5, 3.2);
        ctx.fill();
      } else {
        const wing = Math.sin(performance.now() * 0.018 + m.phase) * 9;
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath(); ctx.ellipse(0, 0, 15, 9, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath();
        ctx.moveTo(-4, -2); ctx.quadraticCurveTo(2, -14 + wing, 10, -2);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath(); ctx.moveTo(14, -2); ctx.lineTo(22, 1); ctx.lineTo(14, 4); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }

    if (level.candyBoost && !level.candyBoost.taken) {
      const cb = level.candyBoost;
      const cy = cb.y + Math.sin(performance.now() * 0.006) * 4;
      ctx.save();
      ctx.translate(cb.x, cy);
      ctx.strokeStyle = '#fff5f7'; ctx.lineWidth = 6.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-4, 12); ctx.lineTo(-4, -5); ctx.arc(3, -5, 7, Math.PI, 0, false); ctx.stroke();
      ctx.strokeStyle = '#e63946'; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
    }

    const tr = level.tree;
    if (treePulse > 0) {
      const pulseR = 54 + (1.35 - Math.min(1.35, treePulse)) * 42;
      const aura = ctx.createRadialGradient(tr.x + 34, tr.y + 56, 8, tr.x + 34, tr.y + 56, pulseR);
      aura.addColorStop(0, `rgba(255, 240, 175, ${0.52 * Math.min(1, treePulse)})`);
      aura.addColorStop(1, 'rgba(244, 201, 93, 0)');
      ctx.save(); ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(tr.x + 34, tr.y + 56, pulseR, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath(); ctx.ellipse(tr.x + 34, tr.y + tr.h + 1, 32, 6.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5c3c24';
    ctx.fillRect(tr.x + 26, tr.y + tr.h - 20, 16, 20);
    [
      { y: 18, w: 40, h: 36, c: '#278257' },
      { y: 38, w: 54, h: 40, c: '#1f6f4a' },
      { y: 60, w: 68, h: 42, c: '#18593b' }
    ].forEach(l => {
      ctx.fillStyle = l.c;
      ctx.beginPath();
      ctx.moveTo(tr.x + 34, tr.y + l.y - 16);
      ctx.lineTo(tr.x + 34 - l.w / 2, tr.y + l.y + l.h - 16);
      ctx.lineTo(tr.x + 34 + l.w / 2, tr.y + l.y + l.h - 16);
      ctx.closePath(); ctx.fill();
    });
    const starScale = 1 + Math.min(1, treePulse) * 0.35;
    ctx.save(); ctx.translate(tr.x + 34, tr.y + 2); ctx.scale(starScale, starScale);
    ctx.fillStyle = treePulse > 0.15 ? '#fff7c2' : '#f4c95d';
    ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill(); ctx.restore();

    const delivered = level.items.filter(it => it.status === 'delivered');
    delivered.forEach((it) => {
      const sp = getTargetSpotForItem(it, delivered);
      drawItemShape(it.kind, it.color, tr.x + sp.dx, tr.y + sp.dy, it.kind === 'gift' ? 0.85 : 0.68);
    });

    const bobT = Math.sin(performance.now() * 0.005) * 4;
    const starBob = performance.now() * 0.005;
    for (const st of levelStars) {
      if (st.taken) continue;
      const sy = st.y + Math.sin(starBob + st.phase) * 3.5;
      ctx.save();
      ctx.translate(st.x, sy);
      ctx.rotate(Math.sin(starBob * 0.6 + st.phase) * 0.18);
      const sg = ctx.createRadialGradient(0, 0, 2, 0, 0, 13);
      sg.addColorStop(0, 'rgba(255, 232, 122, 0.55)');
      sg.addColorStop(1, 'rgba(255, 210, 60, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd166';
      ctx.strokeStyle = '#fff7c2';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a1 = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        const a2 = a1 + Math.PI / 5;
        ctx.lineTo(Math.cos(a1) * 9, Math.sin(a1) * 9);
        ctx.lineTo(Math.cos(a2) * 4, Math.sin(a2) * 4);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    for (const it of level.items) {
      if (it.status === 'world') drawItemShape(it.kind, it.color, it.x, it.y + bobT, 1);
    }

    if (teaHitState) {
      for (const d of teaHitState.dropped) drawItemShape(d.kind, d.color, d.x, d.y, 0.85);
    }

    if (treeAnimState) {
      for (const entry of treeAnimState.animItems) {
        if (entry.done) continue;
        const rawT = Math.max(0, Math.min(1, (treeAnimState.timer - entry.delay) / 0.5));
        const ease = 1 - Math.pow(1 - rawT, 3);
        const arcY = -Math.sin(rawT * Math.PI) * 55;
        const ix = entry.startX + (entry.targetX - entry.startX) * ease;
        const iy = entry.startY + (entry.targetY - entry.startY) * ease + arcY;
        drawItemShape(entry.item.kind, entry.item.color, ix, iy, 0.72 + ease * 0.15);
      }
    }

    for (const cp of levelCheckpoints) {
      ctx.save();
      ctx.fillStyle = '#3b2416'; ctx.fillRect(cp.x - 7, cp.y + 42, 14, 5);
      ctx.fillStyle = '#5a3a22'; ctx.fillRect(cp.x - 3, cp.y, 6, 44);
      ctx.fillStyle = '#2b1912';
      ctx.beginPath(); ctx.moveTo(cp.x - 14, cp.y - 15); ctx.lineTo(cp.x, cp.y - 24); ctx.lineTo(cp.x + 14, cp.y - 15); ctx.closePath(); ctx.fill();
      ctx.fillStyle = cp.lit ? '#ffd166' : '#64748b';
      ctx.strokeStyle = cp.lit ? '#fff3c4' : '#334155'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(cp.x - 10, cp.y - 15, 20, 21, 5); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    const puBob = Math.sin(performance.now() * 0.005) * 4;
    for (const pu of levelPowerups) {
      if (pu.taken) continue;
      const py = pu.y + puBob;
      ctx.save();
      const col = pu.kind === 'shield' ? '#f4c95d' : (pu.kind === 'jump' ? '#6fe39c' : '#56c2ff');
      ctx.fillStyle = 'rgba(16, 32, 28, 0.9)'; ctx.strokeStyle = col; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(pu.x, py, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.font = '14px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(pu.kind === 'shield' ? '⭐' : (pu.kind === 'jump' ? '🍪' : '🧲'), pu.x, py + 1);
      ctx.restore();
    }

    drawPlayerShadow(player);
    if (activePowerups.shield > 0) {
      ctx.save();
      const scx = player.x + player.w / 2, scy = player.y + player.h / 2;
      ctx.strokeStyle = 'rgba(244, 201, 93, 0.85)'; ctx.fillStyle = 'rgba(244, 201, 93, 0.16)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(scx, scy, 28 + Math.sin(performance.now() * 0.01) * 2.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    if (respawnGraceTimer <= 0 || Math.floor(respawnGraceTimer * 12) % 2 === 0) {
      drawWichtel(player);
    }

    for (const pt of particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    ctx.restore();

    const vig = ctx.createRadialGradient(viewW / 2, WORLD_H / 2, viewW * 0.28, viewW / 2, WORLD_H / 2, viewW * 0.65);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0,0,0,0.42)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, viewW, WORLD_H);

    if (flashAlpha > 0) {
      ctx.fillStyle = `rgba(255, 180, 140, ${flashAlpha})`;
      ctx.fillRect(0, 0, viewW, WORLD_H);
    }

    drawFinaleCelebration(viewW);
    ctx.restore();
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    try {
      update(dt);
      draw();
    } catch (err) {
      showFatalError('Laufzeit: ' + err.message);
    }
    requestAnimationFrame(loop);
  }

  const railLeft = document.querySelector('.rail-left');
  const railRight = document.querySelector('.rail-right');
  const padMenuBtn = document.getElementById('padMenuBtn');
  const padOverlay = document.getElementById('padOverlay');
  const closePadBtn = document.getElementById('closePadBtn');
  const levelMenuBtn = document.getElementById('levelMenuBtn');
  const levelOverlay = document.getElementById('levelOverlay');
  const levelSelectGrid = document.getElementById('levelSelectGrid');
  const closeLevelBtn = document.getElementById('closeLevelBtn');

  function applyPadPos(pos) {
    const valid = ['top', 'mid', 'bottom'].includes(pos) ? pos : 'mid';
    if (railLeft) railLeft.setAttribute('data-pad-pos', valid);
    if (railRight) railRight.setAttribute('data-pad-pos', valid);
    document.querySelectorAll('.pad-pos-btn').forEach(btn => {
      btn.classList.toggle('selected', btn.dataset.padPos === valid);
    });
    try { localStorage.setItem('wichtel_pad_pos', valid); } catch (e) {}
  }

  let savedPadPos = 'mid';
  try { savedPadPos = localStorage.getItem('wichtel_pad_pos') || 'mid'; } catch (e) {}
  applyPadPos(savedPadPos);

  if (padMenuBtn && padOverlay) {
    padMenuBtn.addEventListener('click', () => padOverlay.classList.add('show'));
  }
  if (closePadBtn && padOverlay) {
    closePadBtn.addEventListener('click', () => padOverlay.classList.remove('show'));
  }
  document.querySelectorAll('.pad-pos-btn').forEach(btn => {
    btn.addEventListener('click', () => applyPadPos(btn.dataset.padPos));
  });

  if (levelMenuBtn && levelOverlay && levelSelectGrid) {
    levelSelectGrid.innerHTML = '';
    LEVELS.forEach((lvl, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'diff-btn';
      btn.textContent = lvl.name;
      btn.style.minWidth = '210px';
      btn.addEventListener('click', () => {
        levelOverlay.classList.remove('show');
        won = false;
        lost = false;
        lives = MAX_LIVES;
        finaleCelebration = null;
        transitionState = null;
        if (levelClearOverlay) levelClearOverlay.classList.remove('show');
        winOverlay.classList.remove('show');
        loseOverlay.classList.remove('show');
        startOverlay.classList.remove('show');
        gameStarted = true;
        loadLevel(idx);
        syncRunLockUI();
      });
      levelSelectGrid.appendChild(btn);
    });
    levelMenuBtn.addEventListener('click', () => levelOverlay.classList.add('show'));
  }
  if (closeLevelBtn && levelOverlay) {
    closeLevelBtn.addEventListener('click', () => levelOverlay.classList.remove('show'));
  }

  renderHighScores(loadHighScores());

  const verTag = document.getElementById('verTag');
  if (verTag) verTag.textContent = `v41 · ${LEVELS.length} Level geladen`;

  loadLevel(0);
  syncRunLockUI();
  requestAnimationFrame(loop);
})();
