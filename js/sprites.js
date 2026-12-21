(() => {
  function drawMover(ctx, m, nowMs) {
    const bobY = (m.kind === 'bird' || m.kind === 'bat' || m.kind === 'drone')
      ? Math.sin(nowMs * 0.007 + m.phase) * 8
      : 0;
    const mx = m.x + m.w / 2;
    const my = m.y + bobY + m.h / 2;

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
        -2 + Math.sin(nowMs * 0.014 + m.phase) * 4,
        -25,
        -5 + Math.cos(nowMs * 0.014 + m.phase) * 3
      );
      ctx.stroke();

      // Körper
      ctx.fillStyle = '#7c8798';
      ctx.strokeStyle = '#2b3340';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(0, 2, 13, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Ohr
      ctx.fillStyle = '#b8c2d1';
      ctx.beginPath();
      ctx.arc(5, -5, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Auge + Glanzpunkt
      ctx.fillStyle = '#18181b';
      ctx.beginPath();
      ctx.arc(7.5, -0.5, 2.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(8.1, -1.2, 0.7, 0, Math.PI * 2);
      ctx.fill();

      // Nase
      ctx.fillStyle = '#fda4af';
      ctx.beginPath();
      ctx.arc(13.5, 2, 2.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (m.kind === 'drone') {
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(-14, -6, 28, 16, 3);
      ctx.fill();
      ctx.stroke();

      // Roter Rand-Akzent
      ctx.strokeStyle = '#e11d48';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.roundRect(-11.5, -3.5, 23, 11, 2);
      ctx.stroke();

      // Propeller
      ctx.fillStyle = '#38bdf8';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      const propW = 8 + Math.sin(nowMs * 0.06) * 3;
      ctx.fillRect(-14 - propW / 2, -11, propW, 2.6);
      ctx.fillRect(14 - propW / 2, -11, propW, 2.6);
      ctx.strokeRect(-14 - propW / 2, -11, propW, 2.6);
      ctx.strokeRect(14 - propW / 2, -11, propW, 2.6);
    } else if (m.kind === 'bat') {
      const wing = Math.sin(nowMs * 0.022 + m.phase) * 11;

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
      // Eule (bird) mit dunkler Kontur für gute Lesbarkeit vor Schnee/Aurora
      const wing = Math.sin(nowMs * 0.018 + m.phase) * 9;
      ctx.fillStyle = '#e2e8f0';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, 15, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Flügel
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.moveTo(-4, -2);
      ctx.quadraticCurveTo(2, -14 + wing, 10, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Auge
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(9, -2.5, 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Schnabel
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(14, -2);
      ctx.lineTo(22, 1);
      ctx.lineTo(14, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  window.WichtelSprites = { drawMover };
})();
