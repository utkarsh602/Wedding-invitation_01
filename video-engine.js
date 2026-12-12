/* ==========================================================================
   ShubhInvite — Cinematic 9:16 Animated Wedding Video Studio Engine
   - Real-time 4-Scene Choreographed 720x1280 Animation (16 seconds @ 30fps)
   - 5 Animation Presets: Palace Gate, Rotating Gold Mandala, Fairy-Light Glow,
     Watercolor Drift & Rose-Gold Foil Sweep
   - Built-in Web Audio Festive Raga Synth OR Custom MP3 Upload muxed into video!
   ========================================================================== */

window.ShubhVideoEngine = (function () {
  var VW = 720;
  var VH = 1280;
  var DURATION_MS = 20000; // 4 Scenes x 4 seconds

  function easeOutCubic(t) {
    t = Math.max(0, Math.min(1, t));
    return 1 - Math.pow(1 - t, 3);
  }

  function easeInOutQuad(t) {
    t = Math.max(0, Math.min(1, t));
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function clamp01(v) { return Math.max(0, Math.min(1, v)); }

  function resolveAnimStyle(theme, data) {
    if (data.videoAnimStyle && data.videoAnimStyle !== "auto") return data.videoAnimStyle;
    return theme.anim || "palace-gate";
  }

  /* Ambient Particles per Animation Style */
  function drawAnimatedParticles(ctx, style, theme, sec) {
    ctx.save();
    if (style === "watercolor-drift") {
      // Gentle drifting botanical leaves + flying doves
      for (var i = 0; i < 10; i++) {
        var x = ((i * 113 + sec * 26) % (VW + 80)) - 40;
        var y = ((i * 179 + sec * 38) % (VH + 80)) - 40;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(sec * 0.6 + i);
        ctx.fillStyle = i % 2 === 0 ? theme.accent : "#FFFFFF";
        ctx.globalAlpha = 0.42;
        ctx.beginPath(); ctx.ellipse(0, 0, 11, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      // Flying watercolor doves
      for (var d = 0; d < 2; d++) {
        var dx = ((sec * 52 + d * 360) % (VW + 120)) - 60;
        var dy = 220 + d * 190 + Math.sin(sec * 3 + d) * 18;
        var flap = Math.sin(sec * 8 + d * 2) * 10;
        ctx.strokeStyle = theme.accentLight || theme.accent;
        ctx.lineWidth = 2.6; ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.moveTo(dx - 18, dy + flap);
        ctx.quadraticCurveTo(dx - 6, dy - 12, dx, dy);
        ctx.quadraticCurveTo(dx + 6, dy - 12, dx + 18, dy + flap);
        ctx.stroke();
      }
    } else if (style === "fairylight-glow") {
      // Glowing floating warm bokeh orbs + blush petals
      for (var b = 0; b < 18; b++) {
        var bx = (b * 89 + Math.sin(sec + b) * 32 + VW) % VW;
        var by = (VH - ((b * 137 + sec * 44) % (VH + 80)));
        var br = 8 + (b % 4) * 7;
        var pulse = 0.4 + 0.4 * Math.sin(sec * 3.5 + b);
        var rg = ctx.createRadialGradient(bx, by, 1, bx, by, br);
        rg.addColorStop(0, "rgba(255,250,220," + pulse + ")");
        rg.addColorStop(1, "rgba(255,220,170,0)");
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
      }
    } else if (style === "vintage-foil") {
      // Shimmering diagonal rose-gold foil light sweep + gold dust
      var sweepX = ((sec * 240) % (VW * 2.2)) - VW * 0.6;
      var sg = ctx.createLinearGradient(sweepX - 120, 0, sweepX + 120, VH * 0.5);
      sg.addColorStop(0, "rgba(245,217,184,0)");
      sg.addColorStop(0.5, "rgba(245,217,184,0.14)");
      sg.addColorStop(1, "rgba(245,217,184,0)");
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, VW, VH);

      for (var s = 0; s < 16; s++) {
        var sx = (s * 97 + sec * 18) % VW;
        var sy = VH - ((s * 143 + sec * 32) % VH);
        ctx.fillStyle = theme.accentLight || "#F5D9B8";
        ctx.globalAlpha = 0.35 + 0.45 * Math.abs(Math.sin(sec * 3 + s));
        ctx.beginPath(); ctx.arc(sx, sy, 2.5 + (s % 2), 0, Math.PI * 2); ctx.fill();
      }
    } else {
      // Royal Gold Sparkles & Falling Crimson/Gold Rose Petals
      for (var p = 0; p < 20; p++) {
        var px = (p * 73 + Math.sin(sec * 1.4 + p) * 28 + VW) % VW;
        var py = (p * 117 + sec * (36 + (p % 3) * 14)) % (VH + 40) - 20;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(sec * 1.2 + p);
        if (p % 3 === 0) {
          ctx.fillStyle = "#D44B5A";
          ctx.globalAlpha = 0.5;
          ctx.beginPath(); ctx.ellipse(0, 0, 8, 4.5, 0, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.fillStyle = theme.accentLight || "#F6E0A5";
          ctx.globalAlpha = 0.35 + 0.5 * Math.abs(Math.sin(sec * 4 + p));
          ctx.beginPath(); ctx.arc(0, 0, 2.5 + (p % 2), 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    }
    ctx.restore();
  }

  /* Draw Double Palace Gate Doors Swing/Slide Animation */
  function drawPalaceGateDoors(ctx, theme, openProgress, initials) {
    if (openProgress >= 0.99) return;
    var slide = easeInOutQuad(openProgress) * (VW * 0.54);
    var doorAlpha = 1 - Math.max(0, (openProgress - 0.72) / 0.28);

    ctx.save();
    ctx.globalAlpha = doorAlpha;
    // Left Door
    ctx.fillStyle = theme.isDarkCover ? theme.bg2 : "#4A0E1C";
    ctx.fillRect(-slide, 0, VW / 2, VH);
    ctx.strokeStyle = theme.accent; ctx.lineWidth = 4;
    ctx.strokeRect(20 - slide, 24, VW / 2 - 34, VH - 48);
    // Right Door
    ctx.fillRect(VW / 2 + slide, 0, VW / 2, VH);
    ctx.strokeRect(VW / 2 + 14 + slide, 24, VW / 2 - 34, VH - 48);

    // Filigree Arch Hint on Doors
    ctx.lineWidth = 2.5; ctx.globalAlpha = doorAlpha * 0.65;
    ctx.beginPath(); ctx.arc(VW / 2 - slide, VH / 2, 160, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(VW / 2 + slide, VH / 2, 160, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();

    // Wax Monogram Seal dissolves smoothly as gates part
    var sealAlpha = clamp01(1 - openProgress * 2.4);
    if (sealAlpha > 0.01) {
      ctx.globalAlpha = sealAlpha;
      var scale = 1 + openProgress * 0.4;
      ctx.save();
      ctx.translate(VW / 2, VH / 2);
      ctx.scale(scale, scale);
      var grad = ctx.createLinearGradient(-85, -85, 85, 85);
      grad.addColorStop(0, "#B68B32"); grad.addColorStop(0.5, "#F6E0A5"); grad.addColorStop(1, "#9B7527");
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(0, 0, 88, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = theme.isDarkCover ? theme.bg1 : "#5A1224";
      ctx.beginPath(); ctx.arc(0, 0, 74, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#F6E0A5"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#F6E0A5";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = '700 44px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(initials, 0, -4);
      ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText("ROYAL INVITATION", 0, 34);
      ctx.restore();
    }
    ctx.restore();
  }

  /* Render Any Single Frame at Timestamp elapsedMs (0..16000) */
  function drawVideoFrame(ctx, elapsedMs, theme, data, imgObj) {
    var sec = elapsedMs / 1000;
    var style = resolveAnimStyle(theme, data);
    var sceneIdx = Math.min(3, Math.floor(elapsedMs / 4000));
    var sceneT = (elapsedMs % 4000) / 4000;
    var cx = VW / 2;

    var displayFont = ShubhPdfEngine.getCanvasFont(theme.font);
    var sansFont = '"Plus Jakarta Sans", Arial, sans-serif';
    var serifFont = '"Cormorant Garamond", Georgia, serif';

    // Scene Background
    var isDark = sceneIdx === 2 ? theme.isDarkInner : (sceneIdx === 3 ? theme.isDarkRsvp : theme.isDarkCover);
    var bg1 = sceneIdx === 2 ? theme.innerBg : (sceneIdx === 3 ? theme.rsvpBg : theme.bg1);
    var bg2 = sceneIdx === 2 ? theme.innerBg : (sceneIdx === 3 ? theme.rsvpBg : theme.bg2);
    var grad = ctx.createLinearGradient(0, 0, VW * 0.7, VH);
    grad.addColorStop(0, bg1); grad.addColorStop(1, bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VW, VH);

    var ink = isDark ? theme.inkLight : theme.inkDark;
    var titleCol = isDark ? theme.accentLight : theme.inkDark;
    var accentCol = isDark ? theme.accentLight : theme.accent;
    var initials = (data.brideName || "A")[0] + " & " + (data.groomName || "V")[0];

    // Draw Ornate Animated Theme Frame
    ShubhPdfEngine.drawCanvasFrame(ctx, theme, isDark, VW, VH, sec);

    // Extra Rotating Mandala Backdrop for mandala-spin style
    if (style === "mandala-spin" && theme.frame !== "mandala_navy") {
      ctx.save();
      ctx.globalAlpha = 0.24;
      ShubhPdfEngine.drawCanvasMandala(ctx, cx, VH * 0.5, 290, theme.accent, sec * 0.22);
      ctx.restore();
    }

    // Scene Fade Envelope
    var sceneAlpha = sceneT < 0.1 ? sceneT / 0.1 : (sceneT > 0.9 ? (1 - sceneT) / 0.1 : 1);
    if (sceneIdx === 0) sceneAlpha = 1; // Gate covers Scene 1 entry

    ctx.save();
    ctx.globalAlpha = clamp01(sceneAlpha);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    if (sceneIdx === 0) {
      // ==================== SCENE 1: ROYAL ENTRANCE & MONOGRAM ====================
      var reveal = easeOutCubic(clamp01((sceneT - 0.22) / 0.55));
      var blessing = (data.blessing && data.blessing !== window.SHUBH_DEFAULT_DATA.blessing) ? data.blessing : theme.blessing;

      ctx.save();
      ctx.globalAlpha = reveal;
      ctx.fillStyle = accentCol;
      ctx.font = "600 22px " + serifFont;
      ShubhPdfEngine.drawWrappedText(ctx, blessing, cx, 360 - (1 - reveal) * 24, 540, 30);

      // Glowing Monogram Medallion
      var sc = 0.72 + 0.28 * reveal;
      ctx.save();
      ctx.translate(cx, 575);
      ctx.scale(sc, sc);
      ctx.strokeStyle = theme.accent; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, 0, 108, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 1.6; ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.arc(0, 0, 94, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = titleCol;
      ctx.font = "700 66px " + serifFont;
      ctx.fillText(initials, 0, 4);
      ctx.restore();

      ctx.fillStyle = ink; ctx.font = "600 18px " + sansFont;
      ctx.fillText("WEDDING INVITATION", cx, 750 + (1 - reveal) * 18);

      ctx.fillStyle = titleCol; ctx.font = "700 44px " + displayFont;
      ctx.fillText(data.brideName + " & " + data.groomName, cx, 825 + (1 - reveal) * 22);

      ctx.fillStyle = accentCol; ctx.font = "700 20px " + sansFont;
      ctx.fillText(data.hashtag, cx, 900);
      ctx.restore();

      // Palace Gate Doors open during 0.08..0.52 of Scene 1
      if (style === "palace-gate") {
        var gateOpenP = clamp01((sceneT - 0.06) / 0.46);
        drawPalaceGateDoors(ctx, theme, gateOpenP, initials);
      }

    } else if (sceneIdx === 1) {
      // ==================== SCENE 2: COUPLE PORTRAIT + NAMES + DATE ====================
      var p1 = easeOutCubic(clamp01(sceneT / 0.35));
      var p2 = easeOutCubic(clamp01((sceneT - 0.18) / 0.35));
      var p3 = easeOutCubic(clamp01((sceneT - 0.38) / 0.32));

      var yStart = theme.frame === "mandala_navy" ? 290 : 210;
      if (imgObj) {
        var bw = 220, bh = 264;
        var x = cx - bw / 2, y = yStart;
        ctx.save();
        ctx.translate(cx, y + bh / 2);
        ctx.scale(0.84 + 0.16 * p1, 0.84 + 0.16 * p1);
        ctx.translate(-cx, -(y + bh / 2));
        ctx.globalAlpha = p1 * sceneAlpha;

        var shape = data.photoShape || "arch";
        ctx.beginPath();
        if (shape === "circle") ctx.arc(cx, y + bh / 2, bw / 2, 0, Math.PI * 2);
        else if (shape === "oval") ctx.ellipse(cx, y + bh / 2, bw / 2, bh / 2, 0, 0, Math.PI * 2);
        else if (shape === "square") ShubhPdfEngine.drawRoundRect(ctx, x, y, bw, bh, 26);
        else {
          var r = bw / 2;
          ctx.moveTo(x, y + bh - 14); ctx.lineTo(x, y + r); ctx.arc(cx, y + r, r, Math.PI, 0, false);
          ctx.lineTo(x + bw, y + bh - 14); ctx.quadraticCurveTo(x + bw, y + bh, x + bw - 14, y + bh);
          ctx.lineTo(x + 14, y + bh); ctx.quadraticCurveTo(x, y + bh, x, y + bh - 14);
        }
        ctx.closePath();
        ctx.save(); ctx.clip();
        var iw = imgObj.naturalWidth || 400, ih = imgObj.naturalHeight || 480;
        var sc = Math.max(bw / iw, bh / ih) * ((data.photoZoom || 100) / 100);
        var dw = iw * sc, dh = ih * sc;
        var posY = (data.photoPosY !== undefined ? data.photoPosY : 35) / 100;
        ctx.drawImage(imgObj, x + (bw - dw) / 2, y + (bh - dh) * posY, dw, dh);
        ctx.restore();
        ctx.strokeStyle = theme.accent; ctx.lineWidth = 6; ctx.stroke();
        ctx.restore();
        yStart += bh + 44;
      } else {
        yStart += 60;
      }

      // Host + Invite Line
      ctx.globalAlpha = p2 * sceneAlpha;
      ctx.fillStyle = ink; ctx.font = "600 16px " + sansFont;
      yStart = ShubhPdfEngine.drawWrappedText(ctx, data.hostLine.toUpperCase(), cx, yStart, 540, 24) + 14;
      ctx.fillStyle = accentCol; ctx.font = "italic 25px " + serifFont;
      ctx.fillText(data.inviteLine, cx, yStart); yStart += 62;

      // Kinetic Sliding Couple Names
      var nSize = theme.font === "script" ? 76 : 56;
      ctx.fillStyle = titleCol; ctx.font = "700 " + nSize + "px " + displayFont;
      ctx.fillText(data.brideName, cx - (1 - p2) * 80, yStart); yStart += 54;
      ctx.fillStyle = theme.accent; ctx.font = "italic 40px " + serifFont;
      ctx.fillText("&", cx, yStart); yStart += 54;
      ctx.fillStyle = titleCol; ctx.font = "700 " + nSize + "px " + displayFont;
      ctx.fillText(data.groomName, cx + (1 - p2) * 80, yStart);

      // Expanding Date Ribbon
      var ribY = VH - 285;
      var lineW = 220 * p3;
      ctx.globalAlpha = p3 * sceneAlpha;
      ctx.strokeStyle = theme.accent; ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - lineW, ribY - 40); ctx.lineTo(cx + lineW, ribY - 40);
      ctx.moveTo(cx - lineW, ribY + 44); ctx.lineTo(cx + lineW, ribY + 44);
      ctx.stroke();

      ctx.fillStyle = titleCol; ctx.font = "700 26px " + displayFont;
      ctx.fillText(data.weddingDate, cx, ribY - 6);
      ctx.fillStyle = ink; ctx.font = "600 17px " + sansFont;
      ctx.fillText(data.weddingTime.toUpperCase(), cx, ribY + 22);
      ctx.fillStyle = titleCol; ctx.font = "700 24px " + serifFont;
      ctx.fillText(data.venueName, cx, VH - 185);
      ctx.fillStyle = ink; ctx.font = "500 16px " + sansFont;
      ShubhPdfEngine.drawWrappedText(ctx, data.venueAddress, cx, VH - 150, 520, 22);

    } else if (sceneIdx === 2) {
      // ==================== SCENE 3: STAGGERED CEREMONY SCHEDULE ====================
      ctx.fillStyle = accentCol; ctx.font = "700 17px " + sansFont;
      ctx.fillText("CELEBRATION SCHEDULE", cx, 165);
      ctx.fillStyle = titleCol; ctx.font = "700 46px " + displayFont;
      ctx.fillText("Wedding Festivities", cx, 222);

      var cardFill = isDark ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.88)";
      var cardStroke = isDark ? "rgba(255,255,255,0.24)" : "rgba(197,155,67,0.45)";
      var sy = 295;

      data.events.slice(0, 4).forEach(function (ev, idx) {
        var ep = easeOutCubic(clamp01((sceneT - idx * 0.14) / 0.34));
        var offsetX = (idx % 2 === 0 ? -1 : 1) * (1 - ep) * 90;
        var x = 88 + offsetX, w = VW - 176, h = 175;

        ctx.save();
        ctx.globalAlpha = ep * sceneAlpha;
        ShubhPdfEngine.drawRoundRect(ctx, x, sy, w, h, 16);
        ctx.fillStyle = cardFill; ctx.fill();
        ctx.strokeStyle = cardStroke; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = theme.accent; ctx.fillRect(x, sy + 12, 8, h - 24);

        ctx.textAlign = "left";
        ctx.fillStyle = titleCol; ctx.font = "700 28px " + serifFont;
        ctx.fillText(ev.name, x + 26, sy + 44);
        ctx.textAlign = "right";
        ctx.fillStyle = accentCol; ctx.font = "700 16px " + sansFont;
        ctx.fillText(ev.date + " • " + ev.time, x + w - 22, sy + 44);
        ctx.textAlign = "left";
        ctx.fillStyle = ink; ctx.font = "500 18px " + sansFont;
        ctx.fillText(ev.venue, x + 26, sy + 94);
        if (ev.attire) {
          ctx.fillStyle = accentCol; ctx.font = "italic 19px " + serifFont;
          ctx.fillText("Dress Code: " + ev.attire, x + 26, sy + 136);
        }
        ctx.restore();
        sy += 198;
      });

      ctx.fillStyle = accentCol; ctx.font = "700 17px " + sansFont;
      ctx.fillText("DRESS CODE: " + data.dressCode.toUpperCase(), cx, VH - 140);

    } else {
      // ==================== SCENE 4: FAMILIES, VENUE & RSVP FINALE ====================
      var f1 = easeOutCubic(clamp01(sceneT / 0.3));
      var f2 = easeOutCubic(clamp01((sceneT - 0.15) / 0.3));
      var f3 = easeOutCubic(clamp01((sceneT - 0.3) / 0.32));

      ctx.fillStyle = accentCol; ctx.font = "700 17px " + sansFont;
      ctx.fillText("WITH LOVE & BLESSINGS", cx, 175);
      ctx.fillStyle = titleCol; ctx.font = "700 42px " + displayFont;
      ctx.fillText(data.rsvpTitle, cx, 232);

      var blocks = [
        { p: f1, t: data.brideName + " " + data.brideSurname, lines: [data.brideParents] },
        { p: f2, t: data.groomName + " " + data.groomSurname, lines: [data.groomParents] },
        { p: f3, t: "Venue & RSVP", lines: [data.venueName, data.venueAddress, data.rsvpPhone] }
      ];
      var cFill = isDark ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.88)";
      var cStroke = isDark ? "rgba(255,255,255,0.24)" : "rgba(197,155,67,0.45)";
      var by = 310;

      blocks.forEach(function (b, idx) {
        var h = idx === 2 ? 235 : 168, x = 86, w = VW - 172;
        ctx.save();
        ctx.globalAlpha = b.p * sceneAlpha;
        var slideY = (1 - b.p) * 28;
        ShubhPdfEngine.drawRoundRect(ctx, x, by + slideY, w, h, 18);
        ctx.fillStyle = cFill; ctx.fill();
        ctx.strokeStyle = cStroke; ctx.lineWidth = 2; ctx.stroke();

        ctx.fillStyle = accentCol; ctx.font = "700 28px " + serifFont;
        ctx.fillText(b.t, cx, by + slideY + 48);
        ctx.fillStyle = ink; ctx.font = "500 18px " + sansFont;
        var ly = by + slideY + 95;
        b.lines.forEach(function (ln) { ly = ShubhPdfEngine.drawWrappedText(ctx, ln, cx, ly, w - 50, 26) + 8; });
        ctx.restore();
        by += h + 30;
      });

      ctx.globalAlpha = f3 * sceneAlpha;
      ctx.fillStyle = ink; ctx.font = "500 18px " + sansFont;
      ShubhPdfEngine.drawWrappedText(ctx, data.rsvpNote, cx, VH - 230, 520, 26);

      ShubhPdfEngine.drawRoundRect(ctx, cx - 175, VH - 160, 350, 56, 28);
      ctx.strokeStyle = theme.accent; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = titleCol; ctx.font = "700 22px " + sansFont;
      ctx.fillText(data.hashtag, cx, VH - 132);
    }

    ctx.restore();

    // Floating Ambient Particles Layer
    drawAnimatedParticles(ctx, style, theme, sec);
  }

  /* ========================================================================
     WEB AUDIO FESTIVE INDIAN RAGA SYNTHESIZER (Works Live + In Video Export!)
     ======================================================================== */
  function createFestiveAudioTrack(audioCtx, destNode, durationSec) {
    // Raga Bhupali / Pentatonic Festive Notes (C4, D4, E4, G4, A4, C5, D5, E5)
    var scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
    var pattern = [0, 2, 3, 5, 4, 3, 2, 3, 5, 7, 5, 4, 3, 2, 0, 2];
    var stoppers = [];

    // Warm Tanpura Drone (Sa + Pa)
    [130.81, 196.0].forEach(function (freq) {
      var osc = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.001, audioCtx.currentTime);
      g.gain.linearRampToValueAtTime(0.035, audioCtx.currentTime + 1.2);
      g.gain.setValueAtTime(0.035, audioCtx.currentTime + Math.max(1.3, durationSec - 1.2));
      g.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + durationSec);
      osc.connect(g);
      g.connect(destNode);
      osc.start();
      osc.stop(audioCtx.currentTime + durationSec + 0.1);
      stoppers.push(osc);
    });

    // Scheduled Sitar / Bell Chime Melody
    var step = 0.72;
    for (var t = 0.25, i = 0; t < durationSec - 0.6; t += step, i++) {
      var osc = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = scale[pattern[i % pattern.length]];
      var start = audioCtx.currentTime + t;
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(0.09, start + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0008, start + 1.15);
      osc.connect(g);
      g.connect(destNode);
      osc.start(start);
      osc.stop(start + 1.2);
      stoppers.push(osc);
    }

    return function stopAll() {
      stoppers.forEach(function (o) { try { o.stop(); } catch (e) {} });
    };
  }

  /* Live Interactive Preview Controller */
  function createPreviewPlayer(canvas, callbacks) {
    canvas.width = VW;
    canvas.height = VH;
    var ctx = canvas.getContext("2d");
    var rafId = null;
    var playing = false;
    var elapsed = 0;
    var lastTs = 0;
    var currTheme = null;
    var currData = null;
    var currImg = null;

    function tick(now) {
      if (!playing) return;
      if (!lastTs) lastTs = now;
      elapsed = (elapsed + (now - lastTs)) % DURATION_MS;
      lastTs = now;
      if (currTheme && currData) {
        drawVideoFrame(ctx, elapsed, currTheme, currData, currImg);
      }
      if (callbacks && callbacks.onTick) {
        callbacks.onTick(elapsed, DURATION_MS, Math.min(3, Math.floor(elapsed / 4000)));
      }
      rafId = requestAnimationFrame(tick);
    }

    return {
      update: async function (theme, data) {
        currTheme = theme;
        currData = data;
        currImg = await ShubhPdfEngine.loadImageAsync(data.photoDataUrl);
        drawVideoFrame(ctx, elapsed, currTheme, currData, currImg);
      },
      play: function () {
        if (playing) return;
        playing = true;
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      },
      pause: function () {
        playing = false;
        if (rafId) cancelAnimationFrame(rafId);
      },
      replay: function () {
        elapsed = 0;
        lastTs = 0;
        if (!playing) {
          playing = true;
          rafId = requestAnimationFrame(tick);
        }
      },
      seek: function (pct) {
        elapsed = clamp01(pct) * DURATION_MS;
        if (currTheme && currData) drawVideoFrame(ctx, elapsed, currTheme, currData, currImg);
      },
      isPlaying: function () { return playing; }
    };
  }

  /* Record & Export Full 16-Second 9:16 Animated Video with Synced Music! */
  async function exportAnimatedVideo(theme, data, customAudioFile, onProgress) {
    if (typeof MediaRecorder === "undefined") {
      throw new Error("MediaRecorder is not supported in this browser.");
    }
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    var imgObj = await ShubhPdfEngine.loadImageAsync(data.photoDataUrl);

    var recCanvas = document.createElement("canvas");
    recCanvas.width = VW;
    recCanvas.height = VH;
    var ctx = recCanvas.getContext("2d");

    var videoStream = recCanvas.captureStream(30);
    var combinedTracks = videoStream.getVideoTracks().slice();

    // Setup Audio Muxing (Festive Web Audio Synth OR Uploaded MP3)
    var audioCtx = null;
    var stopSynth = null;
    var audioEl = null;
    var musicMode = data.videoMusicMode || "festive";

    try {
      if (musicMode !== "mute" && (window.AudioContext || window.webkitAudioContext)) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === "suspended") await audioCtx.resume();
        var dest = audioCtx.createMediaStreamDestination();

        if (musicMode === "custom" && customAudioFile) {
          var arrBuf = await customAudioFile.arrayBuffer();
          var decoded = await audioCtx.decodeAudioData(arrBuf);
          var srcNode = audioCtx.createBufferSource();
          srcNode.buffer = decoded;
          srcNode.loop = true;
          srcNode.connect(dest);
          srcNode.start(0);
          stopSynth = function () { try { srcNode.stop(); } catch (e) {} };
        } else {
          stopSynth = createFestiveAudioTrack(audioCtx, dest, DURATION_MS / 1000);
        }
        dest.stream.getAudioTracks().forEach(function (tr) { combinedTracks.push(tr); });
      }
    } catch (audioErr) {
      console.warn("Audio mux skipped:", audioErr);
    }

    var finalStream = new MediaStream(combinedTracks);
    var mimeTypes = [
      "video/mp4;codecs=avc1,mp4a.40.2",
      "video/mp4",
      "video/webm;codecs=vp9,opus",
      "video/webm;codecs=vp8,opus",
      "video/webm"
    ];
    var chosenMime = "";
    for (var m = 0; m < mimeTypes.length; m++) {
      if (MediaRecorder.isTypeSupported(mimeTypes[m])) { chosenMime = mimeTypes[m]; break; }
    }

    var recOpts = chosenMime ? { mimeType: chosenMime, videoBitsPerSecond: 4000000 } : { videoBitsPerSecond: 4000000 };
    var recorder = new MediaRecorder(finalStream, recOpts);
    var chunks = [];
    recorder.ondataavailable = function (e) { if (e.data && e.data.size > 0) chunks.push(e.data); };

    return new Promise(function (resolve, reject) {
      recorder.onstop = function () {
        if (stopSynth) stopSynth();
        if (audioCtx) { try { audioCtx.close(); } catch (e) {} }
        var ext = chosenMime.indexOf("mp4") !== -1 ? "mp4" : "webm";
        var blob = new Blob(chunks, { type: chosenMime || "video/webm" });
        var fname = (data.brideName + "-Weds-" + data.groomName + "-" + theme.slug + "-Animated." + ext).replace(/[^a-zA-Z0-9._-]/g, "-");
        ShubhPdfEngine.triggerDownload(blob, fname);
        resolve(fname);
      };
      recorder.onerror = function (err) {
        if (stopSynth) stopSynth();
        reject(err);
      };

      recorder.start();
      var startTs = performance.now();

      function step(now) {
        var elapsed = now - startTs;
        var pct = Math.min(100, Math.round((elapsed / DURATION_MS) * 100));
        if (onProgress) onProgress(pct);
        drawVideoFrame(ctx, Math.min(elapsed, DURATION_MS - 1), theme, data, imgObj);
        if (elapsed < DURATION_MS) {
          requestAnimationFrame(step);
        } else {
          recorder.stop();
        }
      }
      requestAnimationFrame(step);
    });
  }

  return {
    createPreviewPlayer: createPreviewPlayer,
    exportAnimatedVideo: exportAnimatedVideo,
    DURATION_MS: DURATION_MS
  };
})();
