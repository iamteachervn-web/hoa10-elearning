/* Bài 17. Biến thiên enthalpy trong các phản ứng hoá học — 4 mô phỏng (số liệu: SGK Hoá 10 KNTT tr. 81–88, Bảng 12.2, Bảng 17.1) */
const DH = 'Δ_{r}H^{o}_{298}', DHh = 'Δ<sub>r</sub>H<sup>o</sup><sub>298</sub>', DFh = 'Δ<sub>f</sub>H<sup>o</sup><sub>298</sub>';
MP_NAP({ ma: '17', ds: [

/* ---------- 1. Theo dõi nhiệt độ ---------- */
{ id: 'toa-thu-nhiet', ic: '🌡️', ten: 'Thí nghiệm ảo: phản ứng toả nhiệt hay thu nhiệt?',
  mo: 'Trung hoà HCl bằng NaOH, tôi vôi, thả viên sủi vitamin C. Đọc nhiệt kế và đường nhiệt độ để kết luận.',
  chay(a) {
    a.huong('Chọn thí nghiệm, dự đoán nhiệt độ tăng hay giảm rồi bấm <b>Bắt đầu</b>. Mũi tên cho biết nhiệt đi từ đâu đến đâu.');
    const TN = {
      th: { t: 'HCl + NaOH', pt: 'HCl + NaOH → NaCl + H2O', mau: '#dbeafe', d: () => 6.85 * cm, tg: 5, mi: 24, ma: 33, vy: [25, 27, 29, 31, 33] },
      voi: { t: 'Tôi vôi', pt: 'CaO + H2O → Ca(OH)2', mau: '#f1f5f9', d: () => 25, tg: 9, mi: 20, ma: 55, vy: [25, 35, 45, 55] },
      sui: { t: 'Viên sủi vitamin C', pt: 'viên sủi tan, có khí CO2 thoát ra', mau: '#fef3c7', d: () => -3, tg: 9, mi: 20, ma: 27, vy: [21, 23, 25, 27] } };
    const s = a.svg('0 0 400 290'), g = a.s('g', {}, s);
    let k = 'th', cm = .5, t = -1, diem = [];
    const T0 = 25, Tt = () => t <= 1.5 ? T0 : T0 + TN[k].d() * (1 - Math.exp(-(t - 1.5) / TN[k].tg * 3));
    function ve(tt) {
      g.innerHTML = ''; const P = TN[k], T = Tt(), d = T - T0, f = Math.max(0, Math.min(1, t / 1.5)), ok = t > 1.5;
      // hào quang nhiệt
      const manh = Math.min(1, Math.abs(d) / Math.max(1, Math.abs(P.d()))) * (ok ? 1 : 0);
      if (manh > .05) a.s('ellipse', { cx: 95, cy: 195, rx: 88, ry: 84, fill: d > 0 ? '#fb923c' : '#60a5fa', opacity: .22 * manh }, g);
      cocTT(a, g, 40, 110, 110, 140, { muc: k === 'th' ? .32 + .32 * f : .62, mau: P.mau });
      nhietKe(a, g, 95, 52, 162, T, P.mi, P.ma);
      hopChu(a, g, 112, 44, 66, 26, '#fff', '#dc2626'); a.chu(g, 145, 62, soVN(T, 1) + ' °C', { 'font-size': 13.5, 'font-weight': 900, style: 'fill:#b91c1c' });
      // rót / thả
      if (k === 'th') { if (t < 1.5) { const go = t < 0 ? -20 : -20 - 58 * Math.min(1, f * 2); const p = a.s('g', { transform: `translate(26 70) rotate(${-go})` }, g); a.s('rect', { x: -9, y: -30, width: 18, height: 56, rx: 3, fill: '#fff', 'fill-opacity': .6, stroke: 'var(--kinhvien)', 'stroke-width': 2 }, p); a.s('rect', { x: -7, y: -8 + f * 20, width: 14, height: 32 - f * 20, fill: '#bfdbfe' }, p);
        if (t > .3) a.s('path', { d: 'M54 70 Q60 90 60 150', stroke: '#60a5fa', 'stroke-width': 4, fill: 'none', opacity: .8 }, g); } }
      else { const yv = t < 0 ? 84 : Math.min(236, 84 + f * 152), r = ok ? Math.max(0, 1 - (t - 1.5) / P.tg) : 1;
        if (r > .03) { if (k === 'voi') a.s('path', { d: `M${62} ${yv} l${8 * r} ${-12 * r} l${14 * r} ${2 * r} l${6 * r} ${10 * r} l${-10 * r} ${6 * r} Z`, fill: '#f8fafc', stroke: '#94a3b8' }, g); else a.s('rect', { x: 58, y: yv - 4, width: 24, height: 8 * r + 2, rx: 3, fill: '#f59e0b', stroke: '#b45309' }, g); } }
      if (ok && k === 'sui' && t < 1.5 + P.tg) bongBong(a, g, 52, 92, 236, 168, 16, tt, { toc: 55 });
      if (ok && k === 'voi') { if (t < 1.5 + P.tg) bongBong(a, g, 50, 130, 238, 168, 10, tt, { toc: 30 }); for (let i = 0; i < 5; i++) { const u = (tt * .5 + i / 5) % 1; a.s('path', { d: `M${52 + i * 18} ${108 - u * 50} q5 -8 0 -16 q-5 -8 0 -16`, stroke: '#94a3b8', 'stroke-width': 2, fill: 'none', opacity: (1 - u) * manh * .8 }, g); } if (ok) a.s('rect', { x: 43, y: 238, width: 104, height: 9, rx: 4, fill: '#fff', opacity: .9 * Math.min(1, (t - 1.5) / P.tg) }, g); }
      if (manh > .2) for (let i = 0; i < 3; i++) { const u = (tt * .8 + i / 3) % 1, y = 150 + i * 38; if (d > 0) { muiTen(a, g, 36 - u * 12, y, 12 - u * 8, y, '#ea580c', 3); muiTen(a, g, 154 + u * 12, y, 178 + u * 8, y, '#ea580c', 3); } else { muiTen(a, g, 8 + u * 12, y, 32 + u * 4, y, '#2563eb', 3); muiTen(a, g, 186 - u * 12, y, 158 - u * 4, y, '#2563eb', 3); } }
      a.chu(g, 95, 268, k === 'th' ? `50 mL HCl + 50 mL NaOH (${soVN(cm, 1)} M)` : k === 'voi' ? 'vôi sống CaO + nước' : 'viên sủi + nước', { 'font-size': 10.5, class: 'mo' });
      a.chu(g, 95, 283, P.pt, { 'font-size': 11 });
      // đồ thị
      const tr = truc(a, g, { x: 232, y: 50, w: 150, h: 170, x0: 0, x1: 14, y0: P.mi, y1: P.ma, vy: P.vy, tx: 'thời gian →', ty: 'Nhiệt độ (°C)' });
      a.s('line', { x1: 232, x2: 382, y1: tr.Y(25), y2: tr.Y(25), stroke: '#94a3b8', 'stroke-dasharray': '4 4' }, g);
      if (diem.length > 1) duongGap(a, g, tr, diem, d > 0 ? '#ea580c' : '#2563eb', 3);
      if (diem.length) { const c = diem[diem.length - 1]; a.s('circle', { cx: tr.X(c[0]), cy: tr.Y(c[1]), r: 5, fill: d >= 0 ? '#ea580c' : '#2563eb' }, g); }
    }
    function noi() { const P = TN[k], d = P.d();
      if (t < 0) a.bao('Nhiệt độ ban đầu <b>25,0 °C</b>. Em đoán xem nhiệt độ sẽ tăng hay giảm?');
      else if (t < 13.9) a.bao('Đang theo dõi nhiệt độ…');
      else a.bao(d > 0 ? `Nhiệt độ <b>tăng</b> từ 25,0 °C lên khoảng ${soVN(25 + d, 1)} °C: phản ứng <b>giải phóng</b> nhiệt ra môi trường ⇒ phản ứng <b>toả nhiệt</b>.` : `Nhiệt độ <b>giảm</b> từ 25,0 °C xuống khoảng ${soVN(25 + d, 1)} °C: phản ứng <b>hấp thụ</b> nhiệt của môi trường ⇒ phản ứng <b>thu nhiệt</b>.`); }
    a.lap((dt, tt) => { if (t >= 0 && t < 14) { t = Math.min(14, t + dt * 1.6); diem.push([t, Tt()]); noi(); } ve(tt); });
    const dat = () => { t = -1; diem = []; tC.el.closest('.nhom').hidden = k !== 'th'; noi(); };
    a.chon(Object.keys(TN).map(x => [x, TN[x].t]), x => { k = x; dat(); }, { td: 'Thí nghiệm', dau: 'th', imLang: true });
    const tC = a.thanh({ td: 'Nồng độ mỗi dung dịch', min: .1, max: 1, buoc: .1, gt: .5, don: ' M', fn: v => { cm = v; t = -1; diem = []; noi(); } });
    const h = a.hang(a.nhom());
    a.nut('▶ Bắt đầu', () => { t = 0; diem = [[0, 25]]; noi(); }, { vao: h }); a.nut('↺ Làm lại', dat, { vao: h, phu: true });
    dat();
    a.ket(`<p>• <b>Phản ứng toả nhiệt</b> giải phóng năng lượng dưới dạng nhiệt: môi trường <b>nóng lên</b> (trung hoà HCl – NaOH, tôi vôi, đốt than…).</p>
      <p>• <b>Phản ứng thu nhiệt</b> hấp thụ năng lượng dưới dạng nhiệt: môi trường <b>lạnh đi</b> (viên sủi tan trong nước, nhiệt phân đá vôi…).</p>
      <p>• Dung dịch acid, base càng loãng thì nhiệt toả ra càng ít, nhiệt độ tăng càng ít.</p>
      <p class="ghi">Đường nhiệt độ của phản ứng trung hoà tính gần đúng với nhiệt toả ra khoảng 57 kJ cho 1 mol nước tạo thành; hai thí nghiệm còn lại là số minh hoạ.</p>`);
    a.hoi([{ h: 'Viên sủi vitamin C tan làm nước trong cốc mát hơn. Quá trình này', d: ['toả nhiệt', 'thu nhiệt', 'không trao đổi nhiệt với môi trường', 'toả nhiệt rồi mới thu nhiệt'], dung: 1, g: 'Nước mát đi vì nhiệt của nước bị lấy vào.' },
      { h: 'Thay HCl 0,5 M và NaOH 0,5 M bằng dung dịch 0,1 M (cùng thể tích) thì nhiệt độ tăng', d: ['nhiều hơn', 'ít hơn', 'như cũ', 'không tăng, mà giảm'], dung: 1, g: 'Số mol phản ứng ít hơn nên nhiệt toả ra ít hơn.' }]);
  } },

/* ---------- 2. Phương trình nhiệt hoá học ---------- */
{ id: 'so-do-enthalpy', ic: '📉', ten: 'Đọc phương trình nhiệt hoá học bằng sơ đồ enthalpy',
  mo: 'Dấu của ΔrH cho biết toả hay thu nhiệt, trị số cho biết nhiều hay ít. Đổi số mol để tính nhiệt lượng.',
  chay(a) {
    a.huong('Chọn phản ứng, kéo <b>số mol</b> rồi bấm <b>Cho phản ứng xảy ra</b>. Xem mức enthalpy đi lên hay đi xuống và môi trường nóng lên hay lạnh đi.');
    const PU = [
      { t: 'Đốt CH4', l: 'CH4(g) + 2O2(g)', r: 'CO2(g) + 2H2O(l)', h: -890, c: 'CH4', hs: 1 },
      { t: 'Đốt CH3OH', l: 'CH3OH(l) + 3/2O2(g)', r: 'CO2(g) + 2H2O(l)', h: -726, c: 'CH3OH', hs: 1 },
      { t: 'Đốt H2', l: '2H2(g) + O2(g)', r: '2H2O(l)', h: -571.6, c: 'H2', hs: 2 },
      { t: 'Đốt C', l: 'C(graphite) + O2(g)', r: 'CO2(g)', h: -393.5, c: 'C', hs: 1 },
      { t: 'Đốt CO', l: 'CO(g) + 1/2O2(g)', r: 'CO2(g)', h: -283, c: 'CO', hs: 1 },
      { t: 'Nung CaCO3', l: 'CaCO3(s)', r: 'CaO(s) + CO2(g)', h: 176, c: 'CaCO3', hs: 1 },
      { t: 'Nung Cu(OH)2', l: 'Cu(OH)2(s)', r: 'CuO(s) + H2O(l)', h: 9, c: 'Cu(OH)2', hs: 1 } ];
    const s = a.svg('0 0 400 290'), g = a.s('g', {}, s);
    let k = 0, n = 1, t = 0, chay = false;
    const dai = h => 26 + Math.sqrt(Math.abs(h) / 890) * 92;
    function ve(tt) {
      g.innerHTML = ''; const P = PU[k], e = t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2, toa = P.h < 0, L = dai(P.h);
      // môi trường
      a.s('rect', { x: 4, y: 4, width: 392, height: 282, rx: 16, fill: toa ? '#fb923c' : '#60a5fa', opacity: .06 + .2 * e }, g);
      a.chu(g, 386, 22, e < .05 ? 'môi trường' : toa ? 'môi trường nóng lên 🔥' : 'môi trường lạnh đi ❄️', { 'font-size': 11.5, 'text-anchor': 'end' });
      a.s('path', { d: 'M34 262 L34 30 M34 30 l-5 9 M34 30 l5 9', stroke: 'var(--net)', 'stroke-width': 2, fill: 'none' }, g);
      a.chu(g, 46, 36, 'enthalpy', { 'font-size': 11, 'text-anchor': 'start' });
      const yL = toa ? 88 : 88 + L, yR = toa ? 88 + L : 88;
      a.s('line', { x1: 44, x2: 190, y1: yL, y2: yL, stroke: '#7c3aed', 'stroke-width': 4, 'stroke-linecap': 'round' }, g); a.chu(g, 117, yL - 9, P.l, { 'font-size': 12.5 });
      if (e > .02) { a.s('line', { x1: 232, x2: 232 + 146, y1: yR, y2: yR, stroke: '#0e7490', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: e }, g); a.chu(g, 305, yR + (toa ? 20 : -9), P.r, { 'font-size': 12.5, opacity: e }); }
      a.s('line', { x1: 192, x2: 380, y1: yL, y2: yL, stroke: 'var(--net2)', 'stroke-dasharray': '4 4' }, g);
      const yc = yL + (yR - yL) * e;
      if (e > .04) muiTen(a, g, 250, yL, 250, yc, toa ? '#ea580c' : '#2563eb', 4);
      a.s('circle', { cx: 190 + 42 * e, cy: yc, r: 8, fill: '#facc15', stroke: '#b45309', 'stroke-width': 2 }, g);
      if (e > .15 && t < 1) for (let i = 0; i < 6; i++) { const u = (tt * .9 + i / 6) % 1, an = i / 6 * 6.28; const r = toa ? 14 + u * 34 : 48 - u * 34; a.s('circle', { cx: 190 + 42 * e + r * Math.cos(an), cy: yc + r * Math.sin(an), r: 3.4, fill: toa ? '#ea580c' : '#2563eb', opacity: toa ? 1 - u : u }, g); }
      if (e > .9) { hopChu(a, g, 262, (yL + yR) / 2 - (L < 60 ? 0 : 14), 124, 26, '#fff', toa ? '#ea580c' : '#2563eb'); a.chu(g, 324, (yL + yR) / 2 + (L < 60 ? 18 : 4), DH + ' = ' + dauSo(P.h) + ' kJ', { 'font-size': 11, style: 'fill:' + (toa ? '#c2410c' : '#1d4ed8') }); }
      // thanh nhiệt lượng
      const Q = Math.abs(P.h) / P.hs * n; a.s('rect', { x: 44, y: 250, width: 336, height: 16, rx: 8, fill: 'var(--soft)', stroke: 'var(--line)' }, g); a.s('rect', { x: 44, y: 250, width: Math.min(336, 336 * Q / 2670 * e), height: 16, rx: 8, fill: toa ? '#f97316' : '#3b82f6' }, g);
      a.chu(g, 44, 244, `${soVN(n, 1)} mol ${P.c} phản ứng hết: ${toa ? 'toả ra' : 'thu vào'} ${soVN(Math.round(Q * e * 10) / 10)} kJ`, { 'font-size': 12.5, 'text-anchor': 'start', style: 'fill:' + (toa ? '#c2410c' : 'var(--xanh)') });
      a.chu(g, 212, 281, toa ? 'sản phẩm ở mức enthalpy thấp hơn chất đầu' : 'sản phẩm ở mức enthalpy cao hơn chất đầu', { 'font-size': 11, class: 'mo' });
    }
    function noi() { const P = PU[k], Q = Math.abs(P.h) / P.hs * n;
      a.bao(`${ctHTML(P.l)} → ${ctHTML(P.r)} &nbsp; ${DHh} = ${dauSo(P.h)} kJ<br>${P.h < 0 ? `Dấu “−” ⇒ phản ứng <b>toả nhiệt</b>.` : `Dấu “+” ⇒ phản ứng <b>thu nhiệt</b>.`} Với ${soVN(n, 1)} mol ${ctHTML(P.c)}: Q = ${P.hs > 1 ? `${soVN(Math.abs(P.h))} : ${P.hs} × ${soVN(n, 1)}` : `${soVN(Math.abs(P.h))} × ${soVN(n, 1)}`} = <b>${soVN(Math.round(Q * 10) / 10)} kJ</b>${P.hs > 1 ? ` (${soVN(Math.abs(P.h))} kJ ứng với ${P.hs} mol ${ctHTML(P.c)})` : ''}.`); }
    a.lap((dt, tt) => { if (chay) { t = Math.min(1, t + dt * .45); if (t >= 1) chay = false; } ve(tt); });
    a.chon(PU.map((p, i) => [i, ctHTML(p.t)]), i => { k = +i; t = 0; chay = false; noi(); }, { td: 'Phản ứng', dau: 0, imLang: true });
    a.thanh({ td: 'Số mol chất phản ứng', min: .1, max: 3, buoc: .1, gt: 1, don: ' mol', fn: v => { n = v; noi(); } });
    const h = a.hang(a.nhom()); a.nut('▶ Cho phản ứng xảy ra', () => { t = 0; chay = true; noi(); }, { vao: h }); a.nut('↺ Làm lại', () => { t = 0; chay = false; }, { vao: h, phu: true });
    noi();
    a.ket(`<p>• <b>Biến thiên enthalpy</b> của phản ứng (Δ<sub>r</sub>H) là nhiệt lượng toả ra hay thu vào ở áp suất không đổi. Điều kiện chuẩn: 1 bar (chất khí), 1 mol/L (chất tan), thường chọn 25 °C (298 K).</p>
      <p>• Δ<sub>r</sub>H <b>&lt; 0</b>: toả nhiệt; Δ<sub>r</sub>H <b>&gt; 0</b>: thu nhiệt. Trị tuyệt đối càng lớn, nhiệt toả ra hay thu vào càng nhiều.</p>
      <p>• Giá trị Δ<sub>r</sub>H đi kèm với <b>hệ số</b> và <b>trạng thái</b> của các chất trong phương trình nhiệt hoá học.</p>`);
    a.hoi([{ h: `CO(g) + ½O<sub>2</sub>(g) → CO<sub>2</sub>(g) có ${DHh} = −283,0 kJ. Đốt hết 2,479 L CO (đkc) toả ra`, d: ['2,83 kJ', '28,3 kJ', '283 kJ', '701,6 kJ'], dung: 1, g: 'n = 2,479 : 24,79 = 0,1 mol ⇒ Q = 0,1 × 283,0 = 28,3 kJ. Em kéo số mol về 0,1 để kiểm tra.' },
      { h: 'So sánh khi đốt 1 mol: methane (−890 kJ) và methanol (−726 kJ)', d: ['methanol toả nhiều nhiệt hơn', 'methane toả nhiều nhiệt hơn', 'hai chất như nhau', 'cả hai đều thu nhiệt'], dung: 1 }]);
  } },

/* ---------- 3. Tính theo nhiệt tạo thành ---------- */
{ id: 'nhiet-tao-thanh', ic: '🪜', ten: 'Cầu thang năng lượng: tính ΔrH theo nhiệt tạo thành',
  mo: 'Đi từ chất đầu, về các đơn chất bền rồi sang sản phẩm. Hai bước cộng lại chính là biến thiên enthalpy của phản ứng.',
  chay(a) {
    a.huong('Chọn phản ứng, bấm <b>Bước tiếp theo</b>. Vạch “0” là các đơn chất ở dạng bền nhất (nhiệt tạo thành chuẩn bằng 0).');
    const DF = { CH4: -74.9, C2H6: -84.7, CO2: -393.5, 'H2O(l)': -285.8, 'H2O(g)': -241.8, SO2: -296.8, SO3: -441.0, NH3: -45.9, NO: 90.3, O2: 0, N2: 0, H2: 0 };
    const PU = [
      { t: 'SO2 + ½O2 → SO3', l: 'SO2(g) + ½O2(g)', r: 'SO3(l)', cd: [[1, 'SO2'], [.5, 'O2']], sp: [[1, 'SO3']], dc: 'S(s) + 3/2O2(g)' },
      { t: 'C2H6 + 7/2O2 → 2CO2 + 3H2O', l: 'C2H6(g) + 7/2O2(g)', r: '2CO2(g) + 3H2O(l)', cd: [[1, 'C2H6'], [3.5, 'O2']], sp: [[2, 'CO2'], [3, 'H2O(l)']], dc: '2C + 3H2 + 7/2O2' },
      { t: 'CH4 + 2O2 → CO2 + 2H2O', l: 'CH4(g) + 2O2(g)', r: 'CO2(g) + 2H2O(l)', cd: [[1, 'CH4'], [2, 'O2']], sp: [[1, 'CO2'], [2, 'H2O(l)']], dc: 'C + 2H2 + 2O2' },
      { t: 'N2 + 3H2 → 2NH3', l: 'N2(g) + 3H2(g)', r: '2NH3(g)', cd: [[1, 'N2'], [3, 'H2']], sp: [[2, 'NH3']], dc: 'N2 + 3H2' },
      { t: '4NH3 + 5O2 → 4NO + 6H2O(g)', l: '4NH3(g) + 5O2(g)', r: '4NO(g) + 6H2O(g)', cd: [[4, 'NH3'], [5, 'O2']], sp: [[4, 'NO'], [6, 'H2O(g)']], dc: '2N2 + 6H2 + 5O2' } ];
    const tong = ds => ds.reduce((t2, [h2, c]) => t2 + h2 * DF[c], 0), hsCh = x => x === .5 ? '½' : x === 3.5 ? '7/2' : x;
    const s = a.svg('0 0 400 300'), g = a.s('g', {}, s);
    let k = 0, b = 0, u = 1;
    function ve(tt) {
      g.innerHTML = ''; const P = PU[k], A = tong(P.cd), B = tong(P.sp), min = Math.min(A, B, -1), sc = 168 / -min, y0 = 62, y = v => y0 - v * sc, e = u * u * (3 - 2 * u);
      const yA = y(A), yB = y(B), so = Math.abs(yA - y0) < 4;
      a.s('path', { d: 'M22 262 L22 22 M22 22 l-5 9 M22 22 l5 9', stroke: 'var(--net)', 'stroke-width': 2, fill: 'none' }, g); a.chu(g, 30, 24, 'enthalpy (kJ)', { 'font-size': 10.5, 'text-anchor': 'start' });
      a.s('line', { x1: 26, x2: 392, y1: y0, y2: y0, stroke: 'var(--net2)', 'stroke-dasharray': '5 4' }, g); a.chu(g, 394, y0 + 14, '0', { 'font-size': 12, 'text-anchor': 'end', 'font-weight': 900 });
      // chất đầu
      if (!so) a.s('line', { x1: 34, x2: 150, y1: yA, y2: yA, stroke: '#7c3aed', 'stroke-width': 4 }, g); else a.s('line', { x1: 34, x2: 150, y1: yA, y2: yA, stroke: '#7c3aed', 'stroke-width': 4 }, g);
      a.chu(g, 92, yA + 18, P.l, { 'font-size': 12 }); a.chu(g, 92, yA + 33, soVN(A, 1), { 'font-size': 11, style: 'fill:var(--tim)' });
      // đơn chất
      if (b >= 1) { a.s('line', { x1: 138, x2: 262, y1: y0, y2: y0, stroke: '#16a34a', 'stroke-width': 4 }, g); a.chu(g, 200, y0 - 22, 'đơn chất bền', { 'font-size': 10.5, class: 'mo' }); a.chu(g, 200, y0 - 8, P.dc, { 'font-size': 12 }); }
      if (b >= 1 && !so) { const y2 = b === 1 ? yA + (y0 - yA) * e : y0; muiTen(a, g, 148, yA, 148, y2, '#2563eb', 3.5); if (b > 1 || e > .9) { a.chu(g, 154, Math.max(y0 + 16, (yA + y0) / 2 + 4), '① ' + dauSo(-A, 1), { 'font-size': 11.5, 'text-anchor': 'start', style: 'fill:var(--xanh)' }); } }
      // sản phẩm
      if (b >= 2) { const y2 = b === 2 ? y0 + (yB - y0) * e : yB; muiTen(a, g, 252, y0, 252, y2, '#ea580c', 3.5); if (b > 2 || e > .9) { a.s('line', { x1: 238, x2: 384, y1: yB, y2: yB, stroke: '#0e7490', 'stroke-width': 4 }, g); a.chu(g, 311, yB + 18, P.r, { 'font-size': 12 }); a.chu(g, 311, yB + 33, soVN(B, 1), { 'font-size': 11, style: 'fill:#0e7490' }); a.chu(g, 258, (y0 + yB) / 2 + 4, '② ' + dauSo(B, 1), { 'font-size': 11.5, 'text-anchor': 'start', style: 'fill:var(--pri)' }); } }
      if (b >= 3) { const y2 = yA + (yB - yA) * e; a.s('line', { x1: 150, x2: 372, y1: yA, y2: yA, stroke: 'var(--net2)', 'stroke-dasharray': '3 3' }, g); muiTen(a, g, 366, yA, 366, y2, '#dc2626', 5); if (e > .9) { hopChu(a, g, 112, 268, 176, 28, '#fff', '#dc2626'); a.chu(g, 200, 287, DH + ' = ' + dauSo(Math.round((B - A) * 10) / 10, 1) + ' kJ', { 'font-size': 13.5, style: 'fill:#b91c1c' }); } }
    }
    const kt = ds => ds.map(([h2, c]) => `${h2 === 1 ? '' : hsCh(h2) + '·'}(${soVN(DF[c], DF[c] ? 1 : 0)})`).join(' + ');
    function noi() { const P = PU[k], A = tong(P.cd), B = tong(P.sp);
      nb.disabled = b >= 3;
      if (b === 0) a.bao(`Chất đầu: ${ctHTML(P.l)}. Tổng nhiệt tạo thành = ${kt(P.cd)} = <b>${soVN(A, 1)} kJ</b>.`);
      else if (b === 1) a.bao(A === 0 ? 'Bước ①: chất đầu toàn là <b>đơn chất bền</b> ⇒ đã ở vạch 0.' : `Bước ①: tưởng tượng tách chất đầu thành các <b>đơn chất bền</b>: ngược với quá trình tạo thành nên đổi dấu: <b>${dauSo(-A, 1)} kJ</b>.`);
      else if (b === 2) a.bao(`Bước ②: từ các đơn chất tạo thành sản phẩm: ${kt(P.sp)} = <b>${soVN(B, 1)} kJ</b>.`);
      else a.bao(`Cộng hai bước: ${DHh} = ΣΔ<sub>f</sub>H(sản phẩm) − ΣΔ<sub>f</sub>H(chất đầu) = ${soVN(B, 1)} − (${soVN(A, 1)}) = <b>${dauSo(Math.round((B - A) * 10) / 10, 1)} kJ</b> ⇒ ${B < A ? 'toả nhiệt' : 'thu nhiệt'}.`); }
    a.lap((dt, tt) => { u = Math.min(1, u + dt * .9); ve(tt); });
    a.chon(PU.map((p, i) => [i, ctHTML(p.t)]), i => { k = +i; b = 0; u = 1; noi(); }, { td: 'Phản ứng', dau: 0, imLang: true });
    const h = a.hang(a.nhom()); const nb = a.nut('➡ Bước tiếp theo', () => { b = Math.min(3, b + 1); u = 0; noi(); }, { vao: h }); a.nut('↺ Từ đầu', () => { b = 0; u = 1; noi(); }, { vao: h, phu: true });
    const bg = a.nhom(DFh + ' (kJ/mol) — Bảng 17.1 và SGK'); bg.insertAdjacentHTML('beforeend', Object.keys(DF).filter(c => DF[c]).map(c => `<span class="chip">${ctHTML(c)}: ${soVN(DF[c], 1)}</span>`).join('') + '<span class="chip">đơn chất bền: 0</span>');
    noi();
    a.ket(`<p>• <b>Nhiệt tạo thành</b> (Δ<sub>f</sub>H) của một chất là biến thiên enthalpy của phản ứng tạo thành <b>1 mol</b> chất đó từ các <b>đơn chất ở dạng bền vững nhất</b>. Nhiệt tạo thành chuẩn của đơn chất bền nhất bằng 0.</p>
      <p>• ${DHh} = Σ${DFh}(sản phẩm) − Σ${DFh}(chất đầu). Nhớ nhân với <b>hệ số</b> và dùng đúng <b>trạng thái</b> (H<sub>2</sub>O lỏng khác H<sub>2</sub>O hơi).</p>`);
    a.hoi([{ h: `${DFh} của O<sub>2</sub>(g) bằng`, d: ['494 kJ/mol', '0 kJ/mol', '−285,8 kJ/mol', '1 kJ/mol'], dung: 1 },
      { h: `${DHh} của phản ứng C<sub>2</sub>H<sub>6</sub>(g) + 7/2O<sub>2</sub>(g) → 2CO<sub>2</sub>(g) + 3H<sub>2</sub>O(l) là`, d: ['−594,6 kJ', '−1 559,7 kJ', '+1 559,7 kJ', '−1 729,1 kJ'], dung: 1, g: '2·(−393,5) + 3·(−285,8) − (−84,7) = −1 559,7 kJ.' }]);
  } },

/* ---------- 4. Năng lượng liên kết ---------- */
{ id: 'nang-luong-lien-ket', ic: '🔗', ten: 'Phá vỡ liên kết cũ – hình thành liên kết mới',
  mo: 'Phá liên kết cần cung cấp năng lượng, tạo liên kết thì giải phóng. Xem từng liên kết đứt và nối, đồng hồ năng lượng chạy theo.',
  chay(a) {
    a.huong('Bấm <b>Chạy</b> hoặc kéo thanh <b>Tiến trình</b>. Cột bên phải: mức năng lượng tăng khi phá liên kết, giảm khi tạo liên kết.');
    const E = { 'H–H': 436, 'Cl–Cl': 243, 'H–Cl': 432, 'C–C': 346, 'C=C': 612, 'C–H': 418, 'N≡N': 945, 'O=O': 494, 'N=O': 607, 'O–H': 459 };
    const MAU = { H: ['#f1f5f9', '#334155', 13], Cl: ['#4ade80', '#14532d', 19], C: ['#475569', '#fff', 17], N: ['#3b82f6', '#fff', 17], O: ['#ef4444', '#fff', 17] };
    // n: [kh, x,y đầu, x,y cuối]; d/c: liên kết [i, j, bậc, tên]
    const PU = [
      { t: 'H2 + Cl2 → 2HCl', n: [['H', 106, 80, 104, 90], ['H', 144, 80, 104, 200], ['Cl', 102, 200, 145, 90], ['Cl', 148, 200, 145, 200]], d: [[0, 1, 1, 'H–H'], [2, 3, 1, 'Cl–Cl']], c: [[0, 2, 1, 'H–Cl'], [1, 3, 1, 'H–Cl']] },
      { t: 'C2H4 + H2 → C2H6', n: [['C', 90, 120, 88, 140], ['C', 136, 120, 136, 140], ['H', 62, 92, 55, 118], ['H', 62, 148, 55, 162], ['H', 164, 92, 169, 118], ['H', 164, 148, 169, 162], ['H', 94, 215, 88, 182], ['H', 130, 215, 136, 98]], d: [[0, 1, 2, 'C=C'], [0, 2, 1, 'C–H'], [0, 3, 1, 'C–H'], [1, 4, 1, 'C–H'], [1, 5, 1, 'C–H'], [6, 7, 1, 'H–H']], c: [[0, 1, 1, 'C–C'], [0, 2, 1, 'C–H'], [0, 3, 1, 'C–H'], [1, 4, 1, 'C–H'], [1, 5, 1, 'C–H'], [0, 6, 1, 'C–H'], [1, 7, 1, 'C–H']] },
      { t: 'N2 + O2 → 2NO', n: [['N', 103, 90, 103, 90], ['N', 147, 90, 103, 195], ['O', 103, 195, 148, 90], ['O', 147, 195, 148, 195]], d: [[0, 1, 3, 'N≡N'], [2, 3, 2, 'O=O']], c: [[0, 2, 2, 'N=O'], [1, 3, 2, 'N=O']] },
      { t: '2H2 + O2 → 2H2O', n: [['H', 50, 66, 44, 104], ['H', 86, 66, 98, 104], ['H', 140, 66, 148, 104], ['H', 176, 66, 202, 104], ['O', 90, 190, 71, 84], ['O', 136, 190, 175, 84]], d: [[0, 1, 1, 'H–H'], [2, 3, 1, 'H–H'], [4, 5, 2, 'O=O']], c: [[0, 4, 1, 'O–H'], [1, 4, 1, 'O–H'], [2, 5, 1, 'O–H'], [3, 5, 1, 'O–H']], keo: 60 } ];
    const s = a.svg('0 0 400 290'), g = a.s('g', {}, s);
    let k = 0, p = 0, chay = false;
    const tongE = ds => ds.reduce((t2, l) => t2 + E[l[3]], 0), em = x => x * x * (3 - 2 * x), kep = x => Math.max(0, Math.min(1, x));
    function ve(tt) {
      g.innerHTML = ''; const P = PU[k], A = tongE(P.d), B = tongE(P.c), p1 = kep(p), p2 = kep(p - 1), n = P.n.length, cx = 125, cy = 140 + (P.keo ? -5 : 0);
      a.s('rect', { x: 6, y: 34, width: 240, height: 222, rx: 14, fill: 'var(--goi)', stroke: 'var(--line)' }, g);
      a.chu(g, 126, 24, P.t, { 'font-size': 14, 'font-weight': 900 });
      const dy = P.keo ? 45 : 0;
      const hg = P.n.map((m, i) => [Math.atan2(m[4] + dy - 146, m[3] - 125), i]).sort((x, y) => x[0] - y[0]).map(x => x[1]), hang = i => hg.indexOf(i);
      const pos = P.n.map(([kh, x0, y0, x1, y1], i) => { const an = (hang(i) + .5) / n * 6.283 - 3.1416, R = n > 5 ? 92 : 74, mx = 125 + R * 1.05 * Math.cos(an), my = 146 + R * Math.sin(an), y11 = y1 + dy, e1 = em(p1), e2 = em(p2); const rx = p > 0 && p < 2 ? Math.sin(tt * 5 + i * 2) * 1.6 : 0;
        return [(x0 + (mx - x0) * e1) * (1 - e2) + x1 * e2 + rx, (y0 + (my - y0) * e1) * (1 - e2) + y11 * e2 + rx]; });
      const ve1 = (l, op, mau) => { if (op <= .02) return; const [i, j, b] = l, [x1, y1] = pos[i], [x2, y2] = pos[j], d = Math.hypot(x2 - x1, y2 - y1) || 1, ux = -(y2 - y1) / d, uy = (x2 - x1) / d; for (let m = 0; m < b; m++) { const o = (m - (b - 1) / 2) * 6; a.s('line', { x1: x1 + ux * o, y1: y1 + uy * o, x2: x2 + ux * o, y2: y2 + uy * o, stroke: mau, 'stroke-width': 4, opacity: op, 'stroke-linecap': 'round' }, g); } };
      let nl = 0, dangP = '', dangT = '';
      if (p2 <= 0) P.d.forEach((l, i) => { const q = kep(p1 * P.d.length - i); nl += E[l[3]] * q; ve1(l, 1 - q, q > 0 ? '#ef4444' : 'var(--net)'); if (q > 0 && q < 1) dangP = l[3]; });
      else { nl = A; P.c.forEach((l, i) => { const q = kep(p2 * P.c.length - i); nl -= E[l[3]] * q; ve1(l, q, q < 1 ? '#f59e0b' : 'var(--net)'); if (q > 0 && q < 1) dangT = l[3]; }); }
      P.n.forEach(([kh], i) => { const [m, c, r] = MAU[kh]; cauHat(a, g, pos[i][0], pos[i][1], r, m, kh, c); });
      a.chu(g, 126, 275, dangP ? `đang phá liên kết ${dangP}: cần +${E[dangP]} kJ/mol` : dangT ? `đang tạo liên kết ${dangT}: giải phóng ${E[dangT]} kJ/mol` : p <= 0 ? 'chất đầu' : p >= 2 ? 'sản phẩm' : 'các nguyên tử tự do', { 'font-size': 11, style: dangP ? 'fill:var(--sai)' : dangT ? 'fill:var(--vang)' : '' });
      // thang năng lượng
      const yb = 190, H = 140, sc = H / A, Y = v => yb - v * sc, lech = A - B;
      a.s('line', { x1: 262, x2: 392, y1: yb, y2: yb, stroke: 'var(--net2)', 'stroke-dasharray': '4 4' }, g); a.chu(g, 264, yb + 14, 'mức chất đầu', { 'font-size': 10, 'text-anchor': 'start', class: 'mo' });
      const yd = Y(p2 > 0 ? A : nl); if (p > 0) { a.s('rect', { x: 272, y: yd, width: 38, height: Math.max(0, yb - yd), fill: '#fca5a5' }, g); muiTen(a, g, 291, yb, 291, yd - 1, '#dc2626', 3); a.chu(g, 291, yd - 6, '+' + soVN(Math.round(p2 > 0 ? A : nl)), { 'font-size': 12, style: 'fill:var(--sai)' }); }
      if (p2 > 0) { const ye = Math.min(280, Y(nl)); a.s('rect', { x: 340, y: Y(A), width: 38, height: ye - Y(A), fill: '#fcd34d' }, g); muiTen(a, g, 359, Y(A), 359, ye, '#b45309', 3); a.chu(g, 359, Y(A) - 6, '−' + soVN(Math.round(A - nl)), { 'font-size': 12, style: 'fill:var(--vang)' }); }
      a.chu(g, 291, 24, 'phá', { 'font-size': 12 }); a.chu(g, 359, 24, 'tạo', { 'font-size': 12 });
      if (p >= 2) { hopChu(a, g, 252, 246, 144, 34, '#fff', lech < 0 ? '#ea580c' : '#2563eb'); a.chu(g, 324, 268, DH + ' = ' + dauSo(lech) + ' kJ', { 'font-size': 13, style: 'fill:' + (lech < 0 ? '#c2410c' : '#1d4ed8') }); }
    }
    const dem = ds => { const o = {}; ds.forEach(l => o[l[3]] = (o[l[3]] || 0) + 1); return Object.keys(o).map(x => `${o[x] > 1 ? o[x] + '·' : ''}${E[x]} <small>(${x})</small>`).join(' + '); };
    function noi() { const P = PU[k], A = tongE(P.d), B = tongE(P.c);
      if (p <= 0) a.bao('Các chất đầu còn nguyên liên kết. Bấm <b>Chạy</b>.');
      else if (p <= 1) a.bao(`<b>Phá vỡ</b> liên kết của chất đầu: cần cung cấp ${dem(P.d)} = <b>${soVN(A)} kJ</b>.`);
      else if (p < 2) a.bao(`<b>Hình thành</b> liên kết mới: giải phóng ${dem(P.c)} = <b>${soVN(B)} kJ</b>.`);
      else a.bao(`${DHh} = ΣE<sub>b</sub>(chất đầu) − ΣE<sub>b</sub>(sản phẩm) = ${soVN(A)} − ${soVN(B)} = <b>${dauSo(A - B)} kJ</b> ⇒ ${A < B ? 'năng lượng giải phóng nhiều hơn: <b>toả nhiệt</b>' : 'năng lượng cần cung cấp nhiều hơn: <b>thu nhiệt</b>'}.`); }
    a.lap((dt, tt) => { if (chay) { p = Math.min(2, p + dt * .33); tp.dat(Math.round(p * 50), true); if (p >= 2) chay = false; noi(); } ve(tt); });
    a.chon(PU.map((q, i) => [i, ctHTML(q.t)]), i => { k = +i; p = 0; chay = false; tp.dat(0, true); noi(); }, { td: 'Phản ứng (các chất đều ở thể khí)', dau: 0, imLang: true });
    const tp = a.thanh({ td: 'Tiến trình', min: 0, max: 100, gt: 0, don: ' %', fn: v => { chay = false; p = v / 50; noi(); } });
    const h = a.hang(a.nhom()); a.nut('▶ Chạy', () => { p = 0; chay = true; }, { vao: h }); a.nut('↺ Làm lại', () => { p = 0; chay = false; tp.dat(0, true); noi(); }, { vao: h, phu: true });
    noi();
    a.ket(`<p>• Phản ứng hoá học = <b>phá vỡ</b> liên kết trong chất đầu (cần năng lượng) + <b>hình thành</b> liên kết mới trong sản phẩm (giải phóng năng lượng).</p>
      <p>• Với các chất đều ở <b>thể khí</b>: ${DHh} = ΣE<sub>b</sub>(chất đầu) − ΣE<sub>b</sub>(sản phẩm).</p>
      <p>• N<sub>2</sub> có liên kết ba rất bền (945 kJ/mol) nên nitrogen chỉ phản ứng với oxygen ở nhiệt độ cao hoặc khi có tia lửa điện.</p>
      <p class="ghi">Mô hình cho các liên kết đứt hết rồi mới nối lại để dễ tính; trong thực tế nhiều liên kết (như C–H của ethylene) không bị đứt.</p>`);
    a.hoi([{ h: 'Quá trình nào giải phóng năng lượng?', d: ['H<sub>2</sub> → 2H', '2H → H<sub>2</sub>', 'Cl<sub>2</sub> → 2Cl', 'N<sub>2</sub> → 2N'], dung: 1 },
      { h: 'H<sub>2</sub>(g) + Cl<sub>2</sub>(g) → 2HCl(g): E<sub>b</sub>(H–H) = 436, E<sub>b</sub>(Cl–Cl) = 243, E<sub>b</sub>(H–Cl) = 432 (kJ/mol). ' + DHh + ' bằng', d: ['+247 kJ', '−185 kJ', '+185 kJ', '−247 kJ'], dung: 1, g: '436 + 243 − 2·432 = −185 kJ.' }]);
  } },
] });
