/* Bài 23. Ôn tập chương 7 — 3 mô phỏng (số liệu: SGK Hoá 10 KNTT tr. 104–118) */
MP_NAP({ ma: '23', ds: [

/* ---------- 1. Bản đồ xu hướng ---------- */
{ id: 'xu-huong', ic: '📊', ten: 'Đoán xu hướng rồi kiểm tra: cả nhóm halogen trên một biểu đồ',
  mo: 'Chín đại lượng từ F đến I: em đoán tăng hay giảm, biểu đồ hiện ra và giải thích vì sao.',
  chay(a) {
    a.huong('Chọn một đại lượng, bấm dự đoán <b>tăng</b>, <b>giảm</b> hoặc <b>có ngoại lệ</b>. Biểu đồ sẽ mở ra.');
    const K = ['F', 'Cl', 'Br', 'I'], D = {
      r: ['Bán kính nguyên tử (pm)', [72, 100, 114, 133], 't', K, 'Số lớp electron tăng nên bán kính tăng.'], x: ['Độ âm điện', [3.98, 3.16, 2.96, 2.66], 'g', K, 'Bán kính tăng, lực hút của hạt nhân với electron liên kết giảm nên độ âm điện giảm.'], o: ['Tính oxi hoá của X2 (xếp hạng)', [4, 3, 2, 1], 'g', ['F2', 'Cl2', 'Br2', 'I2'], 'Khả năng nhận electron giảm dần: F₂ mạnh nhất, I₂ yếu nhất.'],
      nc: ['Nhiệt độ nóng chảy của X2 (°C)', [-219.6, -101.0, -7.3, 113.6], 't', ['F2', 'Cl2', 'Br2', 'I2'], 'Tương tác van der Waals và khối lượng phân tử tăng dần.'], s: ['Nhiệt độ sôi của X2 (°C)', [-188.1, -34.1, 59.2, 185.5], 't', ['F2', 'Cl2', 'Br2', 'I2'], 'Tương tác van der Waals và khối lượng phân tử tăng dần.'],
      hs: ['Nhiệt độ sôi của HX (°C)', [19.5, -84.9, -66.7, -35.8], 'n', ['HF', 'HCl', 'HBr', 'HI'], 'HF cao bất thường do có liên kết hydrogen; từ HCl đến HI tăng dần do tương tác van der Waals.'], d: ['Độ dài liên kết H–X (pm)', [92, 127, 141, 160], 't', ['HF', 'HCl', 'HBr', 'HI'], 'Bán kính halogen tăng nên độ dài liên kết tăng.'], e: ['Năng lượng liên kết H–X (kJ/mol)', [569, 432, 366, 299], 'g', ['HF', 'HCl', 'HBr', 'HI'], 'Liên kết dài dần nên kém bền dần ⇒ tính acid tăng từ HF đến HI.'], k: ['Tính khử của ion X⁻ (xếp hạng)', [1, 2, 3, 4], 't', ['F⁻', 'Cl⁻', 'Br⁻', 'I⁻'], 'Tính khử của ion halide tăng dần từ F⁻ đến I⁻; ngược với tính oxi hoá của đơn chất.'] };
    const TT = { t: 'tăng dần', g: 'giảm dần', n: 'có ngoại lệ' }, MAU = ['#84cc16', '#16a34a', '#b45309', '#7c3aed']; const s = a.svg('0 0 400 280'), g = a.s('g', {}, s); let k = 'r', mo = false, u = 0, chon = ''; const diem = {};
    a.lap((dt, tt) => {
      u += ((mo ? 1 : 0) - u) * Math.min(1, dt * 5); g.innerHTML = ''; const [ten, v, , nh] = D[k], mi = Math.min(0, ...v), ma = Math.max(0, ...v), Y = x => 226 - (x - mi) / (ma - mi) * 158, y0 = Y(0); const t = a.chu(g, 200, 26, '', { 'font-size': 14.5, 'font-weight': 900 }); ctSVG(t, ten);
      a.s('line', { x1: 24, x2: 384, y1: y0, y2: y0, stroke: 'var(--net)', 'stroke-width': 1.6 }, g);
      v.forEach((x, i) => { const cx = 72 + i * 88; if (!mo) { a.s('rect', { x: cx - 26, y: 110, width: 52, height: 116, rx: 8, fill: 'var(--soft)', stroke: 'var(--line)', 'stroke-dasharray': '5 4' }, g); a.chu(g, cx, 178, '?', { 'font-size': 34, class: 'mo' }); } else { const y = Y(x * u); a.s('rect', { x: cx - 26, y: Math.min(y, y0), width: 52, height: Math.max(1.5, Math.abs(y - y0)), rx: 5, fill: k === 'hs' && i === 0 ? '#dc2626' : MAU[i], opacity: .88 }, g); if (k !== 'o' && k !== 'k') a.chu(g, cx, x >= 0 ? y - 7 : y + 16, soVN(x), { 'font-size': 14 }); } a.chu(g, cx, 264, nh[i], { 'font-size': 16, 'font-weight': 900 }); });
      if (mo && u > .95) v.slice(1).forEach((x, i) => { if (k === 'hs' && i === 0) return; const y1 = Y(Math.max(v[i], 0)) - 24, y2 = Y(Math.max(x, 0)) - 24; muiTen(a, g, 72 + i * 88 + 16, Math.max(40, y1), 72 + (i + 1) * 88 - 16, Math.max(40, y2), x > v[i] ? '#dc2626' : '#2563eb', 2.4); });
    });
    function noi() { if (!mo) return a.bao('Từ F đến I, đại lượng này <b>tăng dần</b>, <b>giảm dần</b> hay <b>có ngoại lệ</b>? Em đoán rồi bấm nút.'); const d = D[k], n = Object.values(diem).filter(x => x).length; a.bao(`${chon === d[2] ? '✅ Đúng!' : '✘ Chưa đúng.'} Đáp án: <b>${TT[d[2]]}</b>. ${d[4]}<br>Em đã đoán đúng ${n}/${Object.keys(diem).length} đại lượng đã thử (có 9 đại lượng).`); }
    a.chon(Object.keys(D).map(x => [x, ctHTML(D[x][0].replace(/ \(.*/, ''))]), x => { k = x; mo = false; u = 0; chon = ''; noi(); }, { td: 'Đại lượng', dau: 'r', imLang: true });
    const h = a.hang(a.nhom('Em đoán từ F đến I')); Object.keys(TT).forEach(x => a.nut({ t: '📈 ', g: '📉 ', n: '⚠️ ' }[x] + TT[x], () => { if (mo) return; chon = x; mo = true; if (diem[k] === undefined) diem[k] = x === D[k][2]; noi(); }, { vao: h, phu: x === 'n' })); noi();
    a.ket(`<table class="bang"><tr><th>Từ F đến I</th><th>Xu hướng</th></tr><tr><td>Bán kính, độ dài liên kết H–X</td><td>tăng</td></tr><tr><td>Độ âm điện, năng lượng liên kết H–X</td><td>giảm</td></tr><tr><td>Tính oxi hoá của X<sub>2</sub></td><td>giảm</td></tr><tr><td>t<sub>nc</sub>, t<sub>s</sub> của X<sub>2</sub></td><td>tăng</td></tr><tr><td>t<sub>s</sub> của HX</td><td>HF cao bất thường; HCl → HI tăng</td></tr><tr><td>Tính acid HX, tính khử X<sup>−</sup></td><td>tăng</td></tr></table>`);
    a.hoi([{ h: 'Liên kết trong phân tử nào có độ phân cực lớn nhất?', d: ['H–F', 'H–Cl', 'H–Br', 'H–I'], dung: 0 }, { h: 'Từ F đến I, đại lượng nào giảm dần?', d: ['bán kính nguyên tử', 'nhiệt độ sôi của X<sub>2</sub>', 'độ âm điện', 'tính khử của X<sup>−</sup>'], dung: 2 }]);
  } },

/* ---------- 2. Lọ mất nhãn ---------- */
{ id: 'mat-nhan', ic: '🕵️', ten: 'Thám tử phòng thí nghiệm: năm lọ mất nhãn',
  mo: 'HCl, NaF, NaCl, NaBr, NaI bị mất nhãn. Dùng quỳ tím, AgNO₃, nước Cl₂ + hồ tinh bột để tìm ra từng lọ với ít lần thử nhất.',
  chay(a) {
    a.huong('Chọn <b>lọ</b>, chọn <b>thuốc thử</b>, bấm <b>Thử</b>. Đủ bằng chứng thì gắn nhãn cho cả 5 lọ rồi bấm <b>Kiểm tra</b>.');
    const C = ['HCl', 'NaF', 'NaCl', 'NaBr', 'NaI'], TT = { quy: 'quỳ tím', ag: 'dd AgNO<sub>3</sub>', cl: 'nước Cl<sub>2</sub>', tb: 'nước Cl<sub>2</sub> + hồ tinh bột' };
    const KQ = (c, t) => t === 'quy' ? (c === 'HCl' ? ['quỳ hoá đỏ', '#dc2626'] : ['quỳ không đổi màu', '#7c3aed']) : t === 'ag' ? ({ HCl: ['kết tủa trắng', '#ffffff'], NaF: ['không kết tủa', ''], NaCl: ['kết tủa trắng', '#ffffff'], NaBr: ['kết tủa vàng nhạt', '#f7efb2'], NaI: ['kết tủa vàng', '#f5d742'] })[c] : t === 'cl' ? ({ NaBr: ['dung dịch vàng cam', '#f0a53c'], NaI: ['dung dịch vàng nâu', '#b4742c'] }[c] || ['không đổi rõ rệt', '#f4f8c8']) : (c === 'NaI' ? ['dung dịch xanh tím', '#312e81'] : c === 'NaBr' ? ['dung dịch vàng cam', '#f0a53c'] : ['không đổi rõ rệt', '#f4f8c8']);
    const s = a.svg('0 0 400 280'), g = a.s('g', {}, s); let thu = C.slice(), lo = 0, th = 'quy', t = -1, nhan = ['', '', '', '', ''], ghi = {}, dem = 0, kt = false;
    const tron = () => { for (let i = 4; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [thu[i], thu[j]] = [thu[j], thu[i]]; } };
    a.lap((dt, tt) => {
      if (t >= 0) t = Math.min(4, t + dt); g.innerHTML = '';
      thu.forEach((c, i) => { const cx = 44 + i * 78, d = i === lo, y = d ? 34 : 42; a.s('rect', { x: cx - 10, y, width: 20, height: 14, rx: 3, fill: '#7c5a36' }, g); a.s('path', { d: `M${cx - 9} ${y + 13} L${cx - 9} ${y + 24} Q${cx - 28} ${y + 28} ${cx - 28} ${y + 42} L${cx - 28} ${y + 84} Q${cx - 28} ${y + 92} ${cx - 20} ${y + 92} L${cx + 20} ${y + 92} Q${cx + 28} ${y + 92} ${cx + 28} ${y + 84} L${cx + 28} ${y + 42} Q${cx + 28} ${y + 28} ${cx + 9} ${y + 24} L${cx + 9} ${y + 13} Z`, fill: '#e0f2fe', opacity: .9, stroke: d ? '#f59e0b' : 'var(--kinhvien)', 'stroke-width': d ? 4 : 2.4 }, g);
        a.s('rect', { x: cx - 23, y: y + 50, width: 46, height: 26, rx: 4, fill: !nhan[i] ? '#fff' : kt ? (nhan[i] === c ? '#bbf7d0' : '#fecaca') : '#fef9c3', stroke: '#94a3b8' }, g); a.chu(g, cx, y + 68, nhan[i] || '?', { 'font-size': 13, style: 'fill:#1e293b' }); a.chu(g, cx, 152, 'lọ ' + (i + 1), { 'font-size': 12.5 });
        const v = a.s('rect', { x: cx - 36, y: 24, width: 72, height: 134, fill: 'transparent', style: 'cursor:pointer' }, g); v.addEventListener('pointerdown', () => { lo = i; t = -1; cl.dat(i, true); }); });
      // ống thử
      const c = thu[lo], [kq, mau] = KQ(c, th), f = t < 0 ? 0 : Math.max(0, Math.min(1, (t - 1) / 1.6)); ongNghiem(a, g, 176, 164, 48, 108, { muc: .5, mau: (th === 'cl' || th === 'tb') ? tronMau('#e8f2fb', mau, f) : '#e8f2fb' });
      if (th === 'quy' && t >= 0) { a.s('rect', { x: 192, y: 176 + Math.min(1, t) * 22, width: 16, height: 60, rx: 2, fill: '#a78bfa', stroke: '#6d28d9' }, g); a.s('rect', { x: 192, y: 216 + Math.min(1, t) * 14, width: 16, height: 22, fill: tronMau('#a78bfa', c === 'HCl' ? '#dc2626' : '#a78bfa', f) }, g); }
      if (th === 'ag' && mau) for (let j = 0; j < 30; j++) { const q = Math.min(1, Math.max(0, f * 2 - j / 30)); if (q > 0) a.s('circle', { cx: 186 + ((j * 23) % 28), cy: 222 + q * (38 - (j % 4) * 4 - Math.abs(((j * 23) % 28) - 14) * .5), r: 4, fill: mau, stroke: '#94a3b8', 'stroke-width': .6 }, g); }
      if (t >= 0 && t < 1.2 && th !== 'quy') a.s('path', { d: `M200 ${150 + t * 60} q-5 9 0 12 q5 -3 0 -12`, fill: '#60a5fa' }, g);
      if (f >= 1) a.chu(g, 236, 228, kq, { 'font-size': 14, 'text-anchor': 'start', style: 'fill:var(--dung)' }); a.chu(g, 166, 228, 'mẫu lọ ' + (lo + 1), { 'font-size': 12, 'text-anchor': 'end' }); a.chu(g, 392, 270, `số lần thử: ${dem}`, { 'font-size': 12, 'text-anchor': 'end', class: 'mo' });
    });
    const nb = a.nhom(), tb = document.createElement('div');
    function bang() { tb.innerHTML = `<table class="bang"><tr><th></th>${thu.map((_, i) => `<th>Lọ ${i + 1}</th>`).join('')}</tr>${Object.keys(TT).map(q => `<tr><th style="font-size:12.5px">${TT[q]}</th>${thu.map((_, i) => `<td style="font-size:12.5px">${ghi[q + i] || ''}</td>`).join('')}</tr>`).join('')}</table>`; }
    const cl = a.chon([0, 1, 2, 3, 4].map(i => [i, 'lọ ' + (i + 1)]), i => { lo = +i; t = -1; }, { td: 'Lấy mẫu', dau: 0, imLang: true }); a.chon(Object.keys(TT).map(q => [q, TT[q]]), q => { th = q; t = -1; }, { td: 'Thuốc thử', dau: 'quy', imLang: true });
    const h = a.hang(a.nhom()); a.nut('🧪 Thử', () => { t = 0; dem++; const kq = KQ(thu[lo], th)[0]; ghi[th + lo] = kq; bang(); a.bao(`Lọ ${lo + 1} + ${TT[th]}: <b>${kq}</b>.`); }, { vao: h });
    a.nut('🔀 Ván mới', () => { tron(); ghi = {}; dem = 0; nhan = ['', '', '', '', '']; kt = false; t = -1; cs.forEach(c => c.dat('', true)); bang(); noi(); }, { vao: h, phu: true });
    nb.innerHTML = '<b>Sổ tay thám tử</b>'; nb.appendChild(tb); bang();
    const n2 = a.nhom('Gắn nhãn'), cs = [0, 1, 2, 3, 4].map(i => { const d = document.createElement('div'); d.style.margin = '0 0 6px'; d.innerHTML = `<small>Lọ ${i + 1}</small>`; n2.appendChild(d); return a.chon(C.map(c => [c, c]), c => { nhan[i] = c; kt = false; }, { vao: d }); }); const h2 = a.hang(n2);
    a.nut('✔ Kiểm tra', () => { if (nhan.some(x => !x)) { a.bao('Em gắn đủ 5 nhãn rồi hãy kiểm tra nhé.'); return; } kt = true; const d = thu.filter((c, i) => nhan[i] === c).length; a.bao(d === 5 ? `🎉 Đúng cả 5 lọ sau <b>${dem}</b> lần thử!${dem > 8 ? ' Thử ván mới xem có thể ít lần hơn không.' : ''}` : `Em đúng ${d}/5 lọ. Xem lại sổ tay: HCl và NaCl đều cho kết tủa trắng với AgNO<sub>3</sub>, phân biệt bằng <b>quỳ tím</b>.`); }, { vao: h2 });
    function noi() { a.bao('Năm lọ chứa dung dịch HCl, NaF, NaCl, NaBr, NaI theo thứ tự ngẫu nhiên. Em thử chất nào trước?'); } tron(); noi();
    a.ket(`<p>• <b>Quỳ tím</b> hoá đỏ: HCl.</p><p>• Bốn lọ còn lại, nhỏ <b>AgNO<sub>3</sub></b>: không kết tủa: NaF; kết tủa trắng: NaCl; vàng nhạt: NaBr; vàng: NaI.</p><p>• Phân biệt thêm Br<sup>−</sup>, I<sup>−</sup>: nước Cl<sub>2</sub> làm dung dịch NaBr vàng cam; với NaI tạo I<sub>2</sub>, thêm hồ tinh bột hoá xanh tím.</p>`);
    a.hoi([{ h: 'Để phân biệt dung dịch HCl và NaCl có thể dùng', d: ['dung dịch AgNO<sub>3</sub>', 'quỳ tím', 'nước Br<sub>2</sub>', 'hồ tinh bột'], dung: 1 }]);
  } },

/* ---------- 3. Bài toán hai muối halide ---------- */
{ id: 'hai-muoi', ic: '⚖️', ten: 'Bài toán hai muối halide: cặp X, Y nào phù hợp?',
  mo: 'Câu 6 SGK: 0,402 g NaX và NaY tạo 0,574 g kết tủa với AgNO₃ dư. Đổi thành phần hỗn hợp từng cặp để xem cặp nào đạt được.',
  chay(a) {
    a.huong('Chọn cặp halogen ở hai chu kì liên tiếp, kéo <b>% khối lượng NaX</b>. Tìm cặp nào làm kim cân chỉ đúng <b>0,574 g</b>.');
    const M = { F: 19, Cl: 35.5, Br: 80, I: 127 }, MAU = { Cl: '#ffffff', Br: '#f7efb2', I: '#f5d742' }, CAP = { 'F-Cl': ['F', 'Cl'], 'Cl-Br': ['Cl', 'Br'], 'Br-I': ['Br', 'I'] }, HH = .402, DICH = .574;
    const s = a.svg('0 0 400 290'), g = a.s('g', {}, s); let c = 'Cl-Br', w = 50;
    const kt = (h, m) => h === 'F' ? 0 : m / (23 + M[h]) * (108 + M[h]), tinh = p => { const [x, y] = CAP[c], mx = HH * p / 100; return [kt(x, mx), kt(y, HH - mx)]; };
    let hien = 0;
    a.lap((dt, tt) => {
      const [k1, k2] = tinh(w), tong = k1 + k2; hien += (tong - hien) * Math.min(1, dt * 6); g.innerHTML = ''; const [x, y] = CAP[c], ok = Math.abs(tong - DICH) < .0012;
      // cốc
      cocTT(a, g, 34, 62, 130, 130, { muc: .62, mau: '#e2e8f0' }); const n1 = Math.round(k1 / .02), n2 = Math.round(k2 / .02); for (let i = 0; i < n1 + n2; i++) { const h = i < n1 ? x : y; a.s('circle', { cx: 46 + ((i * 31) % 106), cy: 182 - Math.floor(i / 14) * 7 + Math.sin(tt + i) * .8, r: 5, fill: MAU[h], stroke: '#94a3b8', 'stroke-width': .7 }, g); }
      a.chu(g, 99, 30, '0,402 g hỗn hợp', { 'font-size': 12.5 }); a.chu(g, 99, 48, `Na${x} (${soVN(w, w % 1 ? 1 : 0)}%) + Na${y} (${soVN(100 - w, w % 1 ? 1 : 0)}%)`, { 'font-size': 12.5, style: 'fill:var(--pri)' }); a.chu(g, 99, 214, `${x === 'F' ? 'AgF tan (không kết tủa)' : 'Ag' + x + ': ' + soVN(k1, 3) + ' g'}`, { 'font-size': 12 }); a.chu(g, 99, 232, `Ag${y}: ${soVN(k2, 3)} g`, { 'font-size': 12 });
      // cân
      a.s('rect', { x: 198, y: 40, width: 180, height: 64, rx: 10, fill: '#0f172a' }, g); a.chu(g, 288, 84, soVN(hien, 3) + ' g', { 'font-size': 32, 'font-weight': 900, style: 'fill:' + (ok ? '#4ade80' : '#fbbf24') }); a.chu(g, 288, 28, 'khối lượng kết tủa', { 'font-size': 12 });
      // thước khoảng đạt được
      const X = v => 206 + v / 1.1 * 164; a.chu(g, 288, 130, 'khoảng kết tủa có thể đạt', { 'font-size': 11 }); Object.keys(CAP).forEach((q, i) => { const cu = c; c = q; const v0 = tinh(0).reduce((m1, m2) => m1 + m2), v1 = tinh(100).reduce((m1, m2) => m1 + m2); c = cu; const lo = Math.min(v0, v1), hi = Math.max(v0, v1), yy = 142 + i * 22; a.s('rect', { x: X(lo), y: yy, width: Math.max(2, X(hi) - X(lo)), height: 12, rx: 4, fill: q === c ? '#0e7490' : '#a5d8e6' }, g); a.chu(g, 200, yy + 10, q.replace('-', '–'), { 'font-size': 11, 'text-anchor': 'end' }); if (q === c) a.s('circle', { cx: X(tong), cy: yy + 6, r: 6, fill: '#fff', stroke: '#dc2626', 'stroke-width': 2.5 }, g); });
      a.s('line', { x1: X(DICH), x2: X(DICH), y1: 136, y2: 214, stroke: '#16a34a', 'stroke-width': 2.4, 'stroke-dasharray': '5 3' }, g); a.chu(g, X(DICH), 228, '0,574', { 'font-size': 12, style: 'fill:var(--dung)' }); a.s('line', { x1: 206, x2: 372, y1: 210, y2: 210, stroke: 'var(--net2)' }, g); [0, .5, 1].forEach(v => v !== .5 && a.chu(g, X(v), 228, soVN(v), { 'font-size': 10, class: 'mo' }));
      if (ok) a.chu(g, 200, 272, '✅ Khớp 0,574 g!', { 'font-size': 18, 'font-weight': 900, style: 'fill:var(--dung)' }); else a.chu(g, 200, 272, tong < DICH ? 'kết tủa đang ít hơn 0,574 g' : 'kết tủa đang nhiều hơn 0,574 g', { 'font-size': 13, class: 'mo' });
    });
    function noi() { const [x, y] = CAP[c], [k1, k2] = tinh(w), tong = k1 + k2; a.bao(Math.abs(tong - DICH) < .0012 ? `✅ Cặp <b>${x}, ${y}</b> phù hợp: chỉ Na${y} tạo kết tủa. n(AgCl) = 0,574 : 143,5 = 0,004 mol ⇒ m(NaCl) = 0,004 × 58,5 = 0,234 g; m(NaF) = 0,402 − 0,234 = 0,168 g ⇒ n(NaF) = 0,004 mol.` : c === 'F-Cl' ? 'AgF tan nên chỉ AgCl kết tủa. Kéo tiếp thanh trượt để tìm thành phần đúng.' : `Với cặp ${x}, ${y}, dù thành phần thế nào kết tủa cũng nằm trong khoảng <b>${[tinh(0), tinh(100)].map(v => v[0] + v[1]).sort((p, q) => p - q).map(v => soVN(v, 3)).join('–')} g</b>, <b>không chứa</b> 0,574 g ⇒ loại.`); }
    a.chon(Object.keys(CAP).map(q => [q, q.replace('-', ' và ')]), q => { c = q; noi(); }, { td: 'Cặp X, Y', dau: 'Cl-Br', imLang: true }); const tw = a.thanh({ td: '% khối lượng NaX', min: 0, max: 100, buoc: .2, gt: 50, don: ' %', fn: v => { w = v; noi(); } });
    const h = a.hang(a.nhom('Chỉnh từng chút')); [['−5', -5], ['−0,2', -.2], ['+0,2', .2], ['+5', 5]].forEach(([t, d]) => a.nut(t, () => tw.dat(Math.max(0, Math.min(100, Math.round((w + d) * 10) / 10))), { vao: h, nho: true, phu: d < 0 })); noi();
    a.ket(`<p>• <b>Trường hợp 1</b>: cả hai muối đều tạo kết tủa: NaX̄ → AgX̄. Khối lượng tăng 108 − 23 = 85 g cho mỗi mol: n = (0,574 − 0,402) : 85 ≈ 0,00202 mol ⇒ M(NaX̄) ≈ 198,7 ⇒ X̄ ≈ 175,7: lớn hơn cả I (127), loại.</p>
      <p>• <b>Trường hợp 2</b>: chỉ một muối tạo kết tủa, muối kia là NaF (AgF tan) ⇒ X là <b>F</b>, Y là <b>Cl</b>. Đáp án A.</p><p class="ghi">Lấy M: Ag 108, Na 23, F 19, Cl 35,5, Br 80, I 127. Phần trăm khối lượng NaF ≈ 41,8%.</p>`);
    a.hoi([{ h: 'Trong bài toán, muối không tạo kết tủa với AgNO<sub>3</sub> là', d: ['NaF', 'NaCl', 'NaBr', 'NaI'], dung: 0 }, { h: '0,574 g AgCl (M = 143,5) ứng với số mol là', d: ['0,002 mol', '0,004 mol', '0,04 mol', '0,0574 mol'], dung: 1 }]);
  } },
] });
