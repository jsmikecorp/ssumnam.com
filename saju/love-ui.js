/* ssumnam.com 사주 연애운·도화살 / 궁합 — 재미·참고용. 입력값은 브라우저 안에서만 쓰고 저장·전송하지 않는다. */
(function () {
  'use strict';
  var E = window.SajuEngine, C = window.SajuCommon, EL = E.EL;
  var LOVE = {
    '갑': ['곧은 나무', '마음을 정하면 직진하고, 약속과 체면을 중요하게 여기는 연애 스타일로 풀이합니다.', '상대가 다른 속도로 움직일 때 기다려 주는 연습이 도움이 됩니다.'],
    '을': ['덩굴 식물', '상대의 분위기를 잘 읽고 부드럽게 다가가는 스타일로 풀이합니다.', '맞추다 보면 내 마음을 늦게 말하게 되니, 좋고 싫음을 한 문장씩 먼저 말해 보세요.'],
    '병': ['한낮의 해', '표현이 크고 밝아 호감을 숨기지 못하는 스타일로 풀이합니다.', '열이 빨리 오르고 식는 편이라, 상대에게 속도를 맞춰 달라고 기대하기보다 설명하는 편이 낫습니다.'],
    '정': ['촛불', '한 사람에게 오래 집중하고 세심하게 챙기는 스타일로 풀이합니다.', '서운함을 속에 쌓아 두다 한꺼번에 말하기 쉬우니 작은 불편은 그때그때 꺼내 보세요.'],
    '무': ['큰 산', '느리지만 믿음직하게 곁을 지키는 스타일로 풀이합니다.', '변화가 필요한 순간에도 버티기 쉬우니, 기념일이나 대화 시간처럼 작은 변화를 일부러 만들어 보세요.'],
    '기': ['논밭의 흙', '상대를 돌보고 일상을 챙기는 데서 애정을 표현하는 스타일로 풀이합니다.', '걱정이 앞서 확인을 반복하기 쉬우니, 확인 대신 “오늘 어땠어?” 같은 열린 질문으로 바꿔 보세요.'],
    '경': ['단단한 쇠', '의리와 결단이 분명하고 애매한 관계를 오래 두지 못하는 스타일로 풀이합니다.', '직설이 차갑게 들릴 수 있으니 결론 앞에 마음을 한 문장 붙여 보세요.'],
    '신': ['다듬은 보석', '취향이 분명하고 관계에도 기준이 높은 스타일로 풀이합니다.', '기준이 높은 만큼 스스로에게도 엄격하니, 상대의 서툰 표현에 점수를 매기지 않는 연습이 도움이 됩니다.'],
    '임': ['넓은 강', '마음이 넓고 상대의 이야기를 오래 들어 주는 스타일로 풀이합니다.', '여러 가능성을 열어 두다 결정이 늦어지니, 관계의 이름을 정하는 시점을 스스로 정해 보세요.'],
    '계': ['이슬비', '조용히 스며들듯 가까워지고 관찰력이 좋은 스타일로 풀이합니다.', '생각이 많아 먼저 연락하는 일이 늦어질 수 있으니, 짧은 안부부터 보내 보세요.']
  };
  var STAR = {
    '재성': ['편재', '정재', '명리에서 남성의 연애 인연을 상징하는 ‘재성’'],
    '관성': ['편관', '정관', '명리에서 여성의 연애 인연을 상징하는 ‘관성’']
  };
  var EL_LOVE = [
    '목이 많으면 관계를 키워 가고 싶은 마음이 큰 편으로 풀이합니다. 관계가 빨리 커지길 바라다 상대가 부담스러워하지 않는지 살펴보세요.',
    '화가 많으면 감정 표현이 풍부한 편으로 풀이합니다. 달아오른 상태의 연락은 하루 지나 다시 읽어 보면 좋습니다.',
    '토가 많으면 안정과 신뢰를 중시하는 편으로 풀이합니다. 익숙함이 지루함으로 번지지 않게 작은 이벤트를 곁들여 보세요.',
    '금이 많으면 선을 분명히 하는 편으로 풀이합니다. 경계를 지키는 장점이 거리감으로 보이지 않게 따뜻한 말투를 챙겨 보세요.',
    '수가 많으면 감정의 결을 깊게 느끼는 편으로 풀이합니다. 생각이 길어지면 몸을 움직이는 데이트가 도움이 됩니다.'];
  var REL = [
    ['같은 오행', '두 사람의 일간이 같은 오행입니다. 반응하는 방식이 비슷해 편하지만, 같은 지점에서 같이 지치기 쉽습니다. 서로 다른 취미 하나씩을 갖는 것이 도움이 됩니다.'],
    ['A가 B를 생해 주는 관계', 'A가 챙기고 B가 받는 흐름이 생길 수 있는 조합으로 풀이합니다. B가 고마움을 말로 자주 표현하면 균형이 잡힙니다.'],
    ['A가 B를 이끄는 관계', 'A가 방향을 정하고 B가 맞추는 장면이 늘기 쉬운 조합입니다. 데이트 장소나 연락 빈도는 번갈아 정하는 규칙이 도움이 됩니다.'],
    ['B가 A를 이끄는 관계', 'B가 방향을 정하고 A가 맞추는 장면이 늘기 쉬운 조합입니다. A가 원하는 것을 먼저 말하는 시간이 필요합니다.'],
    ['B가 A를 생해 주는 관계', 'B가 챙기고 A가 받는 흐름이 생기기 쉬운 조합입니다. A가 먼저 표현하고 B가 보답하면 관계를 이어 가는 데 도움이 될 수 있습니다.']];
  var BRANCH_TEXT = {
    harmony: '두 사람의 일지(배우자궁)가 육합 관계입니다. 명리에서는 서로 끌려 합쳐지는 짝으로 설명하는 조합입니다.',
    clash: '두 사람의 일지(배우자궁)가 충 관계입니다. 명리에서는 서로 부딪히기 쉬운 조합으로 설명하며, 다른 점이 자극이 되는 쪽으로 읽을 수도 있습니다.',
    none: '두 사람의 일지(배우자궁) 사이에 육합이나 충은 없습니다. 이 항목에서는 특별한 끌림이나 부딪힘이 드러나지 않습니다.'
  };
  var STEM_COMBO = '두 일간이 천간합(甲己·乙庚·丙辛·丁壬·戊癸)을 이룹니다. 명리에서 서로 끌리는 인연의 모양으로 설명하는 조합이라 가장 먼저 짚어 둡니다.';

  function groupCount(r, key) { var g = STAR[key]; return (r.gods[g[0]] || 0) + (r.gods[g[1]] || 0); }

  function renderLove(r, box) {
    if (r.error) { C.error(box, r.error); return; }
    var ds = r.pillars.day.stem, dp = r.pillars.day, dt = LOVE[E.STEM[ds]];
    var cards = window.SajuCards.html(r, 'love');
    var h = C.warningsHtml(r) + C.metaLine(r);
    h += '<p class="lead" style="margin-top:8px">쉬운 말로 먼저 풀어 보았어요. 명식표와 도화살·배우자궁은 아래 ‘자세히 보기’에 모아 두었습니다.</p>';
    h += cards.html;
    h += loveShareHtml();
    h += '<p class="disclaimer">연애 사주는 전통 명리의 해석을 소개하는 재미·참고용 정보입니다. 과학적으로 검증된 성격 진단이나 연애 결과의 예언이 아니며, 관계에 대한 판단과 책임은 본인에게 있습니다.</p>';
    h += '<details class="easy-more"><summary>자세히 보기 · 명식표, 배우자궁, 도화살</summary>';
    h += '<h3>내 사주 요약</h3>' + C.pillarGrid(r) + C.notesHtml(r);
    h += '<h3>연애 스타일: ' + E.STEM[ds] + '(' + E.STEM_H[ds] + ') — ' + dt[0] + '</h3><p>' + dt[1] + '</p><p><strong>연애에서 챙길 점:</strong> ' + dt[2] + '</p>';
    var spouseGod = E.tenGod(ds, E.brMainStem(dp.branch));
    h += '<h3>배우자궁(일지): ' + E.BR[dp.branch] + '(' + E.BR_H[dp.branch] + ')</h3><p>일주의 아래 글자 일지는 명리에서 가장 가까운 사람, 특히 배우자 자리로 보는 곳입니다. 내 일지의 본기는 일간 기준 <strong>' + spouseGod + '</strong>이며, 이는 가까운 관계에서 내가 기대하거나 끌리는 방식의 한 단면으로 읽습니다. 지장간은 ' + C.esc(r.detail.filter(function (x) { return x.pos === '일'; })[0].hidden) + '입니다.</p>';
    var gdr = r.gender, keys = gdr === 'M' ? ['재성'] : gdr === 'F' ? ['관성'] : ['재성', '관성'];
    h += '<h3>연애 인연의 별</h3><ul class="plain">' + keys.map(function (k) {
      var n = groupCount(r, k);
      return '<li>' + STAR[k][2] + '이 원국에 ' + n + '개 있습니다. ' + (n === 0 ? '드러나지 않는다고 인연이 없다는 뜻은 아니고, 대운·세운에서 들어올 때 그 주제가 두드러진다고 봅니다.' : n >= 3 ? '많은 편이라 관계에 대한 관심과 기대가 큰 구조로 읽습니다.' : '무난하게 자리한 구조로 읽습니다.') + '</li>';
    }).join('') + '</ul>' + (gdr ? '' : '<p class="small">성별을 고르지 않아 두 별을 모두 보여 드렸습니다.</p>');
    var d = E.dohwa(r), any = d.some(function (x) { return x.at.length; });
    h += '<h3>도화살 확인</h3>' + d.map(function (x) {
      return '<p><strong>' + x.base + ' ' + x.baseKo + ' 기준 도화는 ' + x.target + '(' + x.targetHanja + ')</strong> — ' + (x.at.length ? '원국의 ' + x.at.join('·') + '에 있습니다.' : '다른 기둥에는 없습니다.') + '</p>';
    }).join('');
    h += '<p>' + (any ? '도화살이 있는 명식입니다. 전통 명리에서는 매력과 사교성, 사람의 시선을 끄는 기운으로 풀이합니다. 연애 횟수나 바람기를 뜻하지 않으며, 근거 강도는 낮은 보조 지표입니다.' : '이 기준에서는 도화살이 드러나지 않습니다. 없다고 매력이 없다는 뜻이 아니며, 도화살 자체가 전통에서도 보조 지표입니다.') + (r.timeKnown ? '' : ' 태어난 시각을 모르면 시지는 확인하지 못합니다.') + '</p>';
    var max = Math.max.apply(null, r.count), top = r.count.indexOf(max);
    h += '<h3>오행으로 보는 대화 습관</h3><p>' + (max >= 3 ? EL_LOVE[top] : '오행이 비교적 고르게 퍼져 있어 상황에 맞춰 표현을 바꾸는 편이라고 봅니다.') + '</p>';
    h += '</details>';
    C.show(box, h);
    lastLove = r;
    var lb = C.$('loveInstaBtn');
    if (lb) lb.addEventListener('click', shareLoveToInstagram);
  }

  var INSTAGRAM_ICON = '<svg class="insta-ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.25" fill="currentColor"/></svg>';
  var lastShare = null;
  function label(name, dflt) { name = (name || '').trim(); return name ? name : dflt; }
  function renderGh(form, box) {
    var people = [], names = [], infos = [];
    for (var i = 0; i < 2; i++) {
      var p = i ? 'b' : 'a', o = C.readPerson(form, p);
      if (o.error) { C.error(box, (i ? '상대(B)' : '나(A)') + ': ' + o.error); return; }
      var r = C.safeCompute(o); if (r.error) { C.error(box, (i ? '상대(B)' : '나(A)') + ': ' + r.error); return; }
      people.push(r); names.push(C.val(form, p + 'name')); infos.push(o);
    }
    var A = people[0], B = people[1], ad = A.pillars.day, bd = B.pillars.day;
    var rel = E.dayRelation(ad.stem, bd.stem), brel = E.branchRelation(ad.branch, bd.branch);
    var comp = [];
    for (var k = 0; k < 5; k++) { if (A.count[k] === 0 && B.count[k] >= 2) comp.push('B가 A에게 없는 ' + EL[k] + '을(를) 채워 줍니다'); if (B.count[k] === 0 && A.count[k] >= 2) comp.push('A가 B에게 없는 ' + EL[k] + '을(를) 채워 줍니다'); }
    var nA = label(names[0], 'A'), nB = label(names[1], 'B');
    var h = '<div class="pair">' + [[nA, A], [nB, B]].map(function (x) { var p = x[1].pillars.day; return '<div class="pair-card"><div class="small">' + C.esc(x[0]) + '의 일주</div><div class="hz ' + C.EL_CLASS[E.STEM_EL[p.stem]] + '">' + p.hanja + '</div><div>' + p.ko + '일주 · ' + x[1].dayElement + ' 일간</div><div class="small">오행 ' + x[1].count.map(function (c, i) { return EL[i] + c; }).join(' ') + '</div></div>'; }).join('') + '</div>';
    if (rel.combo) h += '<div class="fun-note"><strong>천간합 끌림</strong><br>' + STEM_COMBO + '</div>';
    h += '<h3>일간 관계: ' + REL[rel.code][0] + '</h3><p>' + REL[rel.code][1] + '</p>';
    h += '<h3>일지(배우자궁) 관계</h3><p>' + BRANCH_TEXT[brel] + '</p>';
    h += '<h3>오행 보완</h3><p>' + (comp.length ? comp.join(', ') + '.' : '한쪽에 없는 오행을 상대가 크게 채워 주는 구조는 뚜렷하지 않습니다.') + '</p>';
    h += '<p class="disclaimer">점수는 매기지 않습니다. 일간·일지 관계는 궁합을 보는 여러 방법 중 일부이며 두 사람의 관계를 결정하지 않습니다. 대화 소재로 가볍게 보세요.</p>';
    // 공유 문구 (프라이버시 안심 공유: 이름·생일 가림)
    h += '<div class="share"><label class="inline"><input type="checkbox" id="privShare" checked>프라이버시 안심 공유 (상대 이름·생일 가리기)</label><label for="shareText">공유될 문구 미리 보기</label><textarea id="shareText" readonly></textarea><div class="actions"><button type="button" class="btn" id="shareBtn">공유하기</button><button type="button" class="btn insta-btn" id="instaShareBtn"><svg class="insta-ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.25" fill="currentColor"/></svg><span>인스타 공유</span></button><button type="button" class="btn ghost" id="copyBtn">링크 복사</button></div><p class="share-status" id="shareStatus" role="status"></p><p class="small">공유 문구는 이 브라우저에서 만들어 공유 앱으로 넘기며, 입력한 생년월일과 이름은 서버로 보내지 않습니다. 링크에는 입력값이 담기지 않습니다.</p></div>';
    C.show(box, h);
    lastShare = { A: A, B: B, names: names, infos: infos, rel: rel, brel: brel };
    updateShareText();
    C.$('privShare').addEventListener('change', updateShareText);
    C.$('shareBtn').addEventListener('click', doShare);
    C.$('copyBtn').addEventListener('click', function () { copyText(location.origin + '/saju/', '링크를 복사했어요.'); });
    C.$('instaShareBtn').addEventListener('click', shareGhToInstagram);
  }

  function shareGhToInstagram() {
    var s = lastShare, st = C.$('shareStatus');
    if (!s || !window.SsumStoryShare) { if (st) st.textContent = '결과를 먼저 확인해 주세요.'; return; }
    var priv = C.$('privShare').checked;
    var ad = s.A.pillars.day, bd = s.B.pillars.day;
    var nA = priv ? '나' : label(s.names[0], '나'), nB = priv ? '상대' : label(s.names[1], '상대');
    var lines = [
      '일간 관계: ' + REL[s.rel.code][0],
      '일지 관계: ' + (s.brel === 'harmony' ? '육합' : s.brel === 'clash' ? '충' : '특이사항 없음')
    ];
    if (s.rel.combo) lines.splice(1, 0, '천간합 끌림 있음');
    if (!priv) lines.push('생일: ' + ymd(s.infos[0]) + ' / ' + ymd(s.infos[1]));
    var spec = {
      kicker: '썸남닷컴 · 사주 일간 궁합',
      title: nA + ' × ' + nB,
      subtitle: ad.ko + '일주 × ' + bd.ko + '일주',
      highlight: REL[s.rel.code][0],
      lines: lines,
      note: '재미·참고용 · 점수 없는 풀이',
      footer: 'ssumnam.com/saju/',
      theme: 'mint'
    };
    window.SsumStoryShare.shareToInstagram({
      spec: spec, filename: 'ssumnam-saju-story.png', title: '사주 일간 궁합',
      text: C.$('shareText').value + '\nhttps://ssumnam.com/saju/', url: 'https://ssumnam.com/saju/',
      notify: function (m) { if (st) st.textContent = m; }
    });
  }

  var lastLove = null;
  function loveShareHtml() {
    return '<div class="share love-share"><div class="actions"><button type="button" class="btn insta-btn" id="loveInstaBtn">' + INSTAGRAM_ICON + '<span>인스타 공유</span></button></div><p class="share-status" id="loveShareStatus" role="status"></p><p class="small">9:16 스토리 카드에는 일주와 연애 스타일 요약만 담고, 생년월일은 넣지 않습니다.</p></div>';
  }
  function shareLoveToInstagram() {
    var st = C.$('loveShareStatus');
    if (!lastLove || !window.SsumStoryShare) { if (st) st.textContent = '결과를 먼저 확인해 주세요.'; return; }
    var r = lastLove, dp = r.pillars.day, dt = LOVE[E.STEM[dp.stem]];
    var d = E.dohwa(r), any = d.some(function (x) { return x.at.length; });
    window.SsumStoryShare.shareToInstagram({
      spec: {
        kicker: '썸남닷컴 · 내 연애운·도화살',
        title: dp.ko + '일주',
        subtitle: '연애 스타일 · ' + dt[0],
        highlight: any ? '도화살 있음' : '도화살 두드러지지 않음',
        lines: [dt[1], '연애에서 챙길 점: ' + dt[2]],
        note: '재미·참고용 · 점수 없는 풀이',
        footer: 'ssumnam.com/saju/',
        theme: 'mint'
      },
      filename: 'ssumnam-saju-story.png', title: '내 연애운·도화살',
      text: '내 연애 스타일 · ' + dt[0] + ' 👉 https://ssumnam.com/saju/', url: 'https://ssumnam.com/saju/',
      notify: function (m) { if (st) st.textContent = m; }
    });
  }
  function ymd(o) { return o.y + '.' + o.m + '.' + o.d; }
  function updateShareText() {
    var s = lastShare, priv = C.$('privShare').checked, ta = C.$('shareText');
    var ad = s.A.pillars.day, bd = s.B.pillars.day;
    var nA = priv ? '나' : label(s.names[0], '나'), nB = priv ? '상대' : label(s.names[1], '상대');
    var t = '사주 일간 궁합(재미용)\n' + nA + ' ' + ad.ko + '일주 × ' + nB + ' ' + bd.ko + '일주\n- 일간 관계: ' + REL[s.rel.code][0] + (s.rel.combo ? '\n- 천간합 끌림 있음' : '') + '\n- 일지 관계: ' + (s.brel === 'harmony' ? '육합' : s.brel === 'clash' ? '충' : '특이사항 없음');
    if (!priv) t += '\n- 생일: ' + ymd(s.infos[0]) + ' / ' + ymd(s.infos[1]);
    ta.value = t + '\n(재미·참고용, 점수 없음)';
  }
  function copyText(text, okMsg) {
    var st = C.$('shareStatus');
    function fallback() {
      try { var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); var ok = document.execCommand('copy'); document.body.removeChild(ta); st.textContent = ok ? okMsg : '복사하지 못했어요. 주소창의 링크를 직접 복사해 주세요.'; }
      catch (e) { st.textContent = '복사하지 못했어요. 주소창의 링크를 직접 복사해 주세요.'; }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { st.textContent = okMsg; }, fallback); else fallback();
  }
  function doShare() {
    var url = location.origin + '/saju/', text = C.$('shareText').value;
    if (navigator.share) navigator.share({ title: '사주 일간 궁합', text: text, url: url }).catch(function () { C.$('shareStatus').textContent = '공유를 취소했어요.'; });
    else copyText(url, '이 기기에서는 공유 창을 열 수 없어 링크를 복사했어요.');
  }

  function initTabs() {
    var tabs = document.querySelectorAll('[role=tab]');
    function select(id) {
      Array.prototype.forEach.call(tabs, function (t) { var on = t.getAttribute('aria-controls') === id; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; C.$(t.getAttribute('aria-controls')).hidden = !on; });
    }
    Array.prototype.forEach.call(tabs, function (t) { t.addEventListener('click', function () { select(t.getAttribute('aria-controls')); history.replaceState(null, '', t.getAttribute('aria-controls') === 'tab-gunghap' ? '#gunghap' : '#love'); }); });
    select(location.hash === '#gunghap' ? 'tab-gunghap' : 'tab-love');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var lf = C.$('loveForm'), gf = C.$('ghForm'); if (!lf || !gf) return;
    C.initForm(lf); C.initForm(gf); initTabs();
    lf.addEventListener('submit', function (e) { e.preventDefault(); var box = C.$('loveResult'), o = C.readPerson(lf, 'a'); if (o.error) { C.error(box, o.error); return; } renderLove(C.safeCompute(o), box); });
    gf.addEventListener('submit', function (e) { e.preventDefault(); renderGh(gf, C.$('ghResult')); });
    C.$('loveSample').addEventListener('click', function () { C.setSample(lf, 'a', 1995, 3, 2, 14, 30); lf.gender.value = 'F'; lf.requestSubmit(); });
    C.$('ghSample').addEventListener('click', function () { C.setSample(gf, 'a', 1995, 3, 2, '', ''); C.setSample(gf, 'b', 1994, 10, 21, '', ''); gf.requestSubmit(); });
  });
})();
