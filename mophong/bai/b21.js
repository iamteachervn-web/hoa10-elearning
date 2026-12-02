/* Bài 21. Nhóm halogen — 8 mô phỏng (số liệu: SGK Hoá 10 KNTT tr. 104–111, Bảng 21.2, 21.3, 12.2) */
const HAL21 = {
  F: { p: 'F2', ten: 'fluorine', Z: 9, lop: [2, 7], r: 72, x: 3.98, nc: -219.6, s: -188.1, the: 'khí, lục nhạt', ran: '#e4f0a8', long: '#dcec9c', khi: '#e3f5b5', hx: 569, xx: 159, dh: -543, kt: 7 },
  Cl: { p: 'Cl2', ten: 'chlorine', Z: 17, lop: [2, 8, 7], r: 100, x: 3.16, nc: -101.0, s: -34.1, the: 'khí, vàng lục', ran: '#d3dd4a', long: '#cfd93a', khi: '#d9e45c', hx: 432, xx: 243, dh: -185, kt: 8.5 },
  Br: { p: 'Br2', ten: 'bromine', Z: 35, lop: [2, 8, 18, 7], r: 114, x: 2.96, nc: -7.3, s: 59.2, the: 'lỏng, nâu đỏ', ran: '#7c2d12', long: '#8f2f10', khi: '#b4531f', hx: 366, xx: 193, dh: -103, kt: 10 },
  I: { p: 'I2', ten: 'iodine', Z: 53, lop: [2, 8, 18, 18, 7], r: 133, x: 2.66, nc: 113.6, s: 185.5, the: 'rắn, tím đen', ran: '#3b1d5a', long: '#4c1d75', khi: '#8b5cf6', hx: 299, xx: 151, dh: -11, kt: 12 } };
