/* Bài 20. Ôn tập chương 6 — 4 mô phỏng (số liệu: SGK Hoá 10 KNTT tr. 101–102) */
MP_NAP({ ma: '20', ds: [

/* ---------- 1. Zn + H2SO4: thay đổi một điều kiện ---------- */
{ id: 'kem-acid', ic: '🧫', ten: 'Phòng thí nghiệm kẽm – sulfuric acid: thay đổi một điều kiện',
  mo: 'Hai bộ dụng cụ đo khí. Chỉ đổi một điều kiện ở bộ B (dạng kẽm, nồng độ, nhiệt độ) để biết tốc độ tăng hay giảm.',
  chay(a) {
    a.huong('Bộ <b>A</b> giữ nguyên: 2 g kẽm hạt, H<sub>2</sub>SO<sub>4</sub> 2 M dư, 25 °C. Chọn điều kiện cho bộ <b>B</b>, dự đoán rồi bấm <b>Phản ứng</b>.');
    const s = a.svg('0 0 400 300'), g = a.s('g', {}, s); let dang = 'hat', C = 2, T = 25, t = -1;
    const VM = 763, kA = .006, kB = () => kA * (dang === 'bot' ? 3 : 1) * (C / 2) * Math.pow(2, (T - 25) / 10), V = k => t < 0 ? 0 : VM * (1 - Math.exp(-k * t));
    a.lap((dt, tt) => {
      if (t >= 0) t = Math.min(600, t + dt * 40); g.innerHTML = '';
      [['A', kA, 68, 'hat', 2, 25, '#2563eb'], ['B', kB(), 186, dang, C, T, '#dc2626']].forEach(([ten, k, cx, d, c, nd, mau]) => {
        const v = V(k), con = Math.max(0, 1 - v / VM), toc = t < 0 ? 0 : k / kA * con;
        // ống đo khí (burette úp)
        a.s('rect', { x: cx + 12, y: 26, width: 24, height: 106, rx: 4, fill: '#e0f2fe', stroke: 'var(--kinhvien)', 'stroke-width': 2 }, g); a.s('rect', { x: cx + 14, y: 28, width: 20, height: 102 * Math.min(1, v / 800), fill: '#fff', opacity: .95 }, g); a.s('line', { x1: cx + 14, x2: cx + 34, y1: 28 + 102 * Math.min(1, v / 800), y2: 28 + 102 * Math.min(1, v / 800), stroke: mau, 'stroke-width': 3 }, g);
        for (let i = 1; i < 8; i++) a.s('line', { x1: cx + 29, x2: cx + 35, y1: 28 + i * 12.75, y2: 28 + i * 12.75, stroke: '#64748b', 'stroke-width': .8 }, g);
        a.s('rect', { x: cx - 2, y: 126, width: 56, height: 14, rx: 4, fill: '#bfdbfe', stroke: 'var(--kinhvien)' }, g);
        a.s('path', { d: `M${cx - 16} 158 L${cx - 16} 148 Q${cx - 16} 144 ${cx} 144 L${cx + 24} 144 L${cx + 24} 130`, fill: 'none', stroke: '#94a3b8', 'stroke-width': 4 }, g);
        if (nd > 30) { a.s('rect', { x: cx - 56, y: 196, width: 80, height: 48, rx: 6, fill: '#fecaca', opacity: .55, stroke: '#f87171' }, g); }
        binhTG(a, g, cx - 16, 158, 66, 80, { muc: .5, mau: c === 2 ? '#dbeafe' : '#eff6ff' });
        const n = d === 'bot' ? 22 : 5; for (let i = 0; i < n; i++) { const r = (d === 'bot' ? 1.8 : 5) * Math.cbrt(con); if (r > .25) a.s('circle', { cx: cx - 40 + (i * (d === 'bot' ? 53 : 10) % 48) + 1, cy: 233 - (d === 'bot' ? (i % 3) * 3 + (t >= 0 ? Math.abs(Math.sin(tt * 3 + i)) * 12 : 0) : 0), r, fill: '#64748b' }, g); }
        if (toc > .02) bongBong(a, g, cx - 40, cx + 8, 230, 204, Math.round(2 + Math.min(20, toc * 4)), tt, { toc: 20 + Math.min(50, toc * 8) });
        a.chu(g, cx - 12, 258, `Bộ ${ten}`, { 'font-size': 13, style: 'fill:' + mau }); a.chu(g, cx - 12, 274, `${d === 'hat' ? 'hạt' : 'bột'} · ${c} M · ${nd} °C`, { 'font-size': 11 }); a.chu(g, cx - 12, 292, `H2: ${soVN(Math.round(v))} mL`, { 'font-size': 13, style: 'fill:' + mau });
      });
      const Tr = truc(a, g, { x: 284, y: 46, w: 100, h: 182, x0: 0, x1: 600, y0: 0, y1: 800, vx: [0, 300, 600], vy: [0, 200, 400, 600, 800], tx: 'thời gian (s)', ty: 'V H2 (mL)' });
      if (t > 0) [[kA, '#2563eb'], [kB(), '#dc2626']].forEach(([k, m]) => duongGap(a, g, Tr, Array.from({ length: 61 }, (_, i) => [i / 60 * t, VM * (1 - Math.exp(-k * i / 60 * t))]), m, 3, m === '#2563eb' ? '' : '7 4'));
      noi();
    });
    function noi() { const r = kB() / kA, khac = (dang !== 'hat') + (C !== 2) + (T !== 25); a.bao(t < 0 ? (khac === 0 ? 'Bộ B đang <b>giống hệt</b> bộ A. Em đổi một điều kiện đi.' : khac > 1 ? `⚠ Em đang đổi <b>${khac} điều kiện</b> cùng lúc: khó biết điều kiện nào gây ra thay đổi. Nên đổi từng điều kiện một.` : 'Em dự đoán: tốc độ ở bộ B tăng, giảm hay không đổi so với bộ A?') : t < 60 ? 'Đang đo thể tích khí H<sub>2</sub>…' : r > 1.02 ? `Đường đỏ <b>dốc hơn</b>: tốc độ ở bộ B <b>tăng</b> (trong mô phỏng: khoảng ${soVN(r, 1)} lần).` : r < .98 ? `Đường đỏ <b>thoải hơn</b>: tốc độ ở bộ B <b>giảm</b> (còn khoảng ${soVN(r, 1)} lần).` : 'Hai đường trùng nhau: tốc độ <b>không đổi</b>.'); }
    const lai = () => { t = -1; noi(); };
    a.chon([['hat', 'kẽm hạt'], ['bot', 'kẽm bột, khuấy đều']], k => { dang = k; lai(); }, { td: 'Bộ B — dạng kẽm', dau: 'hat', imLang: true });
    a.chon([['2', '2 M'], ['1', '1 M (cùng thể tích)']], k => { C = +k; lai(); }, { td: 'Bộ B — nồng độ H<sub>2</sub>SO<sub>4</sub>', dau: '2', imLang: true });
    a.chon([['25', '25 °C'], ['50', '50 °C']], k => { T = +k; lai(); }, { td: 'Bộ B — nhiệt độ', dau: '25', imLang: true });
    const h = a.hang(a.nhom()); a.nut('▶ Phản ứng', () => { t = 0; }, { vao: h }); a.nut('↺ Làm lại', lai, { vao: h, phu: true });
    noi();
    a.ket(`<p>Zn + H<sub>2</sub>SO<sub>4</sub> → ZnSO<sub>4</sub> + H<sub>2</sub></p><p>(a) Thay kẽm hạt bằng kẽm <b>bột</b>: tốc độ <b>tăng</b> (diện tích bề mặt tiếp xúc tăng).</p><p>(b) Thay H<sub>2</sub>SO<sub>4</sub> 2 M bằng <b>1 M</b>: tốc độ <b>giảm</b> (nồng độ giảm).</p><p>(c) Tăng <b>nhiệt độ</b> lên 50 °C: tốc độ <b>tăng</b>.</p>
      <p>• Lượng kẽm như nhau, acid dư nên thể tích H<sub>2</sub> cuối cùng <b>bằng nhau</b>: n(Zn) = 2 : 65 ≈ 0,031 mol ⇒ V(H<sub>2</sub>) ≈ 763 mL (đkc). Thể tích khí đo ở cùng nhiệt độ phòng.</p><p class="ghi">Mức tăng giảm trong mô phỏng là số minh hoạ (nhiệt độ lấy γ = 2).</p>`);
    a.hoi([{ h: 'Muốn biết riêng ảnh hưởng của nhiệt độ, cần', d: ['đổi cả nhiệt độ và nồng độ', 'chỉ đổi nhiệt độ, giữ nguyên các điều kiện khác', 'đổi dạng kẽm', 'thêm chất xúc tác'], dung: 1 }, { h: 'Thay kẽm hạt bằng cùng khối lượng kẽm bột (acid dư) thì', d: ['khí thoát ra nhanh hơn và nhiều hơn', 'khí thoát ra nhanh hơn, tổng lượng khí không đổi', 'khí thoát ra chậm hơn', 'không có gì thay đổi'], dung: 1 }]);
  } },

/* ---------- 2. Van't Hoff ---------- */
{ id: 'van-hoff', ic: '🍌', ten: 'Cầu thang Van’t Hoff: cứ thêm 10 °C, tốc độ nhân lên γ lần',
  mo: 'Leo từng bậc 10 °C để tính tốc độ; xem hai nải chuối chín ở hai nhiệt độ khác nhau.',
  chay(a) {
    a.huong('Chọn bài trong SGK hoặc tự chỉnh <b>nhiệt độ đầu, cuối</b> và <b>γ</b>. Mỗi bậc thang là 10 °C.');
    const s = a.svg('0 0 400 300'), g = a.s('g', {}, s); let T1 = 45, T2 = 25, ga = 2, v1 = .068, dv = 'mol/(L·min)', tg = 0, chay = false;
    const v2 = () => v1 * Math.pow(ga, (T2 - T1) / 10);
    const fmt = v => v >= 100 ? soVN(Math.round(v)) : soVN(+v.toPrecision(3));
    function chuoi(x, y, p) { const m = p < .5 ? tronMau('#65a30d', '#facc15', p * 2) : tronMau('#facc15', '#78350f', (p - .5) * 2); for (let i = 0; i < 4; i++) a.s('path', { d: `M${x - 24 + i * 11} ${y - 26} Q${x - 40 + i * 12} ${y + 4} ${x - 8 + i * 13} ${y + 22} Q${x - 18 + i * 13} ${y} ${x - 16 + i * 11} ${y - 26} Z`, fill: m, stroke: '#713f12', 'stroke-width': 1.2 }, g); if (p > .6) for (let i = 0; i < 9; i++) a.s('circle', { cx: x - 22 + (i * 17 % 46), cy: y - 10 + (i * 11 % 26), r: 2, fill: '#451a03', opacity: (p - .6) * 2 }, g); a.s('path', { d: `M${x - 26} ${y - 25} L${x - 4} ${y - 42} L${x + 18} ${y - 25} Z`, fill: '#4d7c0f' }, g); }
    a.lap((dt) => {
      if (chay) { tg += dt; if (tg > 8) chay = false; } g.innerHTML = '';
      const len = T2 >= T1, n = Math.abs(T2 - T1) / 10, lo = Math.min(T1, T2), hi = Math.max(T1, T2), b = Math.max(1, Math.ceil((hi - lo) / 10)), w = Math.min(62, 340 / (b + 1)), hB = Math.min(38, 112 / Math.max(1, b));
      const X = i => 200 - (b + 1) * w / 2 + i * w, Y = i => 168 - i * hB;
      for (let i = 0; i <= b; i++) { const Ti = lo + i * 10, vi = v1 * Math.pow(ga, (Ti - T1) / 10); a.s('rect', { x: X(i), y: Y(i), width: w - 3, height: 184 - Y(i), rx: 4, fill: tronMau('#93c5fd', '#f87171', b ? i / b : 0), opacity: .8 }, g); if (w > 30 && b <= 5) a.chu(g, X(i) + w / 2 - 1, Y(i) - 8, fmt(vi), { 'font-size': w > 48 ? 12 : 10, 'font-weight': Ti === T1 || Ti === T2 ? 900 : 700 }); else if (i === 0 || i === b) a.chu(g, X(i) + w / 2, Y(i) - 8, fmt(vi), { 'font-size': 10.5 });
        a.chu(g, X(i) + w / 2 - 1, 198, Ti + (w > 34 ? ' °C' : '°'), { 'font-size': w > 40 ? 11 : 9.5 });
      }
      for (let i = 0; i < b; i++) { a.s('circle', { cx: X(i + 1) - 2, cy: Y(i) - 4, r: w > 48 ? 13 : 9, fill: '#fff', stroke: '#b45309', 'stroke-width': 1.4 }, g); a.chu(g, X(i + 1) - 2, Y(i) - (w > 48 ? 0 : 1), '×' + soVN(ga), { 'font-size': w > 48 ? 11 : 8, style: 'fill:#92400e' }); }
      const iM = i => (i - lo) / 10; [[T1, 'đầu', '#7c3aed'], [T2, 'cuối', '#dc2626']].forEach(([x, t, m]) => { if (T1 === T2 && t === 'cuối') return; const xx = X(Math.min(b, iM(x))) + w / 2 - 1; a.chu(g, xx, Y(Math.min(b, iM(x))) - 22, t, { 'font-size': 10.5, style: 'fill:' + m }); });
      a.chu(g, 14, 22, `v (${dv})`, { 'font-size': 11, 'text-anchor': 'start', class: 'mo' });
      // chuối
      const p1 = Math.min(1, tg / 8 * (v1 >= v2() ? 1 : v1 / v2())), p2 = Math.min(1, tg / 8 * (v2() >= v1 ? 1 : v2() / v1)); chuoi(94, 252, p1); chuoi(264, 252, p2);
      a.chu(g, 146, 246, `${T1} °C`, { 'font-size': 14, 'text-anchor': 'start' }); a.chu(g, 316, 246, `${T2} °C`, { 'font-size': 14, 'text-anchor': 'start' });
      const nx = p => p < .25 ? 'còn xanh' : p < .6 ? 'chín' : p < .85 ? 'chín nục' : 'thâm, hỏng'; a.chu(g, 146, 264, nx(p1), { 'font-size': 11.5, 'text-anchor': 'start', class: 'mo' }); a.chu(g, 316, 264, nx(p2), { 'font-size': 11.5, 'text-anchor': 'start', class: 'mo' });
      a.chu(g, 200, 295, 'chuối chín trong cùng một khoảng thời gian (minh hoạ)', { 'font-size': 10.5, class: 'mo' });
    });
    function noi() { const n = (T2 - T1) / 10; a.bao(`v<sub>${T2}</sub> = v<sub>${T1}</sub> · γ<sup>(${T2} − ${T1}) : 10</sup> = ${fmt(v1)} · ${soVN(ga)}<sup>${soVN(n)}</sup> = <b>${fmt(v2())} ${dv}</b><br>${n > 0 ? `Tăng ${T2 - T1} °C: tốc độ <b>tăng ${fmt(v2() / v1)} lần</b>.` : n < 0 ? `Giảm ${T1 - T2} °C: tốc độ <b>giảm ${fmt(v1 / v2())} lần</b>.` : 'Nhiệt độ không đổi: tốc độ không đổi.'}`); }
    const BAI = { c5: ['Bài 20, câu 5', 45, 25, 2, .068, 'mol/(L·min)'], c8: ['Bài 19, câu 8', 20, 40, 3, .05, 'mol/(L·min)'], ace: ['acetone + I₂', 35, 45, 2.5, .036, 'mol/(L·h)'] };
    const dat = k => { [, T1, T2, ga, v1, dv] = BAI[k]; tA.dat(T1, true); tB.dat(T2, true); tG.dat(ga, true); tg = 0; chay = false; noi(); };
    a.chon(Object.keys(BAI).map(k => [k, BAI[k][0]]), dat, { td: 'Bài trong SGK', dau: 'c5', imLang: true });
    const tA = a.thanh({ td: 'Nhiệt độ đầu', min: 5, max: 85, buoc: 5, gt: 45, don: ' °C', fn: v => { T1 = v; if ((T2 - T1) % 10) { T2 = T2 + 5 > 85 ? T2 - 5 : T2 + 5; tB.dat(T2, true); } tg = 0; noi(); } });
    const tB = a.thanh({ td: 'Nhiệt độ cuối', min: 5, max: 85, buoc: 5, gt: 25, don: ' °C', fn: v => { T2 = v; if ((T2 - T1) % 10) { T1 = T1 + 5 > 85 ? T1 - 5 : T1 + 5; tA.dat(T1, true); } tg = 0; noi(); } });
    const tG = a.thanh({ td: 'Hệ số nhiệt độ γ', min: 2, max: 4, buoc: .5, gt: 2, fn: v => { ga = v; tg = 0; noi(); } });
    const h = a.hang(a.nhom()); a.nut('🍌 Cho chuối chín', () => { tg = 0; chay = true; }, { vao: h }); a.nut('↺ Làm lại', () => { tg = 0; chay = false; }, { vao: h, phu: true });
    noi();
    a.ket(`<p>• γ = v<sub>T+10</sub> : v<sub>T</sub>, thường từ 2 đến 4. Tăng nhiệt độ từ T<sub>1</sub> lên T<sub>2</sub>: v<sub>T₂</sub> = v<sub>T₁</sub> · γ<sup>(T₂−T₁):10</sup>.</p>
      <p>• Bài 20 câu 5: 0,068 : 0,017 = 4 = 2<sup>2</sup> ⇒ giảm 2 bậc, tức 20 °C ⇒ <b>25 °C</b>.</p><p>• Bài 19 câu 8: γ = 0,15 : 0,05 = 3 ⇒ ở 40 °C: 0,15 × 3 = <b>0,45 mol/(L·min)</b>.</p><p>• Trời nóng trái cây chín nhanh hơn; tủ lạnh giữ thức ăn lâu hơn vì các phản ứng xảy ra chậm hơn.</p>`);
    a.hoi([{ h: 'Phản ứng có γ = 3. Khi tăng nhiệt độ từ 20 °C lên 50 °C, tốc độ tăng', d: ['9 lần', '27 lần', '30 lần', '6 lần'], dung: 1, g: '(50 − 20) : 10 = 3 bậc ⇒ 3³ = 27.' }]);
  } },

/* ---------- 3. Theo chất nào cũng ra một tốc độ ---------- */
{ id: 'theo-he-so', ic: '📊', ten: 'Tính theo chất nào thì tốc độ phản ứng cũng như nhau',
  mo: 'Nồng độ từng chất thay đổi khác nhau, nhưng chia cho hệ số thì ra cùng một tốc độ trung bình.',
  chay(a) {
    a.huong('Chọn phản ứng, bấm <b>Chạy</b> rồi dừng ở bất kì lúc nào (hoặc kéo thanh thời gian). So sánh độ dài thanh trước và sau khi chia hệ số.');
    const PU = [{ t: '2CO + O2 → 2CO2', c: [['CO', 2, -1, 1.0], ['O2', 1, -1, .6], ['CO2', 2, 1, 0]], x: .5 }, { t: '2NO + 2H2 → N2 + 2H2O', c: [['NO', 2, -1, 1.0], ['H2', 2, -1, 1.1], ['N2', 1, 1, 0], ['H2O', 2, 1, 0]], x: .5 }, { t: 'N2 + 3H2 → 2NH3', c: [['N2', 1, -1, .5], ['H2', 3, -1, 1.2], ['NH3', 2, 1, 0]], x: .3 }];
    const MAU = ['#dc2626', '#2563eb', '#16a34a', '#b45309'], s = a.svg('0 0 400 300'), g = a.s('g', {}, s); let k = 0, t = 4, chay = false;
    const xi = t2 => PU[k].x * (1 - Math.exp(-t2 / 6));
    function ve() {
      g.innerHTML = ''; const P = PU[k], x = xi(t);
      const T = truc(a, g, { x: 42, y: 46, w: 150, h: 180, x0: 0, x1: 20, y0: 0, y1: 1.2, vx: [0, 5, 10, 15, 20], vy: [0, .3, .6, .9, 1.2], dy: 1, tx: 'thời gian (s)', ty: 'C (mol/L)' });
      P.c.forEach(([c, hs, d, c0], i) => { duongGap(a, g, T, Array.from({ length: 41 }, (_, j) => [j / 2, c0 + d * hs * xi(j / 2)]), MAU[i], 1.4, '3 4'); if (t > 0) duongGap(a, g, T, Array.from({ length: 31 }, (_, j) => [j / 30 * t, c0 + d * hs * xi(j / 30 * t)]), MAU[i], 3); a.s('circle', { cx: T.X(t), cy: T.Y(c0 + d * hs * x), r: 5, fill: MAU[i], stroke: '#fff', 'stroke-width': 1.5 }, g); });
      a.s('line', { x1: T.X(t), x2: T.X(t), y1: 40, y2: 226, stroke: 'var(--net2)', 'stroke-dasharray': '3 3' }, g);
      a.chu(g, 308, 24, '|ΔC| của từng chất', { 'font-size': 12 }); const nB = P.c.length, cao = Math.min(26, 88 / nB), sc = 100;
      P.c.forEach(([c, hs, d], i) => { const y = 36 + i * (cao + 4), L = hs * x * sc; a.chu(g, 244, y + cao * .68, c, { 'font-size': 12, 'text-anchor': 'end', style: 'fill:' + MAU[i] }); a.s('rect', { x: 250, y, width: Math.max(1, L), height: cao, rx: 4, fill: MAU[i], opacity: .8 }, g); a.chu(g, 256 + L, y + cao * .68, soVN(hs * x, 2), { 'font-size': 10.5, 'text-anchor': 'start' }); });
      const y2 = 36 + nB * (cao + 4) + 18; a.chu(g, 308, y2, '|ΔC| : hệ số', { 'font-size': 12 });
      P.c.forEach(([c, hs, d], i) => { const y = y2 + 12 + i * (cao + 4), L = x * sc; a.chu(g, 244, y + cao * .68, hs > 1 ? `${c} : ${hs}` : c, { 'font-size': 11, 'text-anchor': 'end', style: 'fill:' + MAU[i] }); a.s('rect', { x: 250, y, width: Math.max(1, L), height: cao, rx: 4, fill: MAU[i], opacity: .8 }, g); a.chu(g, 256 + L, y + cao * .68, soVN(x, 2), { 'font-size': 10.5, 'text-anchor': 'start' }); });
      const yc = y2 + 12; if (x > .01) a.s('line', { x1: 250 + x * sc, x2: 250 + x * sc, y1: yc - 4, y2: yc + nB * (cao + 4), stroke: 'var(--net)', 'stroke-dasharray': '4 3' }, g);
      a.chu(g, 112, 288, P.t, { 'font-size': 14, 'font-weight': 900 });
      a.bao(t < .05 ? 'Bấm <b>Chạy</b> hoặc kéo thanh thời gian.' : `Sau ${soVN(t, 1)} s: v<sub>tb</sub> = ${P.c.map(([c, hs, d]) => `${d < 0 ? '−' : ''}ΔC<sub>${ctHTML(c)}</sub>/${hs > 1 ? '(' + hs + 'Δt)' : 'Δt'}`).join(' = ')} = ${soVN(x, 3)} : ${soVN(t, 1)} = <b>${soVN(x / t, 3)} mol/(L·s)</b>`);
    }
    a.lap(dt => { if (!chay) return; t = Math.min(20, t + dt * 3); tT.dat(Math.round(t * 10) / 10, true); if (t >= 20) chay = false; ve(); });
    a.chon(PU.map((p, i) => [i, ctHTML(p.t)]), i => { k = +i; t = 4; tT.dat(4, true); chay = false; ve(); }, { td: 'Phản ứng', dau: 0, imLang: true });
    const tT = a.thanh({ td: 'Thời gian', min: 0, max: 20, buoc: .5, gt: 4, don: ' s', fn: v => { chay = false; t = v; ve(); } });
    const h = a.hang(a.nhom()); a.nut('▶ Chạy', () => { t = 0; chay = true; }, { vao: h }); a.nut('⏸ Dừng', () => { chay = false; }, { vao: h, phu: true });
    ve();
    a.ket(`<p>• Với phản ứng aA + bB → cC + dD: v<sub>tb</sub> = −ΔC<sub>A</sub>/(aΔt) = −ΔC<sub>B</sub>/(bΔt) = ΔC<sub>C</sub>/(cΔt) = ΔC<sub>D</sub>/(dΔt).</p><p>• Dấu “−” trước chất đầu vì nồng độ chất đầu giảm (ΔC &lt; 0); tốc độ luôn dương.</p><p class="ghi">Nồng độ ban đầu và đường cong là số minh hoạ; tỉ lệ biến thiên đúng theo hệ số phương trình.</p>`);
    a.hoi([{ h: 'Phản ứng 2NO + 2H<sub>2</sub> → N<sub>2</sub> + 2H<sub>2</sub>O. Biểu thức đúng là', d: ['v = −ΔC<sub>NO</sub>/Δt', 'v = ΔC<sub>N₂</sub>/Δt', 'v = ΔC<sub>H₂O</sub>/Δt', 'v = ΔC<sub>NO</sub>/(2Δt)'], dung: 1, g: 'N<sub>2</sub> có hệ số 1 và là sản phẩm; với NO phải là −ΔC<sub>NO</sub>/(2Δt).' },
      { h: 'Phản ứng N<sub>2</sub> + 3H<sub>2</sub> → 2NH<sub>3</sub>: khi nồng độ N<sub>2</sub> giảm 0,1 M thì nồng độ H<sub>2</sub>', d: ['giảm 0,1 M', 'giảm 0,3 M', 'tăng 0,3 M', 'giảm 0,2 M'], dung: 1 }]);
  } },

/* ---------- 4. Tự vẽ đồ thị ---------- */
{ id: 've-do-thi', ic: '📈', ten: 'Tự vẽ đồ thị thể tích khí O₂ theo thời gian',
  mo: 'Từ bảng số liệu câu 3 SGK, kéo các điểm về đúng vị trí, máy nối thành đồ thị và tính tốc độ từng khoảng.',
  chay(a) {
    a.huong('Kéo 4 điểm xanh lên đúng thể tích O<sub>2</sub> trong bảng, rồi bấm <b>Kiểm tra</b>. Bấm từng khoảng thời gian để tính tốc độ trung bình.');
    const X = [0, 15, 30, 45, 60], D = [0, 16, 30, 40, 48], s = a.svg('0 0 400 300'), g = a.s('g', {}, s), gk = a.s('g', {}, s); let v = [0, 8, 8, 8, 8], ok = false, kh = -1, bao = '';
    const o = { x: 46, y: 40, w: 270, h: 200, x0: 0, x1: 60, y0: 0, y1: 50, vx: X, vy: [0, 10, 20, 30, 40, 50], tx: 'thời gian (phút)', ty: 'V O2 (cm^{3})' }, SX = x => o.x + x / 60 * o.w, SY = y => o.y + o.h - y / 50 * o.h;
    function ve() {
      g.innerHTML = ''; const T = truc(a, g, o); for (let y = 2; y < 50; y += 2) if (y % 10) a.s('line', { x1: o.x, x2: o.x + 4, y1: SY(y), y2: SY(y), stroke: 'var(--net2)' }, g);
      if (ok) { let d = `M${SX(0)} ${SY(0)}`; for (let x = 1; x <= 60; x++) { // nội suy Catmull–Rom
        const i = Math.min(3, Math.floor((x - .001) / 15)), u = (x - i * 15) / 15, p = j => D[Math.max(0, Math.min(4, j))], p0 = i === 0 ? -18 : p(i - 1), p3 = i === 3 ? 54 : p(i + 2); const y = .5 * (2 * p(i) + (p(i + 1) - p0) * u + (2 * p0 - 5 * p(i) + 4 * p(i + 1) - p3) * u * u + (-p0 + 3 * p(i) - 3 * p(i + 1) + p3) * u ** 3); d += ` L${SX(x).toFixed(1)} ${SY(y).toFixed(1)}`; } a.s('path', { d, fill: 'none', stroke: '#2563eb', 'stroke-width': 3 }, g); }
      else duongGap(a, g, T, X.map((x, i) => [x, v[i]]), '#93c5fd', 1.5, '5 4');
      if (kh >= 0) { duongGap(a, g, T, [[X[kh], v[kh]], [X[kh + 1], v[kh + 1]]], '#dc2626', 4); a.s('path', { d: `M${SX(X[kh])} ${SY(v[kh])} L${SX(X[kh + 1])} ${SY(v[kh])} L${SX(X[kh + 1])} ${SY(v[kh + 1])}`, fill: 'none', stroke: 'var(--sai)', 'stroke-dasharray': '4 3' }, g); a.chu(g, SX(X[kh + 1]) + 6, (SY(v[kh]) + SY(v[kh + 1])) / 2 + 4, 'ΔV', { 'font-size': 11, 'text-anchor': 'start', style: 'fill:var(--sai)' }); }
      // ống đo khí
      const V = v[kh >= 0 ? kh + 1 : 4]; a.s('rect', { x: 346, y: 40, width: 34, height: 200, rx: 6, fill: '#dbeafe', stroke: 'var(--kinhvien)', 'stroke-width': 2.4 }, g); a.s('rect', { x: 348, y: 42, width: 30, height: 196 * V / 50, rx: 4, fill: '#fff', opacity: .95 }, g); for (let i = 1; i < 10; i++) a.s('line', { x1: 370, x2: 379, y1: 42 + i * 19.6, y2: 42 + i * 19.6, stroke: '#64748b' }, g); a.chu(g, 363, 258, soVN(V) + ' cm^{3}', { 'font-size': 12 }); a.chu(g, 363, 28, 'O2', { 'font-size': 12 });
      P.forEach((c, i) => { c.setAttribute('cx', SX(X[i])); c.setAttribute('cy', SY(v[i])); c.setAttribute('fill', ok ? '#16a34a' : '#2563eb'); }); n.forEach((t, i) => { t.setAttribute('x', SX(X[i]) + (i < 4 ? 2 : -4)); t.setAttribute('y', SY(v[i]) - 15); t.textContent = i ? soVN(v[i]) : ''; });
    }
    const P = X.map((x, i) => a.s('circle', { r: i ? 11 : 6, stroke: '#fff', 'stroke-width': 2.5 }, gk)), n = X.map(() => a.chu(gk, 0, 0, '', { 'font-size': 12.5, style: 'pointer-events:none' }));
    P.forEach((c, i) => { if (i) a.keo(s, c, { di: p => { if (ok) return; v[i] = Math.max(0, Math.min(50, Math.round((o.y + o.h - p.y) / o.h * 50))); ve(); } }); });
    a.nhom('Bảng số liệu (SGK tr. 102, câu 3)').insertAdjacentHTML('beforeend', `<table class="bang"><tr><th>Thời gian (min)</th>${X.map(x => `<td>${x}</td>`).join('')}</tr><tr><th>V O<sub>2</sub> (cm<sup>3</sup>)</th>${D.map(x => `<td>${x}</td>`).join('')}</tr></table>`);
    const h = a.hang(a.nhom()); a.nut('✔ Kiểm tra', () => { const sai = X.filter((x, i) => Math.abs(v[i] - D[i]) > 1); if (!sai.length) { v = D.slice(); ok = true; a.bao('✅ Đúng cả 4 điểm. Đồ thị là đường cong <b>thoải dần</b>. Em chọn từng khoảng thời gian để tính tốc độ trung bình.'); } else a.bao(`Còn ${sai.length} điểm chưa đúng: ở ${sai.map(x => x + ' phút').join(', ')}.`); ve(); }, { vao: h });
    a.nut('👀 Đặt giúp em', () => { v = D.slice(); ok = true; ve(); a.bao('Đây là đồ thị đúng. Đường cong <b>thoải dần</b> về sau.'); }, { vao: h, phu: true }); a.nut('↺ Làm lại', () => { v = [0, 8, 8, 8, 8]; ok = false; kh = -1; ve(); a.bao('Em kéo các điểm xanh nhé.'); }, { vao: h, phu: true });
    a.chon([0, 1, 2, 3].map(i => [i, `${X[i]}–${X[i + 1]} phút`]), i => { kh = +i; if (!ok) { kh = -1; a.bao('Em vẽ đúng đồ thị trước đã nhé.'); } else a.bao(`v<sub>tb</sub> = (${D[kh + 1]} − ${D[kh]}) : 15 ≈ <b>${soVN((D[kh + 1] - D[kh]) / 15, 2)} cm<sup>3</sup>/min</b>`); ve(); }, { td: 'Tốc độ trung bình từng khoảng', imLang: true });
    ve(); a.bao('Em kéo các điểm xanh nhé.');
    a.ket(`<table class="bang"><tr><th>Khoảng (phút)</th><th>0–15</th><th>15–30</th><th>30–45</th><th>45–60</th></tr><tr><td>v<sub>tb</sub> (cm<sup>3</sup>/min)</td><td>1,07</td><td>0,93</td><td>0,67</td><td>0,53</td></tr></table><p>• Theo thời gian, tốc độ trung bình của phản ứng <b>giảm dần</b>, thể hiện ở đường cong ngày càng thoải.</p>`);
    a.hoi([{ h: 'Tốc độ trung bình trong khoảng 30–45 phút (V từ 30 lên 40 cm<sup>3</sup>) khoảng', d: ['0,67 cm<sup>3</sup>/min', '0,89 cm<sup>3</sup>/min', '10 cm<sup>3</sup>/min', '1,5 cm<sup>3</sup>/min'], dung: 0 }]);
  } },
] });
