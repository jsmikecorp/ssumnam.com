/* ssumnam.com 9:16 스토리 카드 + 인스타 공유 공통 모듈. 카드는 브라우저 안에서만 만들며 입력값을 전송하지 않는다. */
(function () {
  'use strict';
  var FONT = '"Pretendard","Noto Sans KR",-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif';

  function wrapLines(ctx, text, maxWidth) {
    var words = String(text || '').split(/\s+/).filter(Boolean);
    var lines = [], cur = '';
    words.forEach(function (w) {
      var t = cur ? cur + ' ' + w : w;
      if (ctx.measureText(t).width <= maxWidth) { cur = t; return; }
      if (cur) lines.push(cur);
      // very long single token: split by characters
      while (ctx.measureText(w).width > maxWidth && w.length > 1) {
        var k = w.length;
        while (k > 1 && ctx.measureText(w.slice(0, k)).width > maxWidth) k--;
        lines.push(w.slice(0, k));
        w = w.slice(k);
      }
      cur = w;
    });
    if (cur) lines.push(cur);
    return lines;
  }

  /* spec: { kicker, title, subtitle, highlight, lines:[], note, footer, theme:'mint'|'rose' } */
  function drawStoryCard(spec) {
    var W = 1080, H = 1920;
    var c = document.createElement('canvas');
    c.width = W; c.height = H;
    var ctx = c.getContext('2d');
    var rose = spec.theme === 'rose';
    var g = ctx.createLinearGradient(0, 0, W, H);
    if (rose) { g.addColorStop(0, '#1a070b'); g.addColorStop(0.55, '#3b0f16'); g.addColorStop(1, '#4a1218'); }
    else { g.addColorStop(0, '#0b0d17'); g.addColorStop(0.55, '#131a2e'); g.addColorStop(1, '#1d1530'); }
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    var glow = ctx.createRadialGradient(820, 360, 20, 820, 360, 520);
    glow.addColorStop(0, rose ? 'rgba(251,113,133,.28)' : 'rgba(94,234,212,.22)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
    var glow2 = ctx.createRadialGradient(240, 1560, 20, 240, 1560, 520);
    glow2.addColorStop(0, 'rgba(244,114,182,.20)');
    glow2.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow2; ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = rose ? 'rgba(254,202,202,.55)' : 'rgba(94,234,212,.45)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(56, 56, W - 112, H - 112, 48); else ctx.rect(56, 56, W - 112, H - 112);
    ctx.stroke();

    ctx.textAlign = 'center';
    var accent = rose ? '#fecaca' : '#5eead4';
    ctx.fillStyle = accent;
    ctx.font = '800 36px ' + FONT;
    ctx.fillText(spec.kicker || 'SSUMNAM', W / 2, 250);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 76px ' + FONT;
    var titleLines = wrapLines(ctx, spec.title || '', 860).slice(0, 2);
    var y = 380;
    titleLines.forEach(function (l) { ctx.fillText(l, W / 2, y); y += 96; });

    if (spec.subtitle) {
      ctx.fillStyle = rose ? '#fecdd3' : '#cbd5e1';
      ctx.font = '700 42px ' + FONT;
      wrapLines(ctx, spec.subtitle, 860).slice(0, 2).forEach(function (l) { ctx.fillText(l, W / 2, y + 6); y += 60; });
    }

    if (spec.highlight) {
      y += 70;
      ctx.font = '800 64px ' + FONT;
      var hw = Math.min(880, ctx.measureText(spec.highlight).width + 120);
      ctx.fillStyle = rose ? 'rgba(251,113,133,.20)' : 'rgba(94,234,212,.14)';
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect((W - hw) / 2, y - 78, hw, 116, 58); else ctx.rect((W - hw) / 2, y - 78, hw, 116);
      ctx.fill();
      ctx.strokeStyle = rose ? 'rgba(254,202,202,.6)' : 'rgba(94,234,212,.55)';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillText(spec.highlight, W / 2, y);
      y += 120;
    }

    var lines = spec.lines || [];
    y += 40;
    ctx.textAlign = 'left';
    lines.slice(0, 6).forEach(function (ln) {
      ctx.font = '600 40px ' + FONT;
      var parts = wrapLines(ctx, ln, 760).slice(0, 3);
      var boxH = parts.length * 58 + 44;
      if (y + boxH > 1560) return;
      ctx.fillStyle = 'rgba(255,255,255,.06)';
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(120, y, 840, boxH, 28); else ctx.rect(120, y, 840, boxH);
      ctx.fill();
      ctx.fillStyle = '#f1f5f9';
      parts.forEach(function (p, i) { ctx.fillText(p, 160, y + 66 + i * 58); });
      y += boxH + 22;
    });

    ctx.textAlign = 'center';
    if (spec.note) {
      ctx.fillStyle = rose ? '#ffe4e6' : '#cbd5e1';
      ctx.font = '600 32px ' + FONT;
      ctx.fillText(spec.note, W / 2, 1640);
    }
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 50px ' + FONT;
    ctx.fillText(spec.footer || 'ssumnam.com', W / 2, 1740);
    return c;
  }

  function canvasToBlob(c) {
    return new Promise(function (resolve) {
      if (c.toBlob) c.toBlob(resolve, 'image/png');
      else resolve(null);
    });
  }

  function downloadBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  function copySilently(text) {
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        return ok;
      } catch (e) { return false; }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, fallback);
    }
    return Promise.resolve(fallback());
  }

  function isMobile() {
    return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
      (navigator.maxTouchPoints > 1 && Math.min(screen.width, screen.height) < 900);
  }

  var TOAST_OK = '9:16 카드 저장 + 링크 복사 완료! 인스타 스토리에 바로 올려보세요.';

  /* opts: { canvas | spec, filename, title, text, url, notify(msg) } */
  function shareToInstagram(opts) {
    var notify = opts.notify || function () {};
    var canvas = opts.canvas || drawStoryCard(opts.spec || {});
    var filename = opts.filename || 'ssumnam-saju-story.png';
    return canvasToBlob(canvas).then(function (blob) {
      if (!blob) { notify('카드 이미지를 만들지 못했어요. 잠시 후 다시 시도해 주세요.'); return; }
      var file = new File([blob], filename, { type: 'image/png' });
      var canFiles = false;
      try { canFiles = !!(navigator.canShare && navigator.canShare({ files: [file] })); } catch (e) { canFiles = false; }
      if (isMobile() && navigator.share && canFiles) {
        return navigator.share({ files: [file], title: opts.title || 'ssumnam.com', text: opts.text || opts.url || '' })
          .then(function () { notify('공유 창에서 인스타그램을 선택해 스토리에 올려보세요!'); })
          .catch(function (err) {
            if (err && err.name === 'AbortError') return;
            return fallback(blob, filename, opts, notify);
          });
      }
      return fallback(blob, filename, opts, notify);
    });
  }

  function fallback(blob, filename, opts, notify) {
    downloadBlob(blob, filename);
    return copySilently(opts.url || location.href).then(function (copied) {
      notify(copied ? TOAST_OK : '9:16 카드를 저장했어요! 인스타 스토리에 바로 올려보세요.');
    });
  }

  window.SsumStoryShare = { drawStoryCard: drawStoryCard, shareToInstagram: shareToInstagram, downloadBlob: downloadBlob, canvasToBlob: canvasToBlob };
})();
