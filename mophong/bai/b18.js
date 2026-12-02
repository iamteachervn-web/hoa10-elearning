/* Bài 18. Ôn tập chương 5 — 4 mô phỏng (số liệu: SGK Hoá 10 KNTT tr. 89–90) */
const DH18 = 'Δ_{r}H^{o}_{298}', DH18h = 'Δ<sub>r</sub>H<sup>o</sup><sub>298</sub>', DF18h = 'Δ<sub>f</sub>H<sup>o</sup><sub>298</sub>';
MP_NAP({ ma: '18', ds: [

/* ---------- 1. Nhiên liệu nào toả nhiều nhiệt ---------- */
{ id: 'nhien-lieu', ic: '🔥', ten: 'Cuộc thi đun nước: cùng khối lượng, nhiên liệu nào toả nhiều nhiệt hơn?',
  mo: 'Đốt cùng một khối lượng hai nhiên liệu để đun hai ấm nước. Nhiệt lượng tính từ biến thiên enthalpy trong SGK.',
  chay(a) {
    a.huong('Chọn nhiên liệu cho <b>ấm A</b> và <b>ấm B</b>, chỉnh khối lượng rồi bấm <b>Đốt</b>. Mỗi ấm chứa 1 kg nước ở 25 °C.');
    const NL = { CH4: ['methane', 'CH4', 890.3, 16, '#60a5fa'], C3H8: ['propane', 'C3H8', 2220, 44, '#38bdf8'], C4H10: ['butane', 'C4H10', 2874, 58, '#22d3ee'], C2H5OH: ['cồn ethanol', 'C2H5OH', 1365, 46, '#a78bfa'], mo: ['tristearin (mỡ lợn)', 'C57H110O6', 35807, 890, '#fbbf24'], C6H12O6: ['glucose', 'C6H12O6', 2803, 180, '#fb7185'] };
    const s = a.svg('0 0 400 290'), g = a.s('g', {}, s);
    let A = 'C2H5OH', B = 'mo', m = 6, hs = 80, t = 0, chay = false;
    const Q = k => NL[k][2] / NL[k][3] * m, dT = k => Q(k) * hs / 100 / 4.18;
    function am(cx, k, e, tt, ten) {
      const T = Math.min(100, 25 + dT(k) * e), soi = T >= 99.9, N = NL[k];
      a.chu(g, cx, 20, `Ấm ${ten}: ${N[0]}`, { 'font-size': 13, 'font-weight': 900 }); a.chu(g, cx, 36, N[1], { 'font-size': 12, class: 'mo' });
      // ấm
      a.s('path', { d: `M${cx - 52} 110 Q${cx - 60} 178 ${cx - 44} 188 L${cx + 44} 188 Q${cx + 60} 178 ${cx + 52} 110 Z`, fill: tronMau('#dbeafe', '#fecaca', (T - 25) / 75), stroke: 'var(--net2)', 'stroke-width': 3 }, g);
      a.s('path', { d: `M${cx + 52} 128 Q${cx + 78} 122 ${cx + 82} 96`, stroke: 'var(--net2)', 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }, g);
      a.s('path', { d: `M${cx - 46} 110 Q${cx} 92 ${cx + 46} 110 Z`, fill: 'var(--soft)', stroke: 'var(--net2)', 'stroke-width': 3 }, g); a.s('circle', { cx, cy: 97, r: 5, fill: 'var(--net2)' }, g);
      a.s('path', { d: `M${cx - 50} 112 Q${cx} 44 ${cx + 50} 112`, stroke: 'var(--net2)', 'stroke-width': 4, fill: 'none' }, g);
      if (T > 60) bongBong(a, g, cx - 40, cx + 40, 184, 120, soi ? 14 : 6, tt, { toc: soi ? 60 : 30 });
      if (soi) for (let i = 0; i < 3; i++) { const u = (tt * .8 + i / 3) % 1; a.s('circle', { cx: cx + 84 + u * 8, cy: 92 - u * 36, r: 4 + u * 6, fill: '#cbd5e1', opacity: (1 - u) * .8 }, g); }
      a.chu(g, cx, 158, soVN(T, 1) + ' °C', { 'font-size': 21, 'font-weight': 900, style: 'fill:#1e293b' });
      // lửa
      const lua = chay || (t > 0 && t < 1); if (lua && e < 1) for (let i = -2; i <= 2; i++) { const l = Math.sin(tt * 12 + i) * 3; a.s('path', { d: `M${cx + i * 15 - 7} 218 Q${cx + i * 15 - 8 + l} 204 ${cx + i * 15 + l} 193 Q${cx + i * 15 + 8 + l} 204 ${cx + i * 15 + 7} 218 Z`, fill: i % 2 ? '#f97316' : N[4], opacity: .85 }, g); }
      a.s('rect', { x: cx - 50, y: 218, width: 100, height: 8, rx: 3, fill: '#64748b' }, g);
      // thanh nhiệt
      a.s('rect', { x: cx - 80, y: 244, width: 160, height: 14, rx: 7, fill: 'var(--soft)', stroke: 'var(--line)' }, g); a.s('rect', { x: cx - 80, y: 244, width: Math.min(160, 160 * Q(k) * e / 600), height: 14, rx: 7, fill: '#f97316' }, g);
      a.chu(g, cx, 276, `toả ra ${soVN(Q(k) * e, 1)} kJ`, { 'font-size': 13 });
    }
    a.lap((dt, tt) => { if (chay) { t = Math.min(1, t + dt * .22); if (t >= 1) { chay = false; noi(); } } g.innerHTML = ''; am(96, A, t, tt, 'A'); am(294, B, t, tt, 'B'); });
    function noi() { const f = k => `${ctHTML(NL[k][1])}: ${soVN(NL[k][2])} : ${NL[k][3]} = <b>${soVN(NL[k][2] / NL[k][3], 2)} kJ/g</b>`;
      if (t < 1) a.bao(`Mỗi ấm dùng <b>${m} g</b> nhiên liệu. Em đoán ấm nào nóng hơn? Nhiệt toả ra khi đốt 1 g:<br>${f(A)}<br>${f(B)}`);
      else { const a1 = Q(A), b1 = Q(B); a.bao(`Đốt ${m} g mỗi loại: A toả <b>${soVN(a1, 1)} kJ</b>, B toả <b>${soVN(b1, 1)} kJ</b>${A === B ? '.' : ` ⇒ <b>${NL[a1 > b1 ? A : B][0]}</b> toả nhiều nhiệt hơn, gấp ${soVN(Math.max(a1, b1) / Math.min(a1, b1), 2)} lần.`}<br>Nước nhận ${hs}% nhiệt lượng này.`); } }
    const lai = () => { t = 0; chay = false; noi(); };
    const ds = Object.keys(NL).map(k => [k, NL[k][0]]);
    a.chon(ds, k => { A = k; lai(); }, { td: 'Nhiên liệu ấm A', dau: A, imLang: true }); a.chon(ds, k => { B = k; lai(); }, { td: 'Nhiên liệu ấm B', dau: B, imLang: true });
    a.thanh({ td: 'Khối lượng nhiên liệu', min: 1, max: 10, gt: 6, don: ' g', fn: v => { m = v; lai(); } }); a.thanh({ td: 'Phần nhiệt nước nhận được', min: 20, max: 100, buoc: 10, gt: 80, don: ' %', fn: v => { hs = v; lai(); } });
    const h = a.hang(a.nhom()); a.nut('🔥 Đốt', () => { t = 0; chay = true; noi(); }, { vao: h }); a.nut('↺ Làm lại', lai, { vao: h, phu: true });
    noi();
    a.ket(`<p>• Nhiệt toả ra khi đốt 1 g = |${DH18h}| : M. Muốn so sánh nhiên liệu theo <b>khối lượng</b> phải quy về cùng số gam.</p>
      <p>• 1 kg cồn toả khoảng 29 673,9 kJ; 1 kg tristearin toả khoảng 40 232,6 kJ ⇒ mỡ lợn cháy toả nhiều nhiệt hơn cồn (SGK tr. 90, câu 6).</p>
      <p>• Glucose: cơ thể oxi hoá 1 mol glucose nhận tối đa 2 803,0 kJ (câu 3).</p><p class="ghi">Nước nóng lên tính theo nhiệt dung riêng 4,18 J/(g·K).</p>`);
    a.hoi([{ h: 'Đốt 1 g chất nào dưới đây toả nhiều nhiệt nhất?', d: ['ethanol (1 365 kJ/mol, M = 46)', 'methane (890,3 kJ/mol, M = 16)', 'glucose (2 803 kJ/mol, M = 180)', 'butane (2 874 kJ/mol, M = 58)'], dung: 1, g: '890,3 : 16 ≈ 55,6 kJ/g, lớn nhất.' }]);
  } },

/* ---------- 2. Chất nào bền hơn ---------- */
{ id: 'do-ben', ic: '💎', ten: 'Kéo mức năng lượng: dạng nào bền hơn?',
  mo: 'Phosphorus đỏ – trắng, kim cương – graphite. Kéo mức năng lượng của sản phẩm sao cho đúng với ΔrH của SGK.',
  chay(a) {
    a.huong('<b>Kéo vạch xanh</b> (sản phẩm) lên hoặc xuống cho đúng Δ<sub>r</sub>H đề cho, rồi bấm <b>Kiểm tra</b>. Dạng có mức năng lượng <b>thấp hơn</b> thì <b>bền hơn</b>.');
    const C = [{ t: 'P đỏ → P trắng', l: 'P (đỏ)', r: 'P (trắng)', h: 17.6, m: ['#b91c1c', '#fef9c3'] }, { t: 'kim cương → graphite', l: 'C (kim cương)', r: 'C (graphite)', h: -1.9, m: ['#bae6fd', '#374151'] }];
    const s = a.svg('0 0 400 290'), g = a.s('g', {}, s), gk = a.s('g', {}, s);
    let k = 0, v = 0, kq = '';
    const Y0 = 150, sc = () => k === 0 ? 4.4 : 30, gh = () => k === 0 ? 24 : 3.5, Y = x => Y0 - x * sc();
    function ve() {
      g.innerHTML = ''; const P = C[k], y = Y(v);
      a.s('rect', { x: 4, y: 4, width: 392, height: 282, rx: 16, fill: v < 0 ? '#fb923c' : v > 0 ? '#60a5fa' : 'none', opacity: .12 }, g);
      a.s('path', { d: 'M28 276 L28 18 M28 18 l-5 9 M28 18 l5 9', stroke: 'var(--net)', 'stroke-width': 2, fill: 'none' }, g); a.chu(g, 38, 24, 'mức năng lượng', { 'font-size': 11, 'text-anchor': 'start' });
      a.s('line', { x1: 44, x2: 180, y1: Y0, y2: Y0, stroke: '#7c3aed', 'stroke-width': 5, 'stroke-linecap': 'round' }, g); a.s('line', { x1: 180, x2: 384, y1: Y0, y2: Y0, stroke: 'var(--net2)', 'stroke-dasharray': '4 4' }, g);
      a.s('circle', { cx: 112, cy: Y0 - 26, r: 17, fill: P.m[0], stroke: 'var(--net2)', 'stroke-width': 1.5 }, g); a.chu(g, 112, Y0 + 20, P.l, { 'font-size': 13 });
      a.s('circle', { cx: 310, cy: y - 26, r: 17, fill: P.m[1], stroke: 'var(--net2)', 'stroke-width': 1.5 }, g); a.chu(g, 310, y + 24, P.r, { 'font-size': 13 });
      if (Math.abs(v) > gh() * .06) muiTen(a, g, 226, Y0, 226, y, v < 0 ? '#ea580c' : '#2563eb', 5);
      if (v) a.chu(g, 218, (Y0 + y) / 2 + 4, dauSo(v, 1) + ' kJ', { 'font-size': 13, 'text-anchor': 'end', style: 'fill:' + (v < 0 ? 'var(--pri)' : 'var(--xanh)') });
      vach.setAttribute('y', y - 6); tay.setAttribute('y', y - 34);
      a.chu(g, 200, 280, `Đề cho: ${P.t},  ${DH18} = ${dauSo(P.h)} kJ`, { 'font-size': 13 });
    }
    const tay = a.s('rect', { x: 238, width: 150, height: 66, fill: 'transparent' }, gk), vach = a.s('rect', { x: 246, width: 134, height: 12, rx: 6, fill: '#0ea5e9', stroke: '#0369a1', 'stroke-width': 2 }, gk);
    const di = p => { v = Math.max(-gh(), Math.min(gh(), Math.round((Y0 - p.y) / sc() * 10) / 10)); if (v === 0) v = 0; kq = ''; ve(); noi(); };
    a.keo(s, tay, { di }); a.keo(s, vach, { di });
    function noi() { const P = C[k]; a.bao(kq || `Mức năng lượng sản phẩm đang ${v > 0 ? '<b>cao hơn</b> chất đầu ⇒ phản ứng <b>thu nhiệt</b>, sản phẩm kém bền hơn' : v < 0 ? '<b>thấp hơn</b> chất đầu ⇒ phản ứng <b>toả nhiệt</b>, sản phẩm bền hơn' : 'ngang chất đầu'}. Hiện ${DH18h} = ${dauSo(v, 1)} kJ.`); }
    a.chon(C.map((c, i) => [i, c.t]), i => { k = +i; v = 0; kq = ''; ve(); noi(); }, { td: 'Quá trình', dau: 0, imLang: true });
    const h = a.hang(a.nhom());
    a.nut('− 0,1', () => { v = Math.max(-gh(), Math.round((v - .1) * 10) / 10); kq = ''; ve(); noi(); }, { vao: h, phu: true, nho: true }); a.nut('+ 0,1', () => { v = Math.min(gh(), Math.round((v + .1) * 10) / 10); kq = ''; ve(); noi(); }, { vao: h, phu: true, nho: true });
    a.nut('✔ Kiểm tra', () => { const P = C[k]; kq = Math.abs(v - P.h) < .051 ? `✅ Đúng! ${DH18h} = ${dauSo(P.h)} kJ ${P.h > 0 ? '> 0: <b>thu nhiệt</b>. ' : '< 0: <b>toả nhiệt</b>. '}${k === 0 ? 'P trắng có mức năng lượng cao hơn ⇒ <b>P đỏ bền hơn P trắng</b>.' : 'Graphite có mức năng lượng thấp hơn ⇒ <b>graphite bền hơn kim cương</b> (ở điều kiện chuẩn).'}` : `Chưa khớp: đề cho ${dauSo(P.h)} kJ, vạch đang ở ${dauSo(v, 1)} kJ. ${v * P.h < 0 ? 'Em xem lại <b>dấu</b>: ' + (P.h > 0 ? 'số dương thì đi lên.' : 'số âm thì đi xuống.') : 'Em chỉnh thêm một chút nhé.'}`; ve(); noi(); }, { vao: h });
    ve(); noi();
    a.ket(`<p>• Δ<sub>r</sub>H &gt; 0: sản phẩm có mức năng lượng <b>cao hơn</b> chất đầu ⇒ sản phẩm <b>kém bền</b> hơn.</p><p>• Δ<sub>r</sub>H &lt; 0: sản phẩm có mức năng lượng <b>thấp hơn</b> ⇒ sản phẩm <b>bền</b> hơn.</p>
      <p>• P (đỏ) → P (trắng) ${DH18h} = +17,6 kJ ⇒ P đỏ bền hơn. C (kim cương) → C (graphite) ${DH18h} = −1,9 kJ ⇒ graphite bền hơn, nên nhiệt tạo thành của CO<sub>2</sub> tính từ graphite.</p>`);
    a.hoi([{ h: 'P (s, đỏ) → P (s, trắng) có ' + DH18h + ' = +17,6 kJ chứng tỏ phản ứng', d: ['thu nhiệt, P đỏ bền hơn P trắng', 'thu nhiệt, P trắng bền hơn P đỏ', 'toả nhiệt, P đỏ bền hơn P trắng', 'toả nhiệt, P trắng bền hơn P đỏ'], dung: 0 }]);
  } },

/* ---------- 3. Tìm nhiệt tạo thành chưa biết ---------- */
{ id: 'tim-nhiet-tao-thanh', ic: '🧩', ten: 'Tìm nhiệt tạo thành còn thiếu (CO, CH₄) bằng sơ đồ ba mức',
  mo: 'Biết ΔrH của phản ứng và nhiệt tạo thành của sản phẩm. Kéo mức năng lượng của chất đầu cho tới khi mũi tên khớp số liệu.',
  chay(a) {
    a.huong('Vạch tím là mức của chất đầu, đúng bằng nhiệt tạo thành em cần tìm. <b>Kéo vạch tím</b> (hoặc dùng các nút) tới khi mũi tên đỏ bằng Δ<sub>r</sub>H đề cho.');
    const B = [{ t: 'CO', l: 'CO(g) + ½O2(g)', r: 'CO2(g)', sp: -393.5, h: -283.0, kt: '−393,5', dc: 'C (graphite) + O2(g)' },
      { t: 'CH4', l: 'CH4(g) + 2O2(g)', r: 'CO2(g) + 2H2O(l)', sp: -965.1, h: -890.3, kt: '−393,5 + 2·(−285,8) = −965,1', dc: 'C (graphite) + 2H2(g) + 2O2(g)' }];
    const s = a.svg('0 0 400 290'), g = a.s('g', {}, s), gk = a.s('g', {}, s);
    let k = 0, v = -50;
    const y0 = 62;
    const yy = x => y0 + (-x) * 178 / (-B[k].sp);
    function ve() {
      g.innerHTML = ''; const P = B[k], y = yy(v), yB = yy(P.sp), h = P.sp - v, ok = Math.abs(h - P.h) < .051;
      a.s('path', { d: 'M22 278 L22 18 M22 18 l-5 9 M22 18 l5 9', stroke: 'var(--net)', 'stroke-width': 2, fill: 'none' }, g); a.chu(g, 32, 22, 'enthalpy (kJ)', { 'font-size': 10.5, 'text-anchor': 'start' });
      a.s('line', { x1: 60, x2: 386, y1: y0, y2: y0, stroke: '#16a34a', 'stroke-width': 4 }, g); a.chu(g, 223, y0 - 9, P.dc + ' : mức 0', { 'font-size': 12 });
      a.s('line', { x1: 180, x2: 386, y1: yB, y2: yB, stroke: '#0e7490', 'stroke-width': 4 }, g); a.chu(g, 283, yB + 18, P.r, { 'font-size': 12.5 }); a.chu(g, 283, yB + 34, P.kt, { 'font-size': 11, style: 'fill:#0e7490' });
      muiTen(a, g, 372, y0, 372, yB, '#16a34a', 3); a.chu(g, 366, (y0 + yB) / 2 + 4, soVN(P.sp), { 'font-size': 11.5, 'text-anchor': 'end', style: 'fill:var(--dung)' });
      if (Math.abs(y - y0) > 9) muiTen(a, g, 90, y0, 90, y, '#7c3aed', 3); a.chu(g, 100, (y0 + y) / 2 + 4 + (Math.abs(y - y0) < 24 ? -2 : 0), Math.abs(y - y0) < 20 ? '' : `Δ_{f}H(${P.t}) = ${soVN(v, 1)}`, { 'font-size': 11.5, 'text-anchor': 'start', style: 'fill:var(--tim)' });
      muiTen(a, g, 240, y, 240, yB, ok ? '#16a34a' : '#dc2626', 5); a.chu(g, 248, (y + yB) / 2 + 5, soVN(Math.round(h * 10) / 10, 1) + ' kJ' + (ok ? ' ✓' : ''), { 'font-size': 13, 'text-anchor': 'start', style: 'fill:' + (ok ? 'var(--dung)' : 'var(--sai)') });
      a.s('line', { x1: 210, x2: 260, y1: y, y2: y, stroke: '#7c3aed', 'stroke-dasharray': '4 3' }, g);
      a.chu(g, 118, y + 22, P.l, { 'font-size': 12.5 });
      vach.setAttribute('y', y - 6); tay.setAttribute('y', y - 26);
      a.bao(ok ? `✅ Khớp! Mũi tên đỏ đúng bằng ${soVN(P.h, 1)} kJ ⇒ ${DF18h}(${ctHTML(P.t)}) = ${soVN(P.sp, 1)} − (${soVN(P.h, 1)}) = <b>${soVN(P.sp - P.h, 1)} kJ/mol</b>.` : `Đề cho ${DH18h} = <b>${soVN(P.h, 1)} kJ</b>. Mũi tên đỏ đang là ${soVN(Math.round(h * 10) / 10, 1)} kJ ⇒ cần ${h > P.h ? '<b>nâng</b> vạch tím lên' : '<b>hạ</b> vạch tím xuống'}.`);
    }
    const tay = a.s('rect', { x: 40, width: 170, height: 52, fill: 'transparent' }, gk), vach = a.s('rect', { x: 46, width: 160, height: 12, rx: 6, fill: '#a78bfa', stroke: '#6d28d9', 'stroke-width': 2 }, gk);
    const dat = x => { v = Math.max(B[k].sp * .6, Math.min(-5, Math.round(x * 10) / 10)); ve(); }, di = p => dat(Math.round(-(p.y - y0) * (-B[k].sp) / 178));
    a.keo(s, tay, { di }); a.keo(s, vach, { di });
    a.chon(B.map((c, i) => [i, 'Tìm Δ<sub>f</sub>H của ' + ctHTML(c.t)]), i => { k = +i; v = i == 0 ? -50 : -250; ve(); }, { td: 'Bài toán', dau: 0, imLang: true });
    const h = a.hang(a.nhom('Chỉnh mức của chất đầu (kJ)'));
    [['−10', -10], ['−1', -1], ['−0,1', -.1], ['+0,1', .1], ['+1', 1], ['+10', 10]].forEach(([t, d]) => a.nut(t, () => dat(v + d), { vao: h, nho: true, phu: d < 0 }));
    ve();
    a.ket(`<p>• ${DH18h} = Σ${DF18h}(sp) − Σ${DF18h}(cđ) ⇒ biết ${DH18h} và nhiệt tạo thành của sản phẩm thì tìm được nhiệt tạo thành của chất đầu.</p>
      <p>• CO: −283,0 = −393,5 − x ⇒ x = <b>−110,5 kJ/mol</b>.</p><p>• CH<sub>4</sub>: −890,3 = (−393,5) + 2·(−285,8) − x ⇒ x = <b>−74,8 kJ/mol</b>. Lưu ý ${DF18h}(O<sub>2</sub>) = 0.</p>`);
    a.hoi([{ h: `CO(g) + ½O<sub>2</sub>(g) → CO<sub>2</sub>(g) có ${DH18h} = −283,0 kJ; ${DF18h}(CO<sub>2</sub>) = −393,5 kJ/mol. Nhiệt tạo thành chuẩn của CO là`, d: ['−110,5 kJ/mol', '+110,5 kJ/mol', '−141,5 kJ/mol', '−221,0 kJ/mol'], dung: 0 }]);
  } },

/* ---------- 4. Bình gas ---------- */
{ id: 'binh-gas', ic: '🛢️', ten: 'Một bình gas dùng được bao nhiêu ngày?',
  mo: 'Bình gas chứa propane và butane. Đổi tỉ lệ, khối lượng, hiệu suất để xem số ngày dùng (SGK tr. 90, câu 8).',
  chay(a) {
    a.huong('Chỉnh các thanh trượt rồi bấm <b>Dùng gas</b> để xem mức gas giảm theo từng ngày. Số liệu ban đầu đúng theo câu 8 SGK.');
    const s = a.svg('0 0 400 280'), g = a.s('g', {}, s);
    let m = 12, r = 2, can = 10000, hs = 80, ngay = 0, chay = false;
    const tinh = () => { const x = m * 1000 / (44 + 58 * r), Q = x * 2220 + x * r * 2874, moi = can / (hs / 100); return { x, y: x * r, Q, moi, so: Q / moi }; };
    a.lap((dt, tt) => {
      const K = tinh(); if (chay) { ngay = Math.min(K.so, ngay + dt * K.so / 6); if (ngay >= K.so) { chay = false; } }
      g.innerHTML = ''; const f = 1 - ngay / K.so, H = 150;
      a.s('rect', { x: 78, y: 34, width: 54, height: 30, rx: 8, fill: 'none', stroke: '#64748b', 'stroke-width': 6 }, g); a.s('rect', { x: 96, y: 22, width: 18, height: 18, rx: 4, fill: '#475569' }, g);
      a.s('path', { d: 'M46 84 Q46 60 72 60 L138 60 Q164 60 164 84 L164 236 Q164 252 148 252 L62 252 Q46 252 46 236 Z', fill: '#fee2e2', stroke: '#b91c1c', 'stroke-width': 4 }, g);
      a.s('path', { d: `M50 ${92 + H * (1 - f)} Q78 ${88 + H * (1 - f) + Math.sin(tt * 3) * 3} 105 ${92 + H * (1 - f)} T160 ${92 + H * (1 - f)} L160 236 Q160 248 148 248 L62 248 Q50 248 50 236 Z`, fill: '#f87171', opacity: f > .005 ? .85 : 0 }, g);
      a.chu(g, 105, 180, soVN(Math.max(0, m * f), 1) + ' kg', { 'font-size': 21, 'font-weight': 900, style: 'fill:#450a0a' });
      a.chu(g, 105, 270, `${soVN(Math.round(K.x * 10) / 10)} mol C3H8 + ${soVN(Math.round(K.y * 10) / 10)} mol C4H10`, { 'font-size': 10.5, class: 'mo' });
      // bếp
      a.s('path', { d: 'M132 34 Q186 34 186 110 Q186 204 222 205', stroke: '#f97316', 'stroke-width': 5, fill: 'none' }, g); a.s('rect', { x: 206, y: 168, width: 150, height: 16, rx: 4, fill: '#475569' }, g); a.s('rect', { x: 222, y: 184, width: 118, height: 42, rx: 6, fill: '#64748b' }, g);
      if (chay) for (let i = -2; i <= 2; i++) { const l = Math.sin(tt * 12 + i) * 3; a.s('path', { d: `M${281 + i * 18 - 7} 168 Q${281 + i * 18 - 8 + l} 154 ${281 + i * 18 + l} 143 Q${281 + i * 18 + 8 + l} 154 ${281 + i * 18 + 7} 168 Z`, fill: '#3b82f6', opacity: .85 }, g); }
      a.s('path', { d: 'M236 100 L326 100 L320 142 L242 142 Z', fill: '#cbd5e1', stroke: '#64748b', 'stroke-width': 2 }, g); a.s('path', { d: 'M326 108 L366 102', stroke: '#1e293b', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
      a.chu(g, 288, 72, `Ngày thứ ${Math.ceil(ngay) || 0}`, { 'font-size': 22, 'font-weight': 900 }); a.chu(g, 281, 250, `mỗi ngày đốt ${soVN(Math.round(K.moi))} kJ`, { 'font-size': 12 });
      a.chu(g, 281, 268, `(nồi nhận ${soVN(can)} kJ, hiệu suất ${hs}%)`, { 'font-size': 11, class: 'mo' });
    });
    function noi() { const K = tinh(); a.bao(`Gọi n(C<sub>3</sub>H<sub>8</sub>) = a mol, n(C<sub>4</sub>H<sub>10</sub>) = ${r}a mol: 44a + 58·${r}a = ${soVN(m * 1000)} ⇒ a ≈ ${soVN(K.x, 1)}.<br>Nhiệt toả ra: ${soVN(K.x, 1)}·2 220 + ${soVN(K.y, 1)}·2 874 ≈ <b>${soVN(Math.round(K.Q))} kJ</b>.<br>Số ngày = ${soVN(Math.round(K.Q))} : (${soVN(can)} : ${soVN(hs / 100)}) ≈ <b>${soVN(K.so, 1)} ngày</b>.`); }
    const lai = () => { ngay = 0; chay = false; noi(); };
    a.thanh({ td: 'Khối lượng gas', min: 6, max: 45, gt: 12, don: ' kg', fn: v => { m = v; lai(); } }); a.thanh({ td: 'Tỉ lệ mol propane : butane', min: 1, max: 4, gt: 2, hien: v => '1 : ' + v, fn: v => { r = v; lai(); } });
    a.thanh({ td: 'Nhiệt cần mỗi ngày', min: 5000, max: 20000, buoc: 1000, gt: 10000, hien: v => soVN(v) + ' kJ', fn: v => { can = v; lai(); } }); a.thanh({ td: 'Hiệu suất hấp thụ nhiệt', min: 40, max: 100, buoc: 5, gt: 80, don: ' %', fn: v => { hs = v; lai(); } });
    const h = a.hang(a.nhom()); a.nut('🔥 Dùng gas', () => { ngay = 0; chay = true; }, { vao: h }); a.nut('↺ Làm lại', lai, { vao: h, phu: true });
    noi();
    a.ket(`<p>• Với 12 kg gas, tỉ lệ mol 1 : 2: a = 75 mol, 2a = 150 mol; Q = 75·2 220 + 150·2 874 = <b>597 600 kJ</b>.</p><p>• Mỗi ngày cần đốt 10 000 : 0,8 = 12 500 kJ ⇒ 597 600 : 12 500 = 47,808 ≈ <b>48 ngày</b>.</p>
      <p>• Hiệu suất càng thấp thì càng tốn gas: đun nhỏ lửa, đậy vung, lau sạch đáy nồi giúp tiết kiệm nhiên liệu.</p>`);
    a.hoi([{ h: 'Hiệu suất hấp thụ nhiệt giảm từ 80% xuống 40% thì số ngày dùng bình gas', d: ['tăng gấp đôi', 'giảm còn một nửa', 'không đổi', 'giảm 40 ngày'], dung: 1 }]);
  } },
] });