const KH21 = ['F', 'Cl', 'Br', 'I'];
MP_NAP({ ma: '21', ds: [

/* ---------- 1. Tính chất vật lí ---------- */
{ id: 'vat-li', ic: '🧊', ten: 'Bốn halogen ở các nhiệt độ: màu sắc, thể, nóng chảy – sôi',
  mo: 'Kéo nhiệt độ để xem F₂, Cl₂, Br₂, I₂ là rắn, lỏng hay khí. Vì sao nhiệt độ nóng chảy, nhiệt độ sôi tăng dần?',
  chay(a) {
    a.huong('Kéo <b>nhiệt độ</b> hoặc chọn nhanh. Mỗi bình là một halogen; mỗi “quả tạ” là một phân tử X<sub>2</sub>.');
    const s = a.svg('0 0 400 290'), g = a.s('g', {}, s); let T = 25, vdw = false; const W = 78, H = 150, HB = KH21.map(() => hatBaThe(15, W - 26, H - 22));
    const the = k => T < HAL21[k].nc ? 0 : T < HAL21[k].s ? 1 : 2, TEN = ['rắn', 'lỏng', 'khí'];
    a.lap((dt, tt) => {
      g.innerHTML = ''; KH21.forEach((k, i) => {
        const X = HAL21[k], x = 8 + i * 98, y = 34, b = the(k), nh = .55 + Math.max(0, T + 220) / 420 * .9; HB[i].buoc(dt, tt, b, nh);
        a.s('rect', { x, y, width: W + 8, height: H, rx: 12, fill: b === 2 ? X.khi : 'var(--goi)', opacity: b === 2 ? .75 : 1 }, g);
        if (b < 2) { const hh = b ? 46 : 42; a.s('path', b ? { d: `M${x + 2} ${y + H - hh} L${x + W + 6} ${y + H - hh} L${x + W + 6} ${y + H - 12} Q${x + W + 6} ${y + H - 2} ${x + W - 4} ${y + H - 2} L${x + 12} ${y + H - 2} Q${x + 2} ${y + H - 2} ${x + 2} ${y + H - 12} Z`, fill: X.long, opacity: .6 } : { d: `M${x + 6} ${y + H - 4} l6 ${-hh + 8} l14 -6 l12 8 l14 -9 l12 8 l10 ${hh - 8} Z`, fill: X.ran, opacity: .45 }, g); if (k === 'Br' && b === 1 || k === 'I' && T > 60 && b < 2) a.s('rect', { x: x + 2, y: y + 4, width: W + 4, height: H - hh, rx: 10, fill: X.khi, opacity: .22 + (T > 60 ? .16 : 0) }, g); }
        const r = X.kt * .55; HB[i].p.forEach((q, j) => { const cx = x + 17 + q.x, cy = y + 11 + q.y, dx = Math.cos(q.a) * r * .85, dy = Math.sin(q.a) * r * .85; 
          const m = b === 2 ? tronMau(X.khi, '#000000', .3) : tronMau(X.ran, '#000000', k === 'I' || k === 'Br' ? .05 : .35); a.s('circle', { cx: cx - dx, cy: cy - dy, r, fill: m, stroke: '#ffffff88', 'stroke-width': .6 }, g); a.s('circle', { cx: cx + dx, cy: cy + dy, r, fill: m, stroke: '#ffffff88', 'stroke-width': .6 }, g); });
        if (vdw && b < 2) HB[i].p.forEach((q, j, p) => [j % 5 < 4 ? j + 1 : -1, j + 5].forEach(m => { const z = p[m]; if (z) a.s('line', { x1: x + 17 + q.x, y1: y + 11 + q.y, x2: x + 17 + z.x, y2: y + 11 + z.y, stroke: '#f43f5e', 'stroke-width': .8 + i * .7, 'stroke-dasharray': '2 2' }, g); }));
        a.s('rect', { x, y, width: W + 8, height: H, rx: 12, fill: 'none', stroke: 'var(--kinhvien)', 'stroke-width': 3 }, g); a.s('rect', { x: x + 24, y: y - 8, width: W - 40, height: 10, rx: 4, fill: 'var(--kinhvien)' }, g);
        a.chu(g, x + 43, 20, X.p, { 'font-size': 16, 'font-weight': 900 }); a.chu(g, x + 43, 202, TEN[b], { 'font-size': 15, 'font-weight': 900, style: 'fill:' + ['var(--xanh)', 'var(--vang)', 'var(--dung)'][b] });
        a.chu(g, x + 43, 222, 't_{nc} ' + soVN(X.nc, 1) + ' °C', { 'font-size': 10.5 }); a.chu(g, x + 43, 238, 't_{s} ' + soVN(X.s, 1) + ' °C', { 'font-size': 10.5 });
      });
      // thang nhiệt
      const XT = v => 14 + (v + 230) / 440 * 372; a.s('rect', { x: 14, y: 254, width: 372, height: 8, rx: 4, fill: 'var(--soft)', stroke: 'var(--line)' }, g); KH21.forEach((k, i) => { const X = HAL21[k]; a.s('rect', { x: XT(X.nc), y: 254, width: XT(X.s) - XT(X.nc), height: 8, fill: ['#a3b018', '#c9d118', '#9a3412', '#6d28d9'][i] }, g); a.chu(g, (XT(X.nc) + XT(X.s)) / 2, 278, X.p + ' lỏng', { 'font-size': 9.5, class: 'mo' }); }); a.s('path', { d: `M${XT(T)} 252 l-7 -9 l14 0 Z`, fill: '#dc2626' }, g);
    });
    function noi() { a.bao(`Ở <b>${soVN(T)} °C</b>: ` + KH21.map(k => `${ctHTML(HAL21[k].p)} <b>${TEN[the(k)]}</b>`).join(', ') + '.' + (T === 25 ? ' Điều kiện thường: F₂ khí lục nhạt; Cl₂ khí vàng lục; Br₂ lỏng nâu đỏ; I₂ rắn tím đen.' : T > 60 && T < 113 ? ' Iodine rắn bắt đầu bay hơi thành hơi màu tím (thăng hoa).' : '')); }
    const th = a.thanh({ td: 'Nhiệt độ', min: -230, max: 210, buoc: 5, gt: 25, don: ' °C', fn: v => { T = v; noi(); } });
    const h = a.hang(a.nhom('Chọn nhanh')); [['−225', -225], ['−200', -200], ['−60', -60], ['25', 25], ['100', 100], ['200', 200]].forEach(([t, v]) => a.nut(t + ' °C', () => th.dat(v), { vao: h, nho: true, phu: true }));
    a.chon([['0', 'Ẩn lực hút'], ['1', 'Hiện tương tác van der Waals']], k => { vdw = k === '1'; }, { td: 'Giữa các phân tử (khi lỏng, rắn)', dau: '0', imLang: true });
    noi();
    a.ket(`<table class="bang"><tr><th></th><th>F<sub>2</sub></th><th>Cl<sub>2</sub></th><th>Br<sub>2</sub></th><th>I<sub>2</sub></th></tr><tr><td>25 °C</td><td>khí, lục nhạt</td><td>khí, vàng lục</td><td>lỏng, nâu đỏ</td><td>rắn, tím đen</td></tr><tr><td>t<sub>nc</sub></td><td>−219,6</td><td>−101,0</td><td>−7,3</td><td>113,6</td></tr><tr><td>t<sub>s</sub></td><td>−188,1</td><td>−34,1</td><td>59,2</td><td>185,5</td></tr></table>
      <p>• Từ F<sub>2</sub> đến I<sub>2</sub>: nhiệt độ nóng chảy, nhiệt độ sôi <b>tăng dần</b> vì <b>tương tác van der Waals</b> giữa các phân tử tăng, khối lượng phân tử tăng.</p><p>• Halogen ít tan trong nước, tan nhiều trong dung môi hữu cơ (alcohol, benzene). Bromine gây bỏng sâu; hơi halogen độc.</p>`);
    a.hoi([{ h: 'Ở −60 °C, chlorine ở thể nào (t<sub>nc</sub> −101,0 °C; t<sub>s</sub> −34,1 °C)?', d: ['rắn', 'lỏng', 'khí', 'thăng hoa'], dung: 1 }, { h: 'Nhiệt độ sôi tăng từ F<sub>2</sub> đến I<sub>2</sub> chủ yếu do', d: ['liên kết X–X bền dần', 'có liên kết hydrogen', 'tương tác van der Waals tăng dần', 'độ âm điện tăng dần'], dung: 2 }]);
  } },

/* ---------- 2. Cấu tạo, số oxi hoá ---------- */
{ id: 'cau-tao', ic: '⚛️', ten: 'Nguyên tử halogen: nhận 1 electron, bán kính, độ âm điện, số oxi hoá',
  mo: 'Từ F đến I: thêm lớp electron, bán kính tăng, độ âm điện giảm. Thước số oxi hoá của chlorine từ −1 đến +7.',
  chay(a) {
    a.huong('Ở <b>Nguyên tử</b>: chọn halogen rồi bấm <b>Nhận 1 electron</b>. Ở <b>Số oxi hoá của Cl</b>: chọn từng chất để xem vị trí trên thước.');
    const s = a.svg('0 0 400 300'), g = a.s('g', {}, s); let che = 'nt', k = 'Cl', u = 0, chay = false, hc = 'HCl', vt = -1;
    const HC = { HCl: [-1, 'H: +1 ⇒ Cl: −1'], Cl2: [0, 'đơn chất ⇒ 0'], HClO: [1, '(+1) + x + (−2) = 0 ⇒ x = +1'], HClO2: [3, '(+1) + x + 2·(−2) = 0 ⇒ x = +3'], HClO3: [5, '(+1) + x + 3·(−2) = 0 ⇒ x = +5'], HClO4: [7, '(+1) + x + 4·(−2) = 0 ⇒ x = +7'] };
    a.lap((dt, tt) => {
      if (chay) { u = Math.min(1, u + dt * .7); if (u >= 1) { chay = false; noi(); } } vt += (HC[hc][0] - vt) * Math.min(1, dt * 5); g.innerHTML = '';
      if (che === 'nt') {
        const X = HAL21[k], L = X.lop.slice(), n = L.length, bu = Math.min(20, 66 / n), r0 = 22; veNguyenTuLop(a, g, 112, 142, X.Z, { lop: L, r0, buoc: bu, kh: k + (u >= 1 ? '⁻' : ''), co: 17, toNgoai: true, re: n > 3 ? 3.4 : 4.4 });
        const R = r0 + bu * n, an = -Math.PI / 2 + 7.02 * 2 * Math.PI / 7 - .45, xe = 112 + R * Math.cos(an), ye = 142 + R * Math.sin(an), e = u * u * (3 - 2 * u);
        if (u > 0) a.s('circle', { cx: 16 + (xe - 16) * e, cy: 40 + (ye - 40) * e, r: 6, fill: '#16a34a', stroke: '#fff', 'stroke-width': 1.5 }, g);
        if (u >= 1) { a.s('circle', { cx: 112, cy: 142, r: R + 9, fill: 'none', stroke: '#16a34a', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, g); }
        a.chu(g, 112, 26, `${X.ten} (Z = ${X.Z})`, { 'font-size': 14 }); a.chu(g, 112, 266, u >= 1 ? `${k} + 1e → ${k}^-` : `lớp ngoài cùng: ${n}s^{2}${n}p^{5}`, { 'font-size': 14, style: u >= 1 ? 'fill:var(--dung)' : '' }); a.chu(g, 112, 286, u >= 1 ? `${n}s^{2}${n}p^{6}: giống khí hiếm ${{ F: 'Ne', Cl: 'Ar', Br: 'Kr', I: 'Xe' }[k]}` : '7 electron, thiếu 1 để đủ 8', { 'font-size': 11.5, class: 'mo' });
        a.chu(g, 305, 26, 'bán kính nguyên tử (pm)', { 'font-size': 11 }); KH21.forEach((q, i) => { const r = HAL21[q].r * .155, x = 236 + i * 46; a.s('circle', { cx: x, cy: 70, r, fill: q === k ? '#f59e0b' : '#cbd5e1', stroke: q === k ? '#b45309' : '#94a3b8', 'stroke-width': 2 }, g); a.chu(g, x, 74, q, { 'font-size': 11.5, style: 'fill:#1e293b' }); a.chu(g, x, 108, HAL21[q].r + '', { 'font-size': 12 }); });
        a.chu(g, 305, 144, 'độ âm điện', { 'font-size': 11 }); KH21.forEach((q, i) => { const h = HAL21[q].x * 24, x = 236 + i * 46; a.s('rect', { x: x - 13, y: 262 - h, width: 26, height: h, rx: 4, fill: q === k ? '#7c3aed' : '#ddd6fe' }, g); a.chu(g, x, 258 - h, soVN(HAL21[q].x, 2), { 'font-size': 11.5 }); a.chu(g, x, 278, q, { 'font-size': 13 }); });
      } else {
        const XX = v => 40 + (v + 1) * 40; a.chu(g, 200, 34, 'Thước số oxi hoá của chlorine', { 'font-size': 15, 'font-weight': 900 });
        const [so, gt] = HC[hc]; const t = a.chu(g, 200, 92, '', { 'font-size': 34, 'font-weight': 900 }); ctSVG(t, hc); a.chu(g, 200, 122, gt, { 'font-size': 13.5, class: 'mo' });
        a.s('defs', {}, g).innerHTML = '<linearGradient id="g21"><stop offset="0" stop-color="#3b82f6"/><stop offset=".125" stop-color="#cbd5e1"/><stop offset="1" stop-color="#ef4444"/></linearGradient>'; a.s('rect', { x: 34, y: 186, width: 332, height: 14, rx: 7, fill: 'url(#g21)' }, g);
        for (let v = -1; v <= 7; v++) { const c = Object.keys(HC).find(q => HC[q][0] === v); a.s('line', { x1: XX(v), x2: XX(v), y1: 182, y2: 204, stroke: 'var(--net)', 'stroke-width': 1.5 }, g); a.chu(g, XX(v), 222, dauSo(v), { 'font-size': c ? 15 : 11, 'font-weight': c ? 900 : 600, opacity: c ? 1 : .55 }); if (c) a.chu(g, XX(v), 242, c, { 'font-size': 10.5 }); }
        a.s('path', { d: `M${XX(vt)} 180 l-10 -16 l20 0 Z`, fill: '#dc2626' }, g); a.chu(g, XX(vt), 158, dauSo(so), { 'font-size': 17, 'font-weight': 900, style: 'fill:var(--sai)' });
        a.chu(g, 200, 272, so === 0 ? 'vừa có thể giảm về −1 vừa có thể tăng: Cl2 có tính oxi hoá và tính khử' : so === -1 ? 'mức thấp nhất: chỉ có thể tăng (tính khử)' : so === 7 ? 'mức cao nhất: chỉ có thể giảm' : 'mức trung gian: có thể tăng hoặc giảm', { 'font-size': 11 });
      }
    });
    function noi() { const X = HAL21[k]; a.bao(che === 'nt' ? (u >= 1 ? `${k} nhận 1 electron tạo ion <b>${k}<sup>−</sup></b> (số oxi hoá −1), có cấu hình electron bền của khí hiếm.` : `<b>${X.ten}</b>: ${X.lop.length} lớp electron (${X.lop.join(', ')}), bán kính ${X.r} pm, độ âm điện ${soVN(X.x, 2)}.${k === 'F' ? ' F có độ âm điện lớn nhất nên <b>chỉ có số oxi hoá −1</b> trong mọi hợp chất.' : ''}`) : `Trong <b>${ctHTML(hc)}</b>, số oxi hoá của Cl là <b>${dauSo(HC[hc][0])}</b>. Cl liên kết với O có độ âm điện lớn hơn thì có số oxi hoá dương.`); }
    a.chon([['nt', '⚛️ Nguyên tử'], ['so', '📏 Số oxi hoá của Cl']], q => { che = q; n1.hidden = q !== 'nt'; n2.hidden = q !== 'so'; noi(); }, { td: 'Xem', dau: 'nt', imLang: true });
    const n1 = a.nhom('Halogen'), n2 = a.nhom('Chất chứa chlorine'); n2.hidden = true;
    a.chon(KH21.map(q => [q, q]), q => { k = q; u = 0; chay = false; noi(); }, { vao: n1, dau: 'Cl', imLang: true }); const h1 = a.hang(n1); h1.style.marginTop = '8px'; a.nut('➕ Nhận 1 electron', () => { u = 0; chay = true; }, { vao: h1 });
    a.chon(Object.keys(HC).map(q => [q, ctHTML(q)]), q => { hc = q; noi(); }, { vao: n2, dau: 'HCl', imLang: true });
    noi();
    a.ket(`<p>• Lớp electron ngoài cùng: ns<sup>2</sup>np<sup>5</sup> (7 electron) ⇒ dễ nhận 1 electron: ns<sup>2</sup>np<sup>5</sup> + 1e → ns<sup>2</sup>np<sup>6</sup>. Số oxi hoá đặc trưng trong hợp chất: <b>−1</b>.</p>
      <p>• Từ F đến I: số lớp electron tăng ⇒ bán kính <b>tăng</b>, độ âm điện <b>giảm</b> ⇒ tính oxi hoá <b>giảm dần</b>.</p><p>• Cl, Br, I liên kết với nguyên tố có độ âm điện lớn hơn có thể có số oxi hoá +1, +3, +5, +7. Fluorine <b>luôn là −1</b>.</p>`);
    a.hoi([{ h: 'Số oxi hoá của Cl trong HClO<sub>3</sub> là', d: ['+3', '+5', '+7', '−1'], dung: 1 }, { h: 'Nguyên tố halogen nào chỉ có số oxi hoá −1 trong mọi hợp chất?', d: ['F', 'Cl', 'Br', 'I'], dung: 0 }]);
  } },

/* ---------- 3. Kim loại cháy trong chlorine ---------- */
{ id: 'kim-loai', ic: '🔥', ten: 'Thí nghiệm ảo: sodium và dây sắt cháy trong khí chlorine',
  mo: 'Quan sát ngọn lửa, khói; rồi nhìn vi mô các electron chuyển từ kim loại sang chlorine.',
  chay(a) {
    a.huong('Chọn kim loại, bấm <b>Đưa vào bình Cl<sub>2</sub></b>. Bên phải là các nguyên tử: electron (vàng) đi từ kim loại sang Cl.');
    const s = a.svg('0 0 400 290'), g = a.s('g', {}, s); let k = 'Na', t = -1; const P = { Na: { pt: '2Na + Cl2 → 2NaCl', kl: 'Na', n: 2, e: 1, ncl: 2, ion: 'Na⁺', khoi: '#f8fafc', vien: '#94a3b8', mo: 'sodium nóng chảy cháy với ngọn lửa sáng chói, tạo tinh thể trắng NaCl', lua: '#fde047' }, Fe: { pt: '2Fe + 3Cl2 → 2FeCl3', kl: 'Fe', n: 2, e: 3, ncl: 6, ion: 'Fe³⁺', khoi: '#9a3412', vien: '#7c2d12', mo: 'dây sắt nung đỏ bốc cháy trong khí chlorine, tạo khói màu nâu đỏ FeCl3', lua: '#fb923c' } };
    a.lap((dt, tt) => {
      if (t >= 0) t = Math.min(8, t + dt); g.innerHTML = ''; const p = P[k], f = t < 0 ? 0 : Math.min(1, t), ch = t > 1 ? Math.min(1, (t - 1) / 5) : 0;
      binhTG(a, g, 88, 60, 150, 170, { khi: '#d9e45c', khiOp: .65 * (1 - ch * .85) });
      for (let i = 0; i < 18; i++) { const u = (i * .618) % 1, op = (1 - ch); if (i / 18 < op) { const y = 126 + ((i * 37) % 92) + Math.cos(tt * 1.2 + i) * 5, w = 24 + (y - 112) / 118 * 40, x = 88 + (u - .5) * 2 * w * .85 + Math.sin(tt + i) * 3; a.s('circle', { cx: x, cy: y, r: 3, fill: '#84911a' }, g); a.s('circle', { cx: x + 4.4, cy: y, r: 3, fill: '#84911a' }, g); } }
      for (let i = 0; i < 26; i++) if (i / 26 < ch) { const u = (tt * .12 + i * .37) % 1; a.s('circle', { cx: 34 + ((i * 47) % 108), cy: 222 - u * 110 * (1 - Math.abs(((i * 47) % 108) - 54) / 110), r: k === 'Fe' ? 8 : 4, fill: p.khoi, opacity: k === 'Fe' ? .5 : .85, stroke: k === 'Na' ? p.vien : 'none', 'stroke-width': .7 }, g); }
      if (ch > .1) a.s('rect', { x: 24, y: 224, width: 128, height: 5 * ch, rx: 2, fill: p.khoi, stroke: p.vien }, g);
      const y = -10 + f * 140; a.s('path', { d: `M88 ${y - 66} L88 ${y}`, stroke: '#64748b', 'stroke-width': 4 }, g);
      if (k === 'Na') { a.s('path', { d: `M72 ${y} Q88 ${y + 20} 104 ${y} Z`, fill: '#94a3b8', stroke: '#475569' }, g); if (ch < .95) a.s('ellipse', { cx: 88, cy: y - 2, rx: 12, ry: 6 * (1 - ch), fill: '#e2e8f0', stroke: '#64748b' }, g); } else { let d = `M88 ${y}`; for (let i = 0; i < 26 * (1 - ch * .85); i++) d += ` q6 1.6 0 3.2`; a.s('path', { d, stroke: t >= 0 ? '#ef4444' : '#78716c', 'stroke-width': 3, fill: 'none' }, g); }
      if (t > .9 && ch < 1) { const l = Math.sin(tt * 17) * 4; a.s('circle', { cx: 88, cy: y + 8, r: 34 + l, fill: p.lua, opacity: .25 }, g); a.s('circle', { cx: 88, cy: y + 8, r: 16 + l, fill: p.lua, opacity: .75 }, g); for (let i = 0; i < 9; i++) { const u = (tt * 2 + i / 9) % 1, an = i * 2.4; a.s('circle', { cx: 88 + Math.cos(an) * u * 40, cy: y + 8 + Math.sin(an) * u * 34, r: 2, fill: '#f97316', opacity: 1 - u }, g); } }
      a.chu(g, 88, 254, 'bình khí Cl2', { 'font-size': 12 }); a.chu(g, 200, 282, p.pt, { 'font-size': 15, 'font-weight': 900 });
      // vi mô
      hopChu(a, g, 184, 24, 208, 232, 'var(--goi)'); a.chu(g, 288, 44, 'nhìn vi mô', { 'font-size': 11, class: 'mo' }); const ue = t < 1.2 ? 0 : Math.min(1, (t - 1.2) / 3.6);
      const M = k === 'Na' ? [[226, 92], [226, 192]] : [[222, 92], [222, 194]], C = k === 'Na' ? [[344, 92], [344, 192]] : [[316, 76], [362, 99], [316, 122], [316, 170], [362, 193], [316, 217]];
      if (ue < 1) (k === 'Na' ? [[0, 1]] : [[0, 1], [2, 3], [4, 5]]).forEach(([i, j]) => a.s('line', { x1: C[i][0], y1: C[i][1], x2: C[j][0], y2: C[j][1], stroke: 'var(--net)', 'stroke-width': 3, opacity: 1 - ue }, g));
      M.forEach(([x, y2]) => cauHat(a, g, x, y2, ue >= 1 ? 18 : 23, k === 'Na' ? '#a78bfa' : '#78716c', ue >= 1 ? p.ion : p.kl)); C.forEach(([x, y2]) => cauHat(a, g, x, y2, ue >= 1 ? (k === 'Na' ? 22 : 18) : (k === 'Na' ? 18 : 15), '#84a80a', ue >= 1 ? 'Cl⁻' : 'Cl'));
      C.forEach(([x, y2], j) => { const m = M[k === 'Na' ? j : Math.floor(j / 3)], q = Math.max(0, Math.min(1, ue * 1.6 - j * .1)), e = q * q * (3 - 2 * q); if (t >= 0 && q < 1) a.s('circle', { cx: m[0] + 22 + (x - 18 - m[0] - 22) * e, cy: (m[1] + (k === 'Fe' ? (j % 3 - 1) * 12 : 0)) * (1 - e) + y2 * e, r: 5, fill: '#facc15', stroke: '#a16207' }, g); });
      a.chu(g, 288, 248, ue >= 1 ? (k === 'Na' ? '2Na → 2Na⁺ + 2e; Cl₂ + 2e → 2Cl⁻' : '2Fe → 2Fe³⁺ + 6e; 3Cl₂ + 6e → 6Cl⁻') : 'electron: ● vàng', { 'font-size': 10 });
    });
    function noi() { const p = P[k]; a.bao(t < 0 ? `Sẽ đưa ${k === 'Na' ? 'sodium nóng chảy' : 'dây sắt nung đỏ'} vào bình khí chlorine màu vàng lục.` : `Hiện tượng: ${p.mo.replace('FeCl3', 'FeCl<sub>3</sub>')}.<br><b>${ctHTML(p.pt)}</b> — ${p.kl} là chất <b>khử</b> (nhường ${p.e} electron mỗi nguyên tử), Cl<sub>2</sub> là chất <b>oxi hoá</b>.`); }
    a.chon([['Na', 'Sodium (Na)'], ['Fe', 'Dây sắt (Fe)']], q => { k = q; t = -1; noi(); }, { td: 'Kim loại', dau: 'Na', imLang: true });
    const h = a.hang(a.nhom()); a.nut('⬇ Đưa vào bình Cl₂', () => { t = 0; noi(); }, { vao: h }); a.nut('↺ Làm lại', () => { t = -1; noi(); }, { vao: h, phu: true }); noi();
    a.ket(`<p>• Halogen phản ứng trực tiếp với nhiều kim loại tạo muối halide: 2Na + Cl<sub>2</sub> → 2NaCl; 2Fe + 3Cl<sub>2</sub> → 2FeCl<sub>3</sub>.</p><p>• Cl<sub>2</sub> oxi hoá sắt lên số oxi hoá <b>+3</b> (tạo FeCl<sub>3</sub>, không phải FeCl<sub>2</sub>).</p><p>• Kim loại nhường electron: chất khử; chlorine nhận electron: chất oxi hoá.</p>`);
    a.hoi([{ h: 'Sản phẩm khi đốt dây sắt trong khí chlorine là', d: ['FeCl<sub>2</sub>', 'FeCl<sub>3</sub>', 'hỗn hợp FeCl<sub>2</sub> và HCl', 'Fe<sub>2</sub>O<sub>3</sub>'], dung: 1 }, { h: 'Trong phản ứng 2Fe + 3Cl<sub>2</sub> → 2FeCl<sub>3</sub>, mỗi phân tử Cl<sub>2</sub>', d: ['nhường 2 electron', 'nhận 2 electron', 'nhận 1 electron', 'nhận 3 electron'], dung: 1 }]);
  } },

/* ---------- 4. Halogen + hydrogen ---------- */
{ id: 'hydrogen', ic: '💣', ten: 'Halogen tác dụng với hydrogen: điều kiện nào mới phản ứng?',
  mo: 'Thử từng halogen ở từng điều kiện: bóng tối, ánh sáng, đun nóng có xúc tác. So sánh khả năng phản ứng và năng lượng.',
  chay(a) {
    a.huong('Chọn halogen và điều kiện rồi bấm <b>Thử</b>. Tìm điều kiện “nhẹ” nhất mà mỗi halogen phản ứng được.');
    const DK = { toi: '🌑 bóng tối, nhiệt độ phòng', sang: '☀️ chiếu sáng', n200: '🔥 ~200 °C, Pt', n300: '🔥 ~300 °C, Pt' };
    const KQ = { F: { toi: 'no', sang: 'no', n200: 'no', n300: 'no' }, Cl: { toi: '0', sang: 'no', n200: 'no', n300: 'no' }, Br: { toi: '0', sang: '0', n200: 'co', n300: 'co' }, I: { toi: '0', sang: '0', n200: '0', n300: 'tn' } };
    const CHU = { '0': 'không phản ứng đáng kể ở điều kiện này', no: 'phản ứng mạnh, gây nổ', co: 'phản ứng, không gây nổ', tn: 'phản ứng thuận nghịch, không hoàn toàn' };
    const s = a.svg('0 0 400 300'), g = a.s('g', {}, s); let k = 'F', d = 'toi', t = -1; const HH = hatBaThe(16, 176, 118);
    a.lap((dt, tt) => {
      if (t >= 0) t = Math.min(4, t + dt); g.innerHTML = ''; const X = HAL21[k], kq = KQ[k][d], on = t > .6, f = on ? Math.min(1, (t - .6) / 1.4) : 0; HH.buoc(dt, tt, 2, d[0] === 'n' ? 1.6 : 1);
      a.s('rect', { x: 8, y: 30, width: 216, height: 164, rx: 16, fill: d === 'toi' ? '#1e293b' : d === 'sang' ? '#fef9c3' : '#ffedd5', stroke: 'var(--line)' }, g);
      if (d === 'sang') { a.s('circle', { cx: 24, cy: 34, r: 18, fill: '#facc15' }, g); for (let i = 0; i < 4; i++) a.s('line', { x1: 34 + i * 3, y1: 46 - i * 7, x2: 60 + i * 14, y2: 70 - i * 9, stroke: '#eab308', 'stroke-width': 2, opacity: .8 }, g); }
      if (d[0] === 'n') { for (let i = 0; i < 6; i++) { const l = Math.sin(tt * 11 + i) * 3; a.s('path', { d: `M${36 + i * 32 - 7} 212 Q${36 + i * 32 - 8 + l} 202 ${36 + i * 32 + l} 190 Q${36 + i * 32 + 8 + l} 202 ${36 + i * 32 + 7} 212 Z`, fill: '#f97316', opacity: .8 }, g); } a.s('rect', { x: 92, y: 166, width: 48, height: 8, rx: 2, fill: '#cbd5e1', stroke: '#64748b' }, g); a.chu(g, 116, 188, 'Pt', { 'font-size': 10, style: 'fill:#334155' }); }
      a.s('rect', { x: 20, y: 44, width: 192, height: 136, rx: 12, fill: kq === '0' ? X.khi : tronMau(X.khi, '#ffffff', kq === 'tn' ? f * .4 : f), opacity: .55, stroke: '#94a3b8', 'stroke-width': 2 }, g);
      HH.p.forEach((q, i) => { const x = 28 + q.x, y = 52 + q.y, h2 = i % 2 === 0, dx = Math.cos(q.a) * 6, dy = Math.sin(q.a) * 6, ra = kq === '0' ? false : kq === 'tn' ? f > .5 && i % 4 < 1 : f > i / 18; const mX = tronMau(X.ran, '#000000', k === 'F' || k === 'Cl' ? .3 : 0);
        if (ra) { a.s('circle', { cx: x - dx, cy: y - dy, r: 5, fill: '#f1f5f9', stroke: '#334155' }, g); a.s('circle', { cx: x + dx, cy: y + dy, r: 7.5, fill: mX, stroke: '#fff' }, g); } else if (h2) { a.s('circle', { cx: x - dx * .7, cy: y - dy * .7, r: 5, fill: '#f1f5f9', stroke: '#334155' }, g); a.s('circle', { cx: x + dx * .7, cy: y + dy * .7, r: 5, fill: '#f1f5f9', stroke: '#334155' }, g); } else { a.s('circle', { cx: x - dx, cy: y - dy, r: 7.5, fill: mX, stroke: '#fff' }, g); a.s('circle', { cx: x + dx, cy: y + dy, r: 7.5, fill: mX, stroke: '#fff' }, g); } });
      if (kq === 'no' && on && t < 1.7) { const r = (t - .6) * 150; a.s('circle', { cx: 116, cy: 112, r, fill: '#fde047', opacity: Math.max(0, .8 - (t - .6) * .7) }, g); a.s('circle', { cx: 116, cy: 112, r: r * .6, fill: '#f97316', opacity: Math.max(0, .8 - (t - .6) * .7) }, g); a.chu(g, 116, 124, '💥', { 'font-size': 46 }); }
      a.chu(g, 116, 20, `H2 + ${X.p}  ·  ${d === 'toi' ? 'bóng tối' : d === 'sang' ? 'chiếu sáng' : d === 'n200' ? 'khoảng 200 °C' : 'khoảng 300 °C'}`, { 'font-size': 12.5 });
      // bảng năng lượng
      a.chu(g, 312, 20, 'năng lượng liên kết H–X', { 'font-size': 10.5 }); KH21.forEach((q, i) => { const y = 34 + i * 25, L = HAL21[q].hx * .16; a.chu(g, 252, y + 14, 'H–' + q, { 'font-size': 11.5, 'text-anchor': 'end', 'font-weight': q === k ? 900 : 600 }); a.s('rect', { x: 258, y, width: L, height: 19, rx: 4, fill: q === k ? '#0e7490' : '#a5d8e6' }, g); a.chu(g, 262 + L, y + 14, HAL21[q].hx + '', { 'font-size': 11, 'text-anchor': 'start' }); });
      a.chu(g, 312, 152, 'toả ra khi tạo 2 mol HX (kJ)', { 'font-size': 10.5 }); KH21.forEach((q, i) => { const y = 160 + i * 14, L = -HAL21[q].dh * .17; a.s('rect', { x: 258, y, width: Math.max(2, L), height: 11, rx: 3, fill: q === k ? '#ea580c' : '#fed7aa' }, g); a.chu(g, 262 + Math.max(2, L), y + 9.5, -HAL21[q].dh + '', { 'font-size': 10, 'text-anchor': 'start' }); a.chu(g, 252, y + 9.5, q, { 'font-size': 10, 'text-anchor': 'end' }); });
      // bảng kết quả
      [['tối', 'toi'], ['sáng', 'sang'], ['200 °C', 'n200'], ['300 °C', 'n300']].forEach(([c, m], j) => a.chu(g, 116 + j * 74, 232, c, { 'font-size': 10.5, class: 'mo' })); KH21.forEach((q, i) => { a.chu(g, 46, 248 + i * 15.5, HAL21[q].p, { 'font-size': 12 }); ['toi', 'sang', 'n200', 'n300'].forEach((m, j) => { const da = thu[q + m], r = KQ[q][m]; a.s('rect', { x: 82 + j * 74, y: 237 + i * 15.5, width: 68, height: 13.5, rx: 4, fill: !da ? 'var(--soft)' : r === '0' ? '#e2e8f0' : r === 'no' ? '#fca5a5' : r === 'co' ? '#86efac' : '#fde68a', stroke: q === k && m === d ? '#dc2626' : 'var(--line)' }, g); if (da) a.chu(g, 116 + j * 74, 247.5 + i * 15.5, r === '0' ? 'không đáng kể' : r === 'no' ? 'nổ' : r === 'co' ? 'có' : 'thuận nghịch', { 'font-size': r === '0' ? 8.5 : 10, style: 'fill:#1e293b' }); }); });
    });
    const thu = {};
    function noi() { const X = HAL21[k]; a.bao(t < 0 ? 'Bấm <b>Thử</b> để xem kết quả. Ô trong bảng sẽ được điền.' : `H<sub>2</sub> + ${ctHTML(X.p)}: <b>${CHU[KQ[k][d]]}</b>.${KQ[k][d] !== '0' ? ` H<sub>2</sub> + ${ctHTML(X.p)} ${k === 'I' ? '⇌' : '→'} 2H${k}; ${'Δ<sub>r</sub>H'} = 436 + ${X.xx} − 2·${X.hx} = <b>${soVN(X.dh)} kJ</b>.` : ''}`); }
    a.chon(KH21.map(q => [q, ctHTML(HAL21[q].p)]), q => { k = q; t = -1; noi(); }, { td: 'Halogen', dau: 'F', imLang: true }); a.chon(Object.keys(DK).map(q => [q, DK[q]]), q => { d = q; t = -1; noi(); }, { td: 'Điều kiện', dau: 'toi', imLang: true });
    const h = a.hang(a.nhom()); a.nut('▶ Thử', () => { t = 0; thu[k + d] = 1; noi(); }, { vao: h }); a.nut('↺ Xoá bảng', () => { Object.keys(thu).forEach(x => delete thu[x]); t = -1; noi(); }, { vao: h, phu: true }); noi();
    a.ket(`<table class="bang"><tr><th>Phản ứng</th><th>Điều kiện</th><th>Đặc điểm</th></tr><tr><td>H<sub>2</sub> + F<sub>2</sub> → 2HF</td><td>ngay ở nhiệt độ phòng, trong bóng tối</td><td>nổ mạnh</td></tr><tr><td>H<sub>2</sub> + Cl<sub>2</sub> → 2HCl</td><td>ánh sáng hoặc t°</td><td>gây nổ</td></tr><tr><td>H<sub>2</sub> + Br<sub>2</sub> → 2HBr</td><td>~200 °C, Pt</td><td>không gây nổ</td></tr><tr><td>H<sub>2</sub> + I<sub>2</sub> ⇌ 2HI</td><td>~300 °C, Pt</td><td>thuận nghịch</td></tr></table>
      <p>• Mức độ phản ứng giảm dần từ F<sub>2</sub> đến I<sub>2</sub>, phù hợp với tính oxi hoá giảm dần. Liên kết H–X kém bền dần (569 → 432 → 366 → 299 kJ/mol) nên nhiệt toả ra ít dần.</p>`);
    a.hoi([{ h: 'Phản ứng nào là phản ứng thuận nghịch?', d: ['H<sub>2</sub> + F<sub>2</sub>', 'H<sub>2</sub> + Cl<sub>2</sub>', 'H<sub>2</sub> + Br<sub>2</sub>', 'H<sub>2</sub> + I<sub>2</sub>'], dung: 3 }, { h: 'Hỗn hợp H<sub>2</sub> và Cl<sub>2</sub> để trong bóng tối, nhiệt độ phòng rồi đưa ra ánh sáng thì', d: ['không có gì xảy ra', 'nổ', 'tạo chất lỏng nâu đỏ', 'chỉ phản ứng khi có Pt'], dung: 1 }]);
  } },

/* ---------- 5. Giấy màu ---------- */
{ id: 'tay-mau', ic: '🎨', ten: 'Thí nghiệm ảo: khí chlorine ẩm tẩy màu',
  mo: 'Treo giấy màu khô và giấy màu ẩm vào bình khí chlorine. Vì sao chỉ giấy ẩm mất màu? Nhìn vi mô để thấy HClO.',
  chay(a) {
    a.huong('Chọn màu giấy, bấm <b>Đưa giấy vào bình</b>. So sánh giấy <b>khô</b> (trái) và giấy <b>ẩm</b> (phải).');
    const s = a.svg('0 0 400 290'), g = a.s('g', {}, s); let m = '#ec4899', t = -1, che = 'tn'; const HH = hatBaThe(26, 350, 190);
    a.lap((dt, tt) => {
      if (t >= 0) t = Math.min(8, t + dt); g.innerHTML = '';
      const f = t < 0 ? 0 : Math.min(1, t / 1.2), tay = t < 1.4 ? 0 : Math.min(1, (t - 1.4) / 4);
      if (che === 'tn') [[100, 0, 'giấy màu khô'], [300, 1, 'giấy màu ẩm']].forEach(([cx, am, ten]) => {
        binhTG(a, g, cx, 70, 150, 170, { khi: '#d9e45c', khiOp: .6 });
        const y = 14 + f * 110; a.s('path', { d: `M${cx} ${y - 60} L${cx} ${y}`, stroke: '#64748b', 'stroke-width': 3 }, g); if (f > .9) a.s('rect', { x: cx - 24, y: 60, width: 48, height: 14, rx: 4, fill: '#a16207' }, g);
        const mau = am ? tronMau(m, '#fffbeb', tay) : m; a.s('path', { d: `M${cx - 19} ${y} L${cx + 19} ${y} L${cx + 19} ${y + 62} Q${cx} ${y + 68} ${cx - 19} ${y + 62} Z`, fill: mau, stroke: '#00000033' }, g);
        if (am) for (let i = 0; i < 6; i++) a.s('path', { d: `M${cx - 13 + (i % 3) * 13} ${y + 14 + Math.floor(i / 3) * 26} q-4 7 0 9 q4 -2 0 -9`, fill: '#60a5fa', opacity: .8 }, g);
        for (let i = 0; i < 12; i++) { const x = cx - 56 + ((i * 41) % 112), y2 = 160 + ((i * 29) % 70); const w = (y2 - 121) / 119 * 64; if (Math.abs(x - cx) < w) { a.s('circle', { cx: x + Math.sin(tt + i) * 4, cy: y2 + Math.cos(tt + i) * 4, r: 3, fill: '#84911a' }, g); a.s('circle', { cx: x + 4.5 + Math.sin(tt + i) * 4, cy: y2 + Math.cos(tt + i) * 4, r: 3, fill: '#84911a' }, g); } }
        a.chu(g, cx, 262, ten, { 'font-size': 14 }); a.chu(g, cx, 281, tay >= 1 ? (am ? 'mất màu' : 'không mất màu') : '', { 'font-size': 14, 'font-weight': 900, style: 'fill:' + (am ? 'var(--dung)' : 'var(--sai)') }); });
      else { HH.buoc(dt, tt, 2, .6); hopChu(a, g, 10, 34, 380, 222, '#dbeafe', 'var(--kinhvien)'); a.chu(g, 200, 24, 'trên mặt giấy ẩm: Cl2 + H2O ⇌ HCl + HClO', { 'font-size': 13 });
        for (let i = 0; i < 12; i++) { const ti = Math.max(0, Math.min(1, tay * 12 - i)); cauHat(a, g, 38 + i * 29.5, 238, 12, tronMau(m, '#f5f5f4', ti), ti >= 1 ? '' : ''); }
        HH.p.forEach((q, i) => { const x = 25 + q.x, y = 46 + q.y * .9, r = i % 3 === 0 ? 'Cl2' : 'H2O'; const bien = t > 1 && i / 26 < tay; if (bien) { if (i % 2) { cauHat(a, g, x, y, 11, '#f97316', 'HClO'); } else cauHat(a, g, x, y, 10, '#0ea5e9', 'HCl'); } else if (r === 'Cl2') cauHat(a, g, x, y, 11, '#84911a', 'Cl₂'); else cauHat(a, g, x, y, 10, '#93c5fd', 'H₂O', '#1e3a8a'); });
        a.chu(g, 200, 278, 'hàng dưới: phân tử chất màu trên giấy, bị HClO (cam) oxi hoá nên mất màu', { 'font-size': 10.5, class: 'mo' }); }
      noi();
    });
    function noi() { a.bao(t < 0 ? 'Hai bình cùng chứa khí Cl<sub>2</sub>. Em đoán giấy nào mất màu?' : t < 5.4 ? 'Đang quan sát…' : 'Giấy <b>khô</b> giữ nguyên màu; giấy <b>ẩm</b> mất màu. Cl<sub>2</sub> tác dụng với nước tạo <b>HClO</b> có tính oxi hoá mạnh, tẩy màu giấy.'); }
    a.chon([['#ec4899', 'hồng'], ['#2563eb', 'xanh'], ['#f97316', 'cam'], ['#7c3aed', 'tím']], q => { m = q; t = -1; }, { td: 'Màu giấy', dau: m, imLang: true });
    a.chon([['tn', '🧪 Thí nghiệm'], ['vm', '🔬 Nhìn vi mô']], q => { che = q; }, { td: 'Cách nhìn', dau: 'tn', imLang: true });
    const h = a.hang(a.nhom()); a.nut('⬇ Đưa giấy vào bình', () => { t = 0; }, { vao: h }); a.nut('↺ Làm lại', () => { t = -1; }, { vao: h, phu: true }); noi();
    a.ket(`<p>• Cl<sub>2</sub> + H<sub>2</sub>O ⇌ HCl + HClO. <b>HClO</b> có tính oxi hoá mạnh nên chlorine ẩm (nước chlorine) có khả năng <b>tẩy màu, diệt khuẩn</b>; khí chlorine khô không tẩy màu.</p>
      <p>• Cl: 0 → −1 (trong HCl) và 0 → +1 (trong HClO): Cl<sub>2</sub> vừa là chất oxi hoá, vừa là chất khử ⇒ phản ứng <b>tự oxi hoá – tự khử</b>.</p><p>• Với dung dịch kiềm: Cl<sub>2</sub> + 2NaOH → NaCl + NaClO + H<sub>2</sub>O (nước Javel); đun nóng: 3Cl<sub>2</sub> + 6KOH → 5KCl + KClO<sub>3</sub> + 3H<sub>2</sub>O.</p>`);
    a.hoi([{ h: 'Chất trực tiếp làm mất màu giấy ẩm trong khí chlorine là', d: ['HCl', 'HClO', 'H<sub>2</sub>O', 'O<sub>2</sub>'], dung: 1 }, { h: 'Trong phản ứng Cl<sub>2</sub> + H<sub>2</sub>O ⇌ HCl + HClO, vai trò của Cl<sub>2</sub> là', d: ['chỉ là chất oxi hoá', 'chỉ là chất khử', 'vừa là chất oxi hoá vừa là chất khử', 'chất xúc tác'], dung: 2 }]);
  } },

/* ---------- 6. Tác dụng với dung dịch halide ---------- */
{ id: 'day-halide', ic: '🧪', ten: 'Thí nghiệm ảo: halogen đẩy nhau ra khỏi dung dịch muối',
  mo: 'Nhỏ nước Cl₂, Br₂, I₂ vào NaCl, NaBr, NaI; thử bằng hồ tinh bột. Rút ra thứ tự tính oxi hoá Cl₂ > Br₂ > I₂.',
  chay(a) {
    a.huong('Chọn nước halogen rồi bấm <b>Nhỏ vào cả 3 ống</b>. Muốn biết có I<sub>2</sub> hay không, nhỏ thêm <b>hồ tinh bột</b>.');
    const MUOI = ['Cl', 'Br', 'I'], BAC = { Cl: 3, Br: 2, I: 1 }, MAU = { Cl: '#f4f8c8', Br: '#f0a53c', I: '#b4742c' }; const s = a.svg('0 0 400 290'), g = a.s('g', {}, s); let x = 'Cl', t = -1, hb = -1; const ghi = {};
    const pu = m => BAC[x] > BAC[m], co = m => pu(m) ? m : x;
    a.lap((dt, tt) => {
      if (t >= 0) t = Math.min(4, t + dt); if (hb >= 0) hb = Math.min(2, hb + dt); g.innerHTML = '';
      a.s('rect', { x: 20, y: 166, width: 360, height: 14, rx: 4, fill: '#d6a875' }, g); a.s('rect', { x: 20, y: 84, width: 360, height: 10, rx: 4, fill: '#d6a875', opacity: .6 }, g);
      MUOI.forEach((m, i) => { const cx = 74 + i * 126, f = t < 0 ? 0 : Math.max(0, Math.min(1, (t - .8) / 1.6)), moi = co(m); let mau = tronMau('#eaf3fb', MAU[moi], f); const den = hb > .6 && moi === 'I' && t > 0; if (den) mau = tronMau(mau, '#312e81', Math.min(1, (hb - .6) / 1));
        ongNghiem(a, g, cx - 21, 50, 42, 190, { muc: .5 + (t > .8 ? .06 : 0), mau }); a.s('rect', { x: cx - 26, y: 166, width: 52, height: 14, fill: '#d6a875' }, g); a.chu(g, cx, 177, `(${i + 1})`, { 'font-size': 11, style: 'fill:#3f2a14' });
        if (t >= 0 && t < 1.6) for (let j = 0; j < 3; j++) { const u = (t * 1.4 - j * .35); if (u > 0 && u < 1) a.s('path', { d: `M${cx} ${22 + u * 116} q-5 9 0 12 q5 -3 0 -12`, fill: MAU[x], stroke: '#a16207', 'stroke-width': .6 }, g); }
        if (hb >= 0 && hb < .8) { const u = hb / .8; a.s('path', { d: `M${cx} ${22 + u * 116} q-5 9 0 12 q5 -3 0 -12`, fill: '#fff', stroke: '#64748b' }, g); }
        if (f > .2 && f < 1) for (let j = 0; j < 6; j++) a.s('circle', { cx: cx - 13 + (j * 11) % 26, cy: 150 + ((tt * 30 + j * 17) % 70), r: 3, fill: MAU[moi], opacity: .7 }, g);
        a.chu(g, cx, 34, 'Na' + m, { 'font-size': 15, 'font-weight': 900 });
        if (t > 2.4) { a.chu(g, cx, 258, pu(m) ? `tạo ${m}2` : 'không phản ứng', { 'font-size': 12.5, style: 'fill:' + (pu(m) ? 'var(--dung)' : 'var(--mute)') }); a.chu(g, cx, 275, den ? 'xanh tím' : { Cl: 'gần như không màu', Br: 'vàng cam', I: 'vàng nâu' }[moi], { 'font-size': 11, class: 'mo' }); }
      });
      a.chu(g, 200, 16, 'thuốc thử: nước ' + x + '2', { 'font-size': 12 });
    });
    function noi() { if (t < 0) return a.bao('Ba ống chứa dung dịch NaCl, NaBr, NaI không màu. Bấm <b>Nhỏ vào cả 3 ống</b>.'); if (t < 2.4) return a.bao('Đang lắc đều…'); const r = MUOI.filter(pu); a.bao((r.length ? r.map(m => `${x}<sub>2</sub> + 2Na${m} → 2Na${x} + ${m}<sub>2</sub>`).join('<br>') + `<br>⇒ ${x}<sub>2</sub> có tính oxi hoá mạnh hơn ${r.map(m => m + '<sub>2</sub>').join(', ')}.` : `${x}<sub>2</sub> không đẩy được halogen nào ra khỏi muối: tính oxi hoá <b>yếu nhất</b> trong ba halogen.`) + (hb > .8 ? ` Hồ tinh bột hoá <b>xanh tím</b> ở ống có I<sub>2</sub>.` : '') + (MUOI.some(m => m === x) && t > 2.4 ? ` <span class="ghi">(Ống không phản ứng chỉ có màu của nước ${x}<sub>2</sub> nhỏ vào.)</span>` : '')); bang(); }
    let cu = ''; a.lap(() => { const k2 = x + (t < 0 ? 0 : t < 2.4 ? 1 : 2) + (hb > .8); if (k2 !== cu) { cu = k2; noi(); } });
    a.chon(MUOI.map(m => [m, 'nước ' + m + '<sub>2</sub>']), q => { x = q; t = -1; hb = -1; }, { td: 'Thuốc thử', dau: 'Cl', imLang: true });
    const h = a.hang(a.nhom()); a.nut('💧 Nhỏ vào cả 3 ống', () => { t = 0; hb = -1; }, { vao: h }); a.nut('🥣 Hồ tinh bột', () => { if (t > 2) hb = 0; else a.bao('Em nhỏ nước halogen và đợi một lát trước đã nhé.'); }, { vao: h, phu: true });
    const nb = a.nhom('Bảng kết quả của em'), tb = document.createElement('div'); nb.appendChild(tb);
    function bang() { if (t >= 2.4) MUOI.forEach(m => ghi[x + m] = pu(m)); tb.innerHTML = `<table class="bang"><tr><th></th>${MUOI.map(m => `<th>Na${m}</th>`).join('')}</tr>${MUOI.map(q => `<tr><th>${q}<sub>2</sub></th>${MUOI.map(m => `<td>${ghi[q + m] === undefined ? '?' : ghi[q + m] ? '✔ tạo ' + m + '<sub>2</sub>' : '—'}</td>`).join('')}</tr>`).join('')}</table>`; } bang();
    a.ket(`<p>• Cl<sub>2</sub> + 2NaBr → 2NaCl + Br<sub>2</sub>; Cl<sub>2</sub> + 2NaI → 2NaCl + I<sub>2</sub>; Br<sub>2</sub> + 2NaI → 2NaBr + I<sub>2</sub>.</p><p>• Halogen có tính oxi hoá mạnh hơn đẩy halogen yếu hơn ra khỏi dung dịch muối ⇒ tính oxi hoá: <b>Cl<sub>2</sub> &gt; Br<sub>2</sub> &gt; I<sub>2</sub></b>.</p><p>• Nhận ra I<sub>2</sub> bằng <b>hồ tinh bột</b> (xanh tím). Phản ứng Cl<sub>2</sub> với Br<sup>−</sup> dùng để điều chế bromine từ nước biển.</p>`);
    a.hoi([{ h: 'Nhỏ nước bromine vào dung dịch nào sẽ có phản ứng?', d: ['NaCl', 'NaF', 'NaBr', 'NaI'], dung: 3 }, { h: 'Thuốc thử chứng tỏ có I<sub>2</sub> sinh ra là', d: ['phenolphthalein', 'hồ tinh bột', 'quỳ tím', 'dung dịch NaCl'], dung: 1 }]);
  } },

/* ---------- 7. Điều chế trong phòng thí nghiệm ---------- */
{ id: 'dieu-che', ic: '⚗️', ten: 'Lắp bộ điều chế khí chlorine trong phòng thí nghiệm',
  mo: 'MnO₂ hoặc KMnO₄ với HCl đặc. Bỏ bớt từng bình để thấy mỗi bình có nhiệm vụ gì, và vì sao phải có bông tẩm NaOH.',
  chay(a) {
    a.huong('Bật hoặc tắt từng bộ phận, rồi bấm <b>Tiến hành</b>. Xem khí thu được có tinh khiết và an toàn không.');
    const s = a.svg('0 0 400 290'), g = a.s('g', {}, s); let ch = 'Mn', r = true, kh = true, bo = true, t = -1;
    a.lap((dt, tt) => {
      if (t >= 0) t = Math.min(8, t + dt); g.innerHTML = ''; const ch1 = t > 0, d = ch === 'Mn', day = t < 2 ? 0 : Math.min(1, (t - 2) / 5), LUC = '#d9e45c';
      // bình cầu
      a.s('circle', { cx: 62, cy: 172, r: 38, fill: ch1 ? LUC : 'var(--kinh)', opacity: .55, stroke: 'none' }, g); a.s('path', { d: 'M28 188 A38 38 0 0 0 96 188 Z', fill: d ? '#cbd5c0' : '#c4a7d6', opacity: .9 }, g); for (let i = 0; i < 14; i++) a.s('circle', { cx: 42 + (i * 13) % 42, cy: 201 - (i % 3) * 3, r: 2.2, fill: d ? '#1c1917' : '#581c87' }, g);
      a.s('path', { d: 'M54 136 L54 96 M70 136 L70 96', stroke: 'var(--kinhvien)', 'stroke-width': 2.4 }, g); a.s('circle', { cx: 62, cy: 172, r: 38, fill: 'none', stroke: 'var(--kinhvien)', 'stroke-width': 2.6 }, g); a.s('rect', { x: 50, y: 92, width: 24, height: 12, rx: 3, fill: '#a16207' }, g);
      a.s('path', { d: 'M62 150 L62 84 M62 84 Q42 76 44 52 L80 52 Q82 76 62 84', fill: 'none', stroke: 'var(--kinhvien)', 'stroke-width': 2.4 }, g); a.s('path', { d: `M47 ${58 + Math.min(16, Math.max(0, t) * 2)} L77 ${58 + Math.min(16, Math.max(0, t) * 2)} Q76 76 62 82 Q48 76 47 ${58 + Math.min(16, Math.max(0, t) * 2)} Z`, fill: '#bfdbfe' }, g); a.s('rect', { x: 55, y: 85, width: 14, height: 5, fill: '#0f766e' }, g);
      if (ch1 && t < 7) { const u = (tt * 1.4) % 1; a.s('path', { d: `M62 ${152 + u * 20} q-3 6 0 8 q3 -2 0 -8`, fill: '#60a5fa' }, g); bongBong(a, g, 38, 86, 200, 176, 10, tt, { toc: 26, mau: LUC, vien: '#84911a' }); }
      if (d) denCon(a, g, 62, 286, tt, ch1); else a.chu(g, 62, 238, 'không cần đun', { 'font-size': 10.5, class: 'mo' });
      a.chu(g, 62, 42, 'HCl đặc', { 'font-size': 11 }); a.chu(g, 106, 222, d ? 'MnO2' : 'KMnO4', { 'font-size': 11 });
      // ống dẫn + bình rửa
      const ve = (x, co, mau, ten, ten2) => { if (!co) { a.s('path', { d: `M${x - 40} 112 L${x + 40} 112`, stroke: 'var(--net2)', 'stroke-width': 4 }, g); a.chu(g, x, 176, '(bỏ)', { 'font-size': 11, class: 'mo' }); return; } a.s('path', { d: `M${x - 40} 112 L${x - 10} 112 L${x - 10} 194 M${x + 40} 112 L${x + 10} 112 L${x + 10} 144`, stroke: 'var(--net2)', 'stroke-width': 4, fill: 'none' }, g); a.s('rect', { x: x - 26, y: 132, width: 52, height: 76, rx: 8, fill: ch1 ? LUC : 'none', opacity: .35 }, g); a.s('rect', { x: x - 24, y: 164, width: 48, height: 42, rx: 6, fill: mau, opacity: .85 }, g); a.s('rect', { x: x - 26, y: 132, width: 52, height: 76, rx: 8, fill: 'none', stroke: 'var(--kinhvien)', 'stroke-width': 2.4 }, g); a.s('rect', { x: x - 18, y: 124, width: 36, height: 10, rx: 3, fill: '#a16207' }, g); if (t > 1) bongBong(a, g, x - 14, x - 6, 196, 164, 5, tt, { toc: 34, mau: LUC, vien: '#84911a' }); a.chu(g, x, 226, ten, { 'font-size': 10.5 }); a.chu(g, x, 240, ten2, { 'font-size': 10, class: 'mo' }); };
      a.s('path', { d: 'M70 100 Q84 100 84 112 L128 112', stroke: 'var(--net2)', 'stroke-width': 4, fill: 'none' }, g); ve(160, r, '#e0f2fe', 'NaCl bão hoà', 'giữ khí HCl'); ve(240, kh, '#fef3c7', 'H2SO4 đặc', 'giữ hơi nước');
      a.s('path', { d: 'M272 112 L336 112 L336 222', stroke: 'var(--net2)', 'stroke-width': 4, fill: 'none' }, g);
      // bình thu
      binhTG(a, g, 336, 122, 92, 112, {}); a.s('path', { d: `M${336 - 46 + 4} 228 L${336 + 46 - 4} 228 L${336 + 16 + (1 - day) * 28} ${230 - day * 104} L${336 - 16 - (1 - day) * 28} ${230 - day * 104} Z`, fill: LUC, opacity: .8 }, g);
      if (bo) { a.s('ellipse', { cx: 336, cy: 124, rx: 17, ry: 8, fill: '#fff', stroke: '#94a3b8' }, g); a.chu(g, 372, 92, 'bông', { 'font-size': 10 }); a.chu(g, 372, 104, 'tẩm NaOH', { 'font-size': 9.5 }); }
      if (day > .2 && !r) for (let i = 0; i < 5; i++) { a.s('circle', { cx: 312 + i * 12, cy: 216 - (i % 2) * 16, r: 4, fill: '#f97316' }, g); } if (day > .2 && !kh) for (let i = 0; i < 5; i++) a.s('path', { d: `M${314 + i * 11} ${196 - (i % 2) * 12} q-4 7 0 9 q4 -2 0 -9`, fill: '#3b82f6' }, g);
      if (!bo && day > .6) for (let i = 0; i < 8; i++) { const u = (tt * .4 + i / 8) % 1; a.s('circle', { cx: 336 + Math.sin(i * 2 + u * 4) * 30 * u, cy: 118 - u * 90, r: 6 + u * 8, fill: LUC, opacity: .7 * (1 - u) }, g); }
      a.chu(g, 336, 252, 'khí Cl2', { 'font-size': 12 }); if (t > 3 && (!r || !kh)) a.chu(g, 336, 267, [!r ? '● cam: HCl' : '', !kh ? 'giọt xanh: nước' : ''].filter(x => x).join(' · '), { 'font-size': 9.5, class: 'mo' }); a.chu(g, 250, 285, d ? 'MnO2 + 4HCl → MnCl2 + Cl2 + 2H2O' : '2KMnO4 + 16HCl → 2KCl + 2MnCl2 + 5Cl2 + 8H2O', { 'font-size': d ? 12.5 : 10.5 });
    });
    let cu = ''; a.lap(() => { const k2 = [ch, r, kh, bo, t < 0 ? 0 : t < 7.9 ? 1 : 2].join(); if (k2 !== cu) { cu = k2; noi(); } });
    function noi() { if (t < 0) return a.bao('Đầy đủ: bình phản ứng → NaCl bão hoà → H<sub>2</sub>SO<sub>4</sub> đặc → bình thu (bông tẩm NaOH). Em thử bỏ bớt xem sao.'); if (t < 7.9) return a.bao('Khí thoát ra màu vàng lục, có lẫn khí <b>HCl</b> và <b>hơi nước</b>… Khí Cl<sub>2</sub> nặng hơn không khí nên đầy dần từ đáy bình.');
      const l = []; if (!r) l.push('lẫn khí <b>HCl</b> (chưa qua dung dịch NaCl bão hoà)'); if (!kh) l.push('lẫn <b>hơi nước</b> (chưa qua H<sub>2</sub>SO<sub>4</sub> đặc)'); a.bao((l.length ? '⚠ Khí thu được ' + l.join(' và ') + '.' : '✅ Khí Cl<sub>2</sub> thu được khô và tinh khiết.') + (bo ? ' Bông tẩm NaOH giữ lại Cl<sub>2</sub> thừa: Cl<sub>2</sub> + 2NaOH → NaCl + NaClO + H<sub>2</sub>O.' : ' ⛔ <b>Nguy hiểm:</b> Cl<sub>2</sub> độc thoát ra ngoài vì không có bông tẩm NaOH.')); }
    a.chon([['Mn', 'MnO<sub>2</sub> (đun nóng)'], ['K', 'KMnO<sub>4</sub> rắn']], q => { ch = q; t = -1; }, { td: 'Chất oxi hoá', dau: 'Mn', imLang: true });
    const bt = (td, f) => a.chon([['1', 'có'], ['0', 'bỏ']], q => { f(q === '1'); t = -1; }, { td, dau: '1', imLang: true }); bt('Bình NaCl bão hoà', v => r = v); bt('Bình H<sub>2</sub>SO<sub>4</sub> đặc', v => kh = v); bt('Bông tẩm dung dịch NaOH', v => bo = v);
    const h = a.hang(a.nhom()); a.nut('▶ Tiến hành', () => { t = 0; }, { vao: h }); a.nut('↺ Làm lại', () => { t = -1; }, { vao: h, phu: true });
    a.ket(`<p>• MnO<sub>2</sub> + 4HCl (đặc) → MnCl<sub>2</sub> + Cl<sub>2</sub> + 2H<sub>2</sub>O (đun nóng); 2KMnO<sub>4</sub> + 16HCl (đặc) → 2KCl + 2MnCl<sub>2</sub> + 5Cl<sub>2</sub> + 8H<sub>2</sub>O.</p>
      <p>• Dung dịch <b>NaCl bão hoà</b> giữ khí HCl; <b>H<sub>2</sub>SO<sub>4</sub> đặc</b> làm khô khí; thu bằng cách <b>đẩy không khí</b> (Cl<sub>2</sub> nặng hơn không khí); <b>bông tẩm NaOH</b> ngăn Cl<sub>2</sub> độc thoát ra.</p>`);
    a.hoi([{ h: 'Để ngăn khí Cl<sub>2</sub> thoát ra ngoài gây độc, đậy miệng bình thu bằng bông tẩm dung dịch', d: ['NaCl', 'HCl', 'NaOH', 'KCl'], dung: 2 }, { h: 'Trong phản ứng MnO<sub>2</sub> + 4HCl → MnCl<sub>2</sub> + Cl<sub>2</sub> + 2H<sub>2</sub>O, chất khử là', d: ['MnO<sub>2</sub>', 'HCl', 'MnCl<sub>2</sub>', 'Cl<sub>2</sub>'], dung: 1 }]);
  } },

/* ---------- 8. Điện phân ---------- */
{ id: 'dien-phan', ic: '🔋', ten: 'Sản xuất chlorine trong công nghiệp: điện phân dung dịch NaCl bão hoà',
  mo: 'Theo dõi các ion chạy về hai điện cực, khí Cl₂ và H₂ thoát ra. Bỏ màng ngăn thì chuyện gì xảy ra?',
  chay(a) {
    a.huong('Bấm <b>Bật dòng điện</b> khi có màng ngăn; sau đó thử <b>bỏ màng ngăn</b> và so sánh sản phẩm.');
    const s = a.svg('0 0 400 290'), g = a.s('g', {}, s); let mang = true, bat = false, t = 0; let P = [];
    function tao() { P = []; for (let i = 0; i < 12; i++) P.push({ l: 'Na⁺', x: 70 + Math.random() * 260, y: 120 + Math.random() * 120 }, { l: 'Cl⁻', x: 70 + Math.random() * 260, y: 120 + Math.random() * 120 }); t = 0; bat = false; }
    a.lap((dt, tt) => {
      if (bat) t = Math.min(30, t + dt); g.innerHTML = '';
      a.s('rect', { x: 52, y: 100, width: 296, height: 156, rx: 10, fill: '#e0f2fe', opacity: .8 }, g);
      if (bat && mang) a.s('rect', { x: 202, y: 100, width: 146, height: 156, rx: 10, fill: '#fbcfe8', opacity: Math.min(.7, t / 14) }, g); if (bat && !mang) a.s('rect', { x: 52, y: 100, width: 296, height: 156, rx: 10, fill: '#fef9c3', opacity: Math.min(.8, t / 10) }, g);
      a.s('path', { d: 'M48 76 L48 246 Q48 260 62 260 L338 260 Q352 260 352 246 L352 76', fill: 'none', stroke: 'var(--kinhvien)', 'stroke-width': 3 }, g);
      if (mang) for (let y = 92; y < 258; y += 9) a.s('rect', { x: 197, y, width: 6, height: 6, fill: '#a16207' }, g);
      a.s('rect', { x: 84, y: 64, width: 20, height: 170, rx: 3, fill: '#374151' }, g); a.s('rect', { x: 296, y: 64, width: 20, height: 170, rx: 3, fill: '#9ca3af' }, g);
      a.s('path', { d: 'M94 64 L94 26 L166 26 M306 64 L306 26 L234 26', stroke: bat ? '#f59e0b' : '#64748b', 'stroke-width': 4, fill: 'none' }, g); a.s('rect', { x: 166, y: 12, width: 68, height: 28, rx: 5, fill: '#1e293b' }, g); a.chu(g, 182, 32, '+', { 'font-size': 19, style: 'fill:#f87171' }); a.chu(g, 218, 31, '−', { 'font-size': 19, style: 'fill:#60a5fa' });
      if (bat) for (let i = 0; i < 4; i++) { const u = (tt * .5 + i / 4) % 1, L = u * 110; const px = L < 38 ? [94, 64 - L] : [94 + (L - 38), 26], qx = L < 72 ? [234 + L, 26] : [306, 26 + (L - 72)]; [px, qx].forEach(q => a.s('circle', { cx: q[0], cy: q[1], r: 3.6, fill: '#facc15', stroke: '#a16207' }, g)); }
      a.chu(g, 94, 284, 'cực dương (+)', { 'font-size': 12, style: 'fill:var(--sai)' }); a.chu(g, 306, 284, 'cực âm (−)', { 'font-size': 12, style: 'fill:var(--xanh)' });
      P.forEach((p, i) => { p.x += Math.sin(tt * 2 + i) * 14 * dt; p.y += Math.cos(tt * 1.7 + i * 1.3) * 14 * dt; if (bat) { if (p.l === 'Cl⁻') { p.x -= 17 * dt; if (p.x < 112) { p.l = 'x'; p.th = tt; p.y0 = p.y; } } else if (p.l === 'Na⁺') { p.x += 15 * dt; const gh = 226 + (i % 7) * 9; if (p.x > gh) p.x = gh; } else if (p.l === 'OH⁻' && !mang) { p.x -= 14 * dt; if (p.x < 130) p.x = 130 + Math.random() * 60; } }
        p.x = Math.max(64, Math.min(336, p.x)); p.y = Math.max(114, Math.min(246, p.y)); if (mang && p.l === 'OH⁻') p.x = Math.max(214, p.x); if (p.l === 'x') { if (tt - p.th > 1) { p.l = i % 2 ? 'OH⁻' : 'Cl⁻'; if (p.l === 'OH⁻') { p.x = 286; p.y = 130 + Math.random() * 100; } else { p.x = 150 + Math.random() * 40; p.y = 120 + Math.random() * 120; } } return; }
        cauHat(a, g, p.x, p.y, p.l === 'Cl⁻' ? 10 : 9, p.l === 'Cl⁻' ? '#65a30d' : p.l === 'Na⁺' ? '#8b5cf6' : '#db2777', p.l); });
      if (bat) { bongBong(a, g, 74, 116, 232, 96, 14, tt, { toc: 46, mau: '#d9e45c', vien: '#84911a', r: 3 }); bongBong(a, g, 286, 328, 232, 96, 14, tt, { toc: 60, mau: '#fff', r: 2.6 }); if (mang || t < 3) { for (let i = 0; i < 4; i++) { const u = (tt * .5 + i / 4) % 1; a.s('circle', { cx: 68 - u * 20, cy: 90 - u * 40, r: 5 + u * 6, fill: '#d9e45c', opacity: .8 * (1 - u) }, g); } } for (let i = 0; i < 4; i++) { const u = (tt * .6 + i / 4) % 1; a.s('circle', { cx: 332 + u * 22, cy: 90 - u * 46, r: 4 + u * 5, fill: '#fff', stroke: '#94a3b8', opacity: 1 - u }, g); }
        a.chu(g, 26, 60, 'Cl2', { 'font-size': 15, 'font-weight': 900, opacity: mang || t < 3 ? 1 : .25 }); a.chu(g, 374, 60, 'H2', { 'font-size': 15, 'font-weight': 900 }); if (t > 4) a.chu(g, mang ? 252 : 200, 114, mang ? 'dung dịch NaOH' : 'nước Javel: NaCl + NaClO', { 'font-size': 12.5, style: 'fill:#831843' }); }
    });
    let cu = ''; a.lap(() => { const k2 = [mang, bat, t > 4].join(); if (k2 !== cu) { cu = k2; noi(); } });
    function noi() { a.bao(!bat ? (mang ? 'Trong bình: dung dịch NaCl bão hoà (Na<sup>+</sup>, Cl<sup>−</sup> và H<sub>2</sub>O), <b>có màng ngăn xốp</b>.' : 'Đã bỏ màng ngăn. Bật dòng điện để xem khác gì.') : t <= 4 ? 'Cl<sup>−</sup> chạy về cực dương, Na<sup>+</sup> chạy về cực âm…' : mang ? 'Cực dương: 2Cl<sup>−</sup> → Cl<sub>2</sub> + 2e. Cực âm: 2H<sub>2</sub>O + 2e → H<sub>2</sub> + 2OH<sup>−</sup>.<br><b>2NaCl + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub> + Cl<sub>2</sub></b>' : 'Không có màng ngăn, Cl<sub>2</sub> gặp NaOH: <b>Cl<sub>2</sub> + 2NaOH → NaCl + NaClO + H<sub>2</sub>O</b> ⇒ thu được <b>nước Javel</b>, không thu được Cl<sub>2</sub> và NaOH.'); }
    a.chon([['1', 'Có màng ngăn'], ['0', 'Bỏ màng ngăn']], q => { mang = q === '1'; tao(); }, { td: 'Màng ngăn xốp', dau: '1', imLang: true });
    const h = a.hang(a.nhom()); a.nut('⚡ Bật dòng điện', () => { bat = true; }, { vao: h }); a.nut('↺ Làm lại', tao, { vao: h, phu: true }); tao();
    a.ket(`<p>• Trong công nghiệp: 2NaCl + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub> + Cl<sub>2</sub> (điện phân dung dịch bão hoà, <b>có màng ngăn</b>).</p><p>• Cl<sub>2</sub> ở cực dương; H<sub>2</sub> và NaOH ở cực âm.</p><p>• Màng ngăn không cho Cl<sub>2</sub> và OH<sup>−</sup> gặp nhau; nếu bỏ màng ngăn sẽ thu được <b>nước Javel</b>.</p>`);
    a.hoi([{ h: 'Khi điện phân dung dịch NaCl bão hoà có màng ngăn, khí thoát ra ở cực dương là', d: ['H<sub>2</sub>', 'Cl<sub>2</sub>', 'O<sub>2</sub>', 'HCl'], dung: 1 }, { h: 'Nếu không có màng ngăn, sản phẩm thu được là', d: ['nước chlorine', 'nước Javel', 'potassium chlorate', 'kim loại Na'], dung: 1 }]);
  } },
] });
