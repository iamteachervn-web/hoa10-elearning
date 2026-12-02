/* Bài 19. Tốc độ phản ứng — 6 mô phỏng (số liệu: SGK Hoá 10 KNTT tr. 92–100) */
MP_NAP({ ma: '19', ds: [

/* ---------- 1. Tốc độ trung bình ---------- */
{ id: 'toc-do-trung-binh', ic: '⏱️', ten: 'Tốc độ trung bình của phản ứng phân huỷ H₂O₂',
  mo: 'Nồng độ H₂O₂ giảm theo thời gian (Bảng 19.1). Chọn hai thời điểm để tính tốc độ trung bình và thấy phản ứng chậm dần.',
  chay(a) {
    a.huong('Kéo <b>thời điểm đầu</b> và <b>thời điểm cuối</b> (hoặc chọn nhanh một khoảng). Đường đỏ càng <b>dốc</b> thì phản ứng càng nhanh.');
    const s = a.svg('0 0 400 290'), g = a.s('g', {}, s);
    let t1 = 0, t2 = 3; const C = t => Math.pow(.5, t / 6);
    a.lap((dt, tt) => {
      g.innerHTML = '';
      const T = truc(a, g, { x: 44, y: 44, w: 226, h: 196, x0: 0, x1: 12, y0: 0, y1: 1, vx: [0, 3, 6, 9, 12], vy: [.25, .5, .75, 1], dy: 2, tx: 'thời gian (h)', ty: 'C (mol/L)' });
      duongGap(a, g, T, Array.from({ length: 49 }, (_, i) => [i / 4, C(i / 4)]), '#2563eb', 3);
      [0, 3, 6, 9, 12].forEach(t => a.s('circle', { cx: T.X(t), cy: T.Y(C(t)), r: 4, fill: '#fff', stroke: '#2563eb', 'stroke-width': 2 }, g));
      const c1 = C(t1), c2 = C(t2);
      a.s('path', { d: `M${T.X(t1)} ${T.Y(c1)} L${T.X(t1)} ${T.Y(c2)} L${T.X(t2)} ${T.Y(c2)}`, fill: 'none', stroke: 'var(--net2)', 'stroke-dasharray': '4 3' }, g);
      duongGap(a, g, T, [[t1, c1], [t2, c2]], '#dc2626', 4);
      [[t1, c1], [t2, c2]].forEach(([x, y]) => a.s('circle', { cx: T.X(x), cy: T.Y(y), r: 6, fill: '#dc2626', stroke: '#fff', 'stroke-width': 2 }, g));
      a.chu(g, (T.X(t1) + T.X(t2)) / 2, Math.min(T.Y(c2) + 15, 236), 'Δt', { 'font-size': 11, style: 'fill:var(--sai)' });
      // bình
      const cG = C((t1 + t2) / 2); binhTG(a, g, 338, 62, 92, 128, { muc: .55, mau: '#dbeafe' }); bongBong(a, g, 306, 370, 186, 130, Math.round(2 + cG * 16), tt, { toc: 18 + 40 * cG });
      bongBong(a, g, 330, 346, 112, 52, Math.round(1 + cG * 5), tt, { toc: 40, mau: '#e0f2fe' });
      a.chu(g, 338, 206, 'dung dịch H2O2', { 'font-size': 11 }); a.chu(g, 338, 222, 'khí O2 thoát ra', { 'font-size': 10.5, class: 'mo' });
      // đồng hồ tốc độ
      const v = (c1 - c2) / (t2 - t1), an = Math.PI * (1 - Math.min(1, v / .12)); a.s('path', { d: 'M296 272 A42 42 0 0 1 380 272', fill: 'none', stroke: 'var(--line)', 'stroke-width': 9 }, g);
      a.s('line', { x1: 338, y1: 272, x2: 338 + 34 * Math.cos(an), y2: 272 - 34 * Math.sin(an), stroke: '#dc2626', 'stroke-width': 4, 'stroke-linecap': 'round' }, g); a.s('circle', { cx: 338, cy: 272, r: 5, fill: 'var(--net)' }, g);
      
    });
    function noi() { const c1 = C(t1), c2 = C(t2), v = (c1 - c2) / (t2 - t1); a.bao(`Từ ${soVN(t1)} h đến ${soVN(t2)} h: C giảm từ ${soVN(c1, 3)} xuống ${soVN(c2, 3)} mol/L.<br>v<sub>tb</sub> = − (${soVN(c2, 3)} − ${soVN(c1, 3)}) : (${soVN(t2)} − ${soVN(t1)}) = <b>${soVN(v, 3)} mol/(L·h)</b>`); }
    a.chon([['0-3', '0–3 h'], ['3-6', '3–6 h'], ['6-9', '6–9 h'], ['9-12', '9–12 h']], k => { const [x, y] = k.split('-').map(Number); t1 = x; t2 = y; b1.dat(x, true); b2.dat(y, true); noi(); }, { td: 'Khoảng thời gian trong SGK', dau: '0-3', imLang: true });
    const b1 = a.thanh({ td: 'Thời điểm đầu', min: 0, max: 11.5, buoc: .5, gt: 0, don: ' h', fn: v => { t1 = v; if (t2 < t1 + .5) { t2 = t1 + .5; b2.dat(t2, true); } noi(); } });
    const b2 = a.thanh({ td: 'Thời điểm cuối', min: .5, max: 12, buoc: .5, gt: 3, don: ' h', fn: v => { t2 = v; if (t1 > t2 - .5) { t1 = t2 - .5; b1.dat(t1, true); } noi(); } });
    noi();
    a.ket(`<table class="bang"><tr><th>Khoảng (h)</th><th>0–3</th><th>3–6</th><th>6–9</th><th>9–12</th></tr><tr><td>v<sub>tb</sub></td><td>0,098</td><td>0,069</td><td>0,049</td><td>0,035</td></tr></table>
      <p>• Tốc độ phản ứng: sự thay đổi lượng chất trong một đơn vị thời gian. Với chất đầu, đặt dấu “−” để tốc độ có giá trị <b>dương</b>.</p><p>• Đa số phản ứng có tốc độ <b>giảm dần</b> theo thời gian, vì nồng độ chất đầu giảm dần.</p><p>• Hai thời điểm càng sát nhau, tốc độ trung bình càng gần <b>tốc độ tức thời</b>.</p>`);
    a.hoi([{ h: 'Nồng độ H<sub>2</sub>O<sub>2</sub> giảm từ 0,500 xuống 0,354 mol/L trong 3 giờ. Tốc độ trung bình khoảng', d: ['0,146 mol/(L·h)', '0,049 mol/(L·h)', '−0,049 mol/(L·h)', '0,118 mol/(L·h)'], dung: 1, g: '(0,500 − 0,354) : 3 ≈ 0,049 mol/(L·h); tốc độ luôn có giá trị dương.' }]);
  } },

/* ---------- 2. Chữ X biến mất ---------- */
{ id: 'chu-x', ic: '❌', ten: 'Thí nghiệm ảo: chữ X biến mất (ảnh hưởng của nồng độ)',
  mo: 'Na₂S₂O₃ ba nồng độ khác nhau tác dụng với H₂SO₄. Lưu huỳnh sinh ra làm dung dịch đục dần, che mất chữ X.',
  chay(a) {
    a.huong('Bấm <b>Rót H<sub>2</sub>SO<sub>4</sub></b> và nhìn từ trên xuống ba bình đặt trên chữ X. Đồng hồ của mỗi bình dừng khi không còn nhìn thấy chữ X.');
    const N = [.05, .10, .30], s = a.svg('0 0 400 290'), g = a.s('g', {}, s);
    let t = -1, rot = 0, tua = 5; const het = c => 6 / c;
    a.lap((dt, tt) => {
      if (t >= 0) { if (rot < 1) rot = Math.min(1, rot + dt); else t = Math.min(125, t + dt * tua); }
      g.innerHTML = '';
      N.forEach((c, i) => {
        const cx = 70 + i * 130, p = t < 0 ? 0 : Math.min(1, t / het(c)), duc = p * p * (3 - 2 * p), xong = p >= 1;
        // nhìn từ trên
        a.s('rect', { x: cx - 56, y: 34, width: 112, height: 112, rx: 8, fill: '#fff', stroke: 'var(--line)' }, g);
        a.s('path', { d: `M${cx - 22} 68 L${cx + 22} 112 M${cx + 22} 68 L${cx - 22} 112`, stroke: '#111827', 'stroke-width': 9, 'stroke-linecap': 'round' }, g);
        a.s('circle', { cx, cy: 90, r: 50, fill: tronMau('#e0f2fe', '#fdf3a7', duc), opacity: .22 + .78 * duc, stroke: 'var(--kinhvien)', 'stroke-width': 3 }, g);
        if (duc > .1 && duc < 1) for (let k = 0; k < 14; k++) a.s('circle', { cx: cx + Math.cos(k * 2.4 + tt * .6) * (8 + k * 2.8), cy: 90 + Math.sin(k * 2.4 + tt * .6) * (8 + k * 2.8), r: 2.2, fill: '#eab308', opacity: .5 * duc }, g);
        a.s('circle', { cx, cy: 90, r: 50, fill: 'none', stroke: 'var(--kinhvien)', 'stroke-width': 3 }, g); a.s('circle', { cx, cy: 90, r: 19, fill: 'none', stroke: 'var(--kinhvien)', 'stroke-width': 2, opacity: .7 }, g);
        a.chu(g, cx, 24, `Na2S2O3 ${soVN(c, 2)} M`, { 'font-size': 12.5 });
        // nhìn ngang
        binhTG(a, g, cx, 168, 66, 74, { muc: .3 + .3 * rot, mau: tronMau('#e0f2fe', '#fdf3a7', duc) }); a.s('rect', { x: cx - 40, y: 243, width: 80, height: 3, fill: 'var(--net2)' }, g);
        if (rot > 0 && rot < 1) a.s('path', { d: `M${cx + 20} 150 Q${cx} 152 ${cx} 222`, stroke: '#93c5fd', 'stroke-width': 4, fill: 'none' }, g);
        hopChu(a, g, cx - 40, 252, 80, 28, xong ? '#dcfce7' : '#fff', xong ? '#16a34a' : '#94a3b8'); a.chu(g, cx, 271, soVN(Math.round(Math.max(0, Math.min(t, het(c))))) + ' s' + (xong ? ' ✓' : ''), { 'font-size': 15, 'font-weight': 900, style: 'fill:' + (xong ? '#166534' : '#1e293b') });
      });
      if (t >= 0 && rot >= 1) noi();
    });
    function noi() { const x = N.filter(c => t >= het(c)); a.bao(t < 0 ? 'Mỗi bình chứa 30 mL Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>; sẽ rót nhanh vào mỗi bình 30 mL H<sub>2</sub>SO<sub>4</sub> 0,5 M.' : x.length === 0 ? 'Dung dịch đục dần do tạo thành <b>lưu huỳnh (S)</b> màu vàng nhạt…' : x.length < 3 ? `Chữ X đã biến mất ở bình ${x.map(c => soVN(c, 2) + ' M').reverse().join(', ')}. Các bình còn lại vẫn đang đục dần…` : 'Thứ tự chữ X biến mất: <b>0,30 M → 0,10 M → 0,05 M</b>. Nồng độ càng lớn, thời gian càng ngắn, phản ứng càng <b>nhanh</b>.'); }
    const h = a.hang(a.nhom()); a.nut('🫗 Rót H₂SO₄', () => { if (t < 0) { t = 0; rot = 0; } }, { vao: h }); a.nut('↺ Làm lại', () => { t = -1; rot = 0; noi(); }, { vao: h, phu: true });
    a.chon([[5, 'Nhanh ×5'], [15, 'Nhanh ×15']], k => tua = +k, { td: 'Tốc độ tua thời gian', dau: 5, imLang: true });
    noi();
    a.ket(`<p>• Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → Na<sub>2</sub>SO<sub>4</sub> + S↓ + SO<sub>2</sub> + H<sub>2</sub>O.</p><p>• Khi <b>nồng độ</b> chất phản ứng tăng, tốc độ phản ứng <b>tăng</b>: số va chạm giữa các hạt tăng nên số va chạm hiệu quả tăng.</p>
      <p>• SO<sub>2</sub> là khí độc: khi làm thật phải làm cẩn thận, không ngửi trực tiếp trên miệng bình.</p><p class="ghi">Thời gian trong mô phỏng là số minh hoạ, lấy tỉ lệ nghịch với nồng độ Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>.</p>`);
    a.hoi([{ h: 'Chất làm dung dịch bị đục, che mất chữ X là', d: ['SO<sub>2</sub>', 'S', 'Na<sub>2</sub>SO<sub>4</sub>', 'H<sub>2</sub>O'], dung: 1 }, { h: 'Nồng độ tăng làm tốc độ phản ứng tăng vì', d: ['năng lượng hoạt hoá giảm', 'số va chạm hiệu quả giữa các hạt tăng', 'các hạt chuyển động nhanh hơn', 'có thêm chất xúc tác'], dung: 1 }]);
  } },

/* ---------- 3. Va chạm hiệu quả ---------- */
{ id: 'va-cham', ic: '💥', ten: 'Nhìn vi mô: va chạm hiệu quả',
  mo: 'Hạt A và B va chạm không ngừng, chỉ va chạm đủ năng lượng mới gây phản ứng. Đổi nồng độ, nhiệt độ, thể tích, xúc tác rồi đếm.',
  chay(a) {
    a.huong('Đổi <b>từng</b> yếu tố và xem số va chạm hiệu quả mỗi giây. Dấu ✨ là va chạm hiệu quả; va chạm thiếu năng lượng thì hai hạt chỉ bật ra.');
    const s = a.svg('0 0 400 300'), g = a.s('g', {}, s);
    let n = 10, T = 25, vt = 100, xt = false, P = [], No = [], dem = [], tc = 0; const R = 8, H = 176, X0 = 14, Y0 = 34;
    const W = () => 372 * vt / 100, nh = () => 62 * Math.sqrt(1 + (T - 25) / 60 * 1.15), Ea = () => xt ? 78 : 122;
    function tao() { P = []; for (let i = 0; i < 2 * n; i++) { const an = Math.random() * 6.28, v = nh() * (.4 + Math.random() * 1.1); P.push({ l: i % 2, x: X0 + R + Math.random() * (W() - 2 * R), y: Y0 + R + Math.random() * (H - 2 * R), vx: v * Math.cos(an), vy: v * Math.sin(an), sp: 0 }); } dem = []; tc = 0; }
    function chuan() { const e = P.reduce((t, p) => t + p.vx * p.vx + p.vy * p.vy, 0) / P.length, k = nh() / Math.sqrt(e || 1); P.forEach(p => { p.vx *= k; p.vy *= k; }); }
    function buoc(dt) {
      const x1 = X0 + W(); tc += dt;
      P.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.sp = Math.max(0, p.sp - dt); if (p.x < X0 + R) { p.x = X0 + R; p.vx = Math.abs(p.vx); } if (p.x > x1 - R) { p.x = x1 - R; p.vx = -Math.abs(p.vx); } if (p.y < Y0 + R) { p.y = Y0 + R; p.vy = Math.abs(p.vy); } if (p.y > Y0 + H - R) { p.y = Y0 + H - R; p.vy = -Math.abs(p.vy); } });
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const p = P[i], q = P[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy); if (d >= 2 * R || d === 0) continue; const ux = dx / d, uy = dy / d, vr = (p.vx - q.vx) * ux + (p.vy - q.vy) * uy; if (vr <= 0) continue;
        p.vx -= vr * ux; p.vy -= vr * uy; q.vx += vr * ux; q.vy += vr * uy;
        if (p.l !== q.l && !p.sp && !q.sp) { const hq = vr > Ea(); dem.push([tc, hq]); if (hq) { p.sp = q.sp = .9; } No.push({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2, t: 0, hq }); } }
      dem = dem.filter(d => tc - d[0] < 12); No.forEach(o => o.t += dt); No = No.filter(o => o.t < (o.hq ? .7 : .25));
    }
    let cho = 0;
    a.lap(dt => {
      buoc(dt); chuan(); g.innerHTML = ''; const w = W();
      a.s('rect', { x: X0, y: Y0, width: 372, height: H, rx: 6, fill: 'var(--goi)', stroke: 'var(--line)', 'stroke-dasharray': '4 4' }, g); a.s('rect', { x: X0, y: Y0, width: w, height: H, rx: 4, fill: tronMau('#e0f2fe', '#fee2e2', (T - 25) / 60), opacity: .75, stroke: 'var(--kinhvien)', 'stroke-width': 3 }, g);
      if (vt < 100) { a.s('rect', { x: X0 + w, y: Y0 - 4, width: 10, height: H + 8, rx: 3, fill: '#64748b' }, g); a.s('rect', { x: X0 + w + 10, y: Y0 + H / 2 - 4, width: Math.max(0, 372 - w - 10), height: 8, fill: '#94a3b8' }, g); }
      P.forEach(p => cauHat(a, g, p.x, p.y, R, p.sp ? '#16a34a' : p.l ? '#2563eb' : '#dc2626', p.sp ? 'AB' : p.l ? 'B' : 'A'));
      No.forEach(o => { if (o.hq) { a.s('circle', { cx: o.x, cy: o.y, r: 10 + o.t * 26, fill: 'none', stroke: '#f59e0b', 'stroke-width': 3, opacity: 1 - o.t / .7 }, g); a.chu(g, o.x, o.y - 12 - o.t * 12, '✨', { 'font-size': 18, opacity: 1 - o.t / .7 }); } else a.s('circle', { cx: o.x, cy: o.y, r: 5, fill: '#94a3b8', opacity: .5 }, g); });
      a.chu(g, 14, 22, `${n} hạt A, ${n} hạt B  ·  ${T} °C${vt < 100 ? '  ·  đã nén' : ''}${xt ? '  ·  có xúc tác' : ''}`, { 'font-size': 12, 'text-anchor': 'start' });
      const L = Math.max(1, Math.min(12, tc)), tv = dem.length / L, hv = dem.filter(d => d[1]).length / L;
      [['mọi va chạm A–B', tv, '#94a3b8', 226], ['va chạm hiệu quả', hv, '#f59e0b', 262]].forEach(([t, v, m, y]) => { a.chu(g, 14, y + 2, t, { 'font-size': 11.5, 'text-anchor': 'start' }); a.s('rect', { x: 14, y: y + 7, width: 300, height: 15, rx: 7, fill: 'var(--soft)', stroke: 'var(--line)' }, g); a.s('rect', { x: 14, y: y + 7, width: Math.min(300, v * 300 / 26), height: 15, rx: 7, fill: m }, g); a.chu(g, 322, y + 20, soVN(v, 1) + ' /giây', { 'font-size': 12.5, 'text-anchor': 'start' }); });
      cho += dt; if (cho > 1) { cho = 0; a.bao(tc < 4 ? 'Đang đếm va chạm…' : `Trung bình <b>${soVN(tv, 1)}</b> va chạm A–B mỗi giây, trong đó <b>${soVN(hv, 1)}</b> va chạm hiệu quả${tv ? ` (${soVN(Math.round(hv / tv * 100))}%)` : ''}. Va chạm hiệu quả càng nhiều ⇒ phản ứng càng nhanh.`); }
    });
    const moi = () => { dem = []; tc = 0; a.bao('Đang đếm va chạm…'); };
    a.thanh({ td: 'Nồng độ (số hạt mỗi loại)', min: 4, max: 20, buoc: 2, gt: 10, don: ' hạt', fn: v => { n = v; tao(); moi(); } });
    a.thanh({ td: 'Nhiệt độ', min: 25, max: 85, buoc: 10, gt: 25, don: ' °C', fn: v => { T = v; moi(); } });
    a.thanh({ td: 'Nén khí (thể tích còn lại)', min: 50, max: 100, buoc: 10, gt: 100, don: ' %', fn: v => { vt = v; P.forEach(p => p.x = Math.min(p.x, X0 + W() - R)); moi(); } });
    a.chon([['0', 'Không xúc tác'], ['1', 'Có xúc tác']], k => { xt = k === '1'; moi(); }, { td: 'Chất xúc tác', dau: '0', imLang: true });
    tao(); moi();
    a.ket(`<p>• <b>Va chạm hiệu quả</b>: va chạm có năng lượng đủ lớn để phá vỡ liên kết cũ và hình thành liên kết mới, dẫn tới phản ứng.</p>
      <p>• Tăng <b>nồng độ</b>, nén khí (tăng <b>áp suất</b>): các hạt gần nhau hơn ⇒ va chạm nhiều hơn.</p><p>• Tăng <b>nhiệt độ</b>: hạt chuyển động nhanh hơn, động năng lớn hơn ⇒ tỉ lệ va chạm hiệu quả tăng.</p>
      <p>• Có <b>xúc tác</b>: năng lượng hoạt hoá giảm ⇒ nhiều va chạm đủ năng lượng hơn, dù số va chạm không đổi.</p><p class="ghi">Mô hình phóng đại ảnh hưởng của nhiệt độ; hạt AB được trả lại thành A, B sau giây lát để số hạt không đổi trong lúc đếm. Áp suất chỉ ảnh hưởng khi có chất khí tham gia.</p>`);
    a.hoi([{ h: 'Khi có xúc tác, đại lượng nào giảm?', d: ['số hạt trong bình', 'năng lượng hoạt hoá', 'nhiệt độ', 'khối lượng chất xúc tác'], dung: 1 },
      { h: 'Áp suất ảnh hưởng đến tốc độ phản ứng nào?', d: ['BaCl<sub>2</sub>(aq) + H<sub>2</sub>SO<sub>4</sub>(aq)', 'SiO<sub>2</sub>(s) + CaO(s)', 'N<sub>2</sub>(g) + 3H<sub>2</sub>(g)', 'HCl(aq) + NaOH(aq)'], dung: 2, g: 'Chỉ phản ứng có chất khí tham gia.' }]);
  } },

/* ---------- 4. Nhiệt độ ---------- */
{ id: 'nhiet-do', ic: '🌡️', ten: 'Thí nghiệm ảo: magnesium với nước lạnh và nước nóng',
  mo: 'Hai ống nghiệm có nước, phenolphthalein và phoi bào Mg. Đun một ống để thấy nhiệt độ ảnh hưởng thế nào.',
  chay(a) {
    a.huong('Chỉnh nhiệt độ ống (2) rồi bấm <b>Thả Mg</b>. Màu hồng xuất hiện là do phản ứng tạo Mg(OH)<sub>2</sub>.');
    const s = a.svg('0 0 400 290'), g = a.s('g', {}, s); let T = 85, t = -1;
    const k = x => Math.pow(2, (x - 25) / 10) / 1200, hong = x => t < 0 ? 0 : 1 - Math.exp(-k(x) * t * 3);
    a.lap((dt, tt) => {
      if (t >= 0) t = Math.min(60, t + dt * 4); g.innerHTML = '';
      [[25, 105, '(1) để nguội'], [T, 285, '(2) đun nóng']].forEach(([x, cx, ten], i) => {
        const p = hong(x), nong = x > 45; ongNghiem(a, g, cx - 24, 40, 48, 170, { muc: .58, mau: tronMau('#e0f2fe', '#ec4899', p * .85) });
        if (t >= 0) { const yM = Math.min(200, 60 + (t * 40)); for (let j = 0; j < 4; j++) a.s('path', { d: `M${cx - 14 + j * 8} ${yM - (j % 2) * 5} q4 -7 8 0`, stroke: '#94a3b8', 'stroke-width': 3.5, fill: 'none' }, g);
          if (yM >= 199) { bongBong(a, g, cx - 15, cx + 15, 198, 116, Math.round(1 + Math.min(16, k(x) * 1200 / 4)), tt, { toc: 14 + Math.min(40, k(x) * 1200) }); if (p < .5) a.s('ellipse', { cx, cy: 196, rx: 17, ry: 10 + p * 30, fill: '#ec4899', opacity: .12 + p * .7 }, g); } }
        if (i) { denCon(a, g, cx, 284, tt, nong); if (x > 70) for (let j = 0; j < 3; j++) { const u = (tt * .6 + j / 3) % 1; a.s('path', { d: `M${cx - 12 + j * 12} ${36 - u * 22} q4 -5 0 -10 q-4 -5 0 -10`, stroke: '#94a3b8', 'stroke-width': 1.8, fill: 'none', opacity: 1 - u }, g); } }
        nhietKe(a, g, cx + 52, 60, 130, x, 15, 100); a.chu(g, cx + 78, 100, x + ' °C', { 'font-size': 13 }); 
        a.chu(g, i ? cx - 74 : cx, i ? 232 : 232, ten, { 'font-size': 12.5 });
      });
      hopChu(a, g, 30, 246, 96, 30, '#fff', '#94a3b8'); a.chu(g, 78, 266, '⏱ ' + soVN(Math.max(0, Math.round(t))) + ' s', { 'font-size': 14, style: 'fill:#1e293b' });
      noi();
    });
    function noi() { const lan = Math.pow(2, (T - 25) / 10); a.bao(t < 0 ? 'Nước ở ống (1) 25 °C. Em chọn nhiệt độ cho ống (2).' : t < 12 ? 'Đang quan sát…' : T <= 35 ? 'Hai ống gần như giống nhau: chênh lệch nhiệt độ còn nhỏ, màu hồng xuất hiện rất chậm.' : `Ống (2) ở ${T} °C chuyển <b>hồng nhanh hơn</b>, bọt khí nhiều hơn. Nếu mỗi 10 °C tốc độ tăng 2 lần thì tốc độ ở ${T} °C gấp 2<sup>${soVN((T - 25) / 10)}</sup> = <b>${soVN(lan, lan < 10 ? 1 : 0)} lần</b> ở 25 °C.`); }
    a.thanh({ td: 'Nhiệt độ ống (2)', min: 25, max: 95, buoc: 10, gt: 85, don: ' °C', fn: v => { T = v; t = -1; noi(); } });
    const h = a.hang(a.nhom()); a.nut('▶ Thả Mg', () => { t = 0; }, { vao: h }); a.nut('↺ Làm lại', () => { t = -1; }, { vao: h, phu: true });
    noi();
    a.ket(`<p>• Mg + 2H<sub>2</sub>O → Mg(OH)<sub>2</sub> + H<sub>2</sub>. Nước nóng: phenolphthalein chuyển hồng nhanh hơn ⇒ <b>nhiệt độ tăng, tốc độ phản ứng tăng</b>.</p>
      <p>• Giải thích: các hạt chuyển động nhanh hơn, động năng cao hơn ⇒ số va chạm hiệu quả tăng.</p><p>• Thường khi tăng 10 °C, tốc độ tăng <b>2–4 lần</b>: hệ số nhiệt độ Van't Hoff γ = v<sub>T+10</sub> : v<sub>T</sub>.</p><p class="ghi">Mô phỏng lấy γ = 2, thời gian minh hoạ.</p>`);
    a.hoi([{ h: 'Phenolphthalein chuyển hồng chứng tỏ', d: ['có khí H<sub>2</sub>', 'dung dịch có tính base do tạo Mg(OH)<sub>2</sub>', 'Mg tan hết', 'nước sôi'], dung: 1 }, { h: 'Một phản ứng có γ = 2,5, tốc độ ở 35 °C là 0,036 mol/(L·h). Ở 45 °C tốc độ là', d: ['0,072', '0,09', '0,225', '0,0144'], dung: 1, g: '0,036 × 2,5 = 0,09 mol/(L·h).' }]);
  } },

/* ---------- 5. Diện tích bề mặt ---------- */
{ id: 'be-mat', ic: '🪨', ten: 'Thí nghiệm ảo: đá vôi viên và đá vôi đập nhỏ',
  mo: 'Đập một viên đá vôi thành nhiều mảnh: khối lượng giữ nguyên nhưng diện tích bề mặt tăng. Đo khí CO₂ theo thời gian.',
  chay(a) {
    a.huong('Chọn mức <b>đập nhỏ</b> cho bình (2), bấm <b>Rót HCl</b>. So sánh hai bình và hai đường đồ thị.');
    const s = a.svg('0 0 400 300'), g = a.s('g', {}, s); let n = 3, t = -1, rot = 0; const VM = 124, k1 = 1 / 60;
    const V = m => t < 0 ? 0 : VM * (1 - Math.exp(-k1 * m * t));
    function manh(cx, y, m, con) { const so = m * m, w = 30 / m; // nhìn mặt trước m×m, tách rời
      for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) { const r = w * con; a.s('rect', { x: cx + (i - (m - 1) / 2) * (w + (m > 1 ? 4 : 0)) - r / 2, y: y - (j + .5) * (w + (m > 1 ? 2 : 0)) - r / 2, width: r, height: r, rx: 1.5, fill: '#e7e5e4', stroke: '#78716c', 'stroke-width': 1 }, g); } return so; }
    a.lap((dt, tt) => {
      if (t >= 0) { if (rot < 1) rot = Math.min(1, rot + dt * 1.2); else t = Math.min(240, t + dt * 12); } g.innerHTML = '';
      [[1, 62, '(1) dạng viên', '#2563eb'], [n, 178, '(2) đập nhỏ', '#dc2626']].forEach(([m, cx, ten, mau]) => {
        const v = V(m), toc = t > 0 ? k1 * m * (VM - v) : 0; binhTG(a, g, cx, 96, 96, 124, { muc: rot ? .5 * rot : 0, mau: '#e0f2fe' });
        manh(cx, 217, m, Math.cbrt(Math.max(.25, 1 - v / VM * .5)));
        if (t > 0 && toc > .03) bongBong(a, g, cx - 32, cx + 32, 206, 160, Math.round(2 + Math.min(18, toc * 4)), tt, { toc: 22 + Math.min(40, toc * 10) });
        const rb = 6 + 30 * Math.cbrt(v / VM); a.s('path', { d: `M${cx - 14} 92 L${cx - 5} 84 L${cx + 5} 84 L${cx + 14} 92 Z`, fill: mau }, g); a.s('ellipse', { cx, cy: 87 - rb, rx: rb * .95, ry: rb, fill: mau, opacity: .8 }, g); a.s('ellipse', { cx: cx - rb * .35, cy: 87 - rb * 1.4, rx: rb * .18, ry: rb * .28, fill: '#fff', opacity: .5 }, g);
        a.chu(g, cx, 238, ten, { 'font-size': 12.5 }); a.chu(g, cx, 254, m === 1 ? '1 viên' : `${m * m * m} mảnh`, { 'font-size': 11, class: 'mo' }); a.chu(g, cx, 270, `bề mặt gấp ${m} lần`.replace('gấp 1 lần', 'ban đầu'), { 'font-size': 11, class: 'mo' });
        a.chu(g, cx, 288, `CO2: ${soVN(Math.round(v))} mL`, { 'font-size': 13, style: 'fill:' + mau });
      });
      if (t >= 0 && rot < 1) [62, 178].forEach(cx => a.s('path', { d: `M${cx + 34} 80 Q${cx} 78 ${cx} 190`, stroke: '#93c5fd', 'stroke-width': 4, fill: 'none' }, g));
      const T = truc(a, g, { x: 268, y: 52, w: 118, h: 170, x0: 0, x1: 240, y0: 0, y1: 125, vx: [0, 80, 160, 240], vy: [0, 25, 50, 75, 100, 125], tx: 'thời gian (s)', ty: 'V CO2 (mL)' });
      if (t > 0) [[1, '#2563eb'], [n, '#dc2626']].forEach(([m, mau]) => { const L = Math.max(2, Math.round(t / 4)); duongGap(a, g, T, Array.from({ length: L + 1 }, (_, i) => { const x = i / L * t; return [x, VM * (1 - Math.exp(-k1 * m * x))]; }), mau, 3); });
      noi();
    });
    function noi() { a.bao(t < 0 ? `Mỗi bình có khoảng 2 g đá vôi, sẽ rót 20 mL HCl 0,5 M. Đập mỗi cạnh làm ${n} phần: ${n ** 3} mảnh, tổng diện tích bề mặt gấp <b>${n} lần</b>.` : t < 60 ? 'Bình (2) sủi bọt mạnh hơn, đường đỏ <b>dốc hơn</b>.' : t < 235 ? 'Hai đường đang tiến dần tới cùng một thể tích.' : `Cuối cùng hai bình cho lượng CO<sub>2</sub> <b>gần bằng nhau</b> (tối đa 124 mL, do HCl hết trước); chỉ khác <b>nhanh hay chậm</b>.`); }
    a.chon([[2, 'mỗi cạnh 2 phần'], [3, '3 phần'], [5, '5 phần']], k => { n = +k; t = -1; rot = 0; noi(); }, { td: 'Đập nhỏ đá vôi ở bình (2)', dau: 3, imLang: true });
    const h = a.hang(a.nhom()); a.nut('🫗 Rót HCl', () => { t = 0; rot = 0; }, { vao: h }); a.nut('↺ Làm lại', () => { t = -1; rot = 0; }, { vao: h, phu: true });
    noi();
    a.ket(`<p>• CaCO<sub>3</sub> + 2HCl → CaCl<sub>2</sub> + CO<sub>2</sub> + H<sub>2</sub>O.</p><p>• Cùng khối lượng, hạt càng <b>nhỏ</b> thì tổng <b>diện tích bề mặt tiếp xúc</b> càng lớn ⇒ số va chạm hiệu quả tăng ⇒ tốc độ phản ứng <b>tăng</b>.</p>
      <p>• Lượng khí cuối cùng không đổi: n(HCl) = 0,02 × 0,5 = 0,01 mol ⇒ n(CO<sub>2</sub>) = 0,005 mol ⇒ V = 0,005 × 24,79 ≈ 0,124 L = 124 mL (đkc).</p>`);
    a.hoi([{ h: 'Cắt một khối lập phương, mỗi cạnh thành 2 phần bằng nhau (8 khối nhỏ). Tổng diện tích bề mặt', d: ['không đổi', 'tăng 2 lần', 'tăng 4 lần', 'tăng 8 lần'], dung: 1, g: '8 khối, mỗi khối có diện tích bằng 1/4 khối ban đầu: 8 × 1/4 = 2 lần.' }]);
  } },

/* ---------- 6. Xúc tác ---------- */
{ id: 'xuc-tac', ic: '🧪', ten: 'Chất xúc tác MnO₂ và năng lượng hoạt hoá',
  mo: 'So sánh hai bình H₂O₂ có và không có MnO₂; rồi xem các “viên bi phân tử” vượt qua ngọn đồi năng lượng hoạt hoá.',
  chay(a) {
    a.huong('Ở <b>Thí nghiệm</b>: bấm <b>Thêm MnO<sub>2</sub></b>. Ở <b>Ngọn đồi năng lượng</b>: so sánh số hạt vượt qua đồi khi có và không có xúc tác.');
    const s = a.svg('0 0 400 290'), g = a.s('g', {}, s); let che = 'tn', t = -1, B = [], qua = [0, 0];
    const V = k => t < 0 ? 0 : 20 * (1 - Math.exp(-k * t));
    const doi = [x => 40 + 130 * Math.exp(-(((x - 90) / 34) ** 2)) - 26 * 1 / (1 + Math.exp(-(x - 110) / 9)), x => 40 + 62 * Math.exp(-(((x - 66) / 17) ** 2)) + 78 * Math.exp(-(((x - 112) / 18) ** 2)) - 26 / (1 + Math.exp(-(x - 110) / 9))];
    const dinh = [0, 1].map(i => { let m = 0; for (let x = 10; x < 170; x++) m = Math.max(m, doi[i](x)); return m; });
    function them(i) { const e = 46 - Math.log(Math.random()) * 33; B.push({ i, x: 8, e, d: 1 }); }
    let hen = 0;
    a.lap((dt, tt) => {
      g.innerHTML = '';
      if (che === 'tn') {
        if (t >= 0) t = Math.min(5, t + dt * .4);
        [[.13, 62, 'không xúc tác', '#2563eb', 0], [.85, 172, 'có MnO2', '#dc2626', 1]].forEach(([k, cx, ten, mau, x]) => {
          const toc = t < 0 ? (x ? 0 : .13) : k * (20 - V(k)) / 20; binhTG(a, g, cx, 70, 98, 140, { muc: .5, mau: '#dbeafe' });
          if (x && t < 0) { a.s('path', { d: `M${cx + 18} 40 l26 -14 l6 10 l-26 14 z`, fill: '#e5e7eb', stroke: '#94a3b8' }, g); for (let j = 0; j < 6; j++) a.s('circle', { cx: cx + 24 + j * 4, cy: 36 - j * 2, r: 2.4, fill: '#27272a' }, g); }
          if (x && t >= 0) for (let j = 0; j < 26; j++) a.s('circle', { cx: cx - 34 + ((j * 29) % 68), cy: t < .5 ? 80 + t * 240 + (j % 5) * 3 : 204 - (j % 4) * 2 - ((Math.sin(tt * 4 + j) + 1) * 12 * toc), r: 2.2, fill: '#27272a' }, g);
          bongBong(a, g, cx - 34, cx + 34, 204, 148, Math.round(1 + toc * 24), tt, { toc: 20 + 50 * toc }); if (toc > .2) bongBong(a, g, cx - 9, cx + 9, 128, 60, Math.round(toc * 10), tt, { toc: 60 });
          a.chu(g, cx, 230, ten, { 'font-size': 12.5 }); a.chu(g, cx, 248, `O2: ${soVN(V(k), 1)} mL`, { 'font-size': 13, style: 'fill:' + mau }); if (x) a.chu(g, cx, 268, 'MnO2: 0,1 g (không đổi)', { 'font-size': 10.5, class: 'mo' }); });
        const T = truc(a, g, { x: 258, y: 60, w: 128, h: 160, x0: 0, x1: 5, y0: 0, y1: 20, vx: [0, 1, 2, 3, 4, 5], vy: [0, 5, 10, 15, 20], tx: 'thời gian (phút)', ty: 'V O2 (mL)' });
        if (t > 0) [[.13, '#2563eb'], [.85, '#dc2626']].forEach(([k, m]) => duongGap(a, g, T, Array.from({ length: 41 }, (_, i) => [i / 40 * t, 20 * (1 - Math.exp(-k * i / 40 * t))]), m, 3));
      } else {
        hen += dt; if (hen > .55) { hen = 0; them(0); them(1); }
        [[0, 14, 'không xúc tác', '#2563eb'], [1, 206, 'có xúc tác', '#dc2626']].forEach(([i, x0, ten, mau]) => {
          const yb = 236, Y = v => yb - v * 1.06; let d = ''; for (let x = 4; x <= 178; x += 2) d += (d ? 'L' : 'M') + (x0 + x) + ' ' + Y(doi[i](x)).toFixed(1);
          a.s('path', { d: d + `L${x0 + 178} ${yb} L${x0 + 4} ${yb} Z`, fill: mau, opacity: .13 }, g); a.s('path', { d, fill: 'none', stroke: mau, 'stroke-width': 3 }, g);
          muiTen(a, g, x0 + 16, Y(40) - 8, x0 + 16, Y(dinh[i]), mau, 2.4); a.s('line', { x1: x0 + 6, x2: x0 + 120, y1: Y(dinh[i]), y2: Y(dinh[i]), stroke: mau, 'stroke-dasharray': '3 3' }, g); a.chu(g, x0 + 22, Y(dinh[i]) + 16, 'E_{a}', { 'font-size': 13, 'text-anchor': 'start', style: 'fill:' + (i ? 'var(--sai)' : 'var(--xanh)') });
          a.chu(g, x0 + 92, 24, ten, { 'font-size': 13.5 }); a.chu(g, x0 + 30, 252, 'H2O2', { 'font-size': 11.5 }); a.chu(g, x0 + 148, 252, 'H2O + O2', { 'font-size': 11.5 }); a.chu(g, x0 + 92, 276, `vượt qua: ${qua[i]} hạt`, { 'font-size': 14, style: 'fill:' + (i ? 'var(--sai)' : 'var(--xanh)') });
          B.filter(b => b.i === i).forEach(b => { const y = doi[i](b.x); if (b.d > 0 && b.e < y + 1 && b.x < 125) b.d = -1; b.x += b.d * dt * 52; if (b.x > 172) { b.x = 999; qua[i]++; } if (b.x < 6) b.x = 999; if (b.x < 200) cauHat(a, g, x0 + b.x, Y(y) - 6, 6, b.d < 0 ? '#94a3b8' : b.e > dinh[i] ? '#f59e0b' : '#facc15', ''); }); });
        B = B.filter(b => b.x < 200);
      }
      noi();
    });
    function noi() { a.bao(che === 'tn' ? (t < 0 ? 'Mỗi bình có 20 mL dung dịch H<sub>2</sub>O<sub>2</sub> 10%. Bấm <b>Thêm MnO<sub>2</sub></b>.' : t < 4.9 ? 'Bình có MnO<sub>2</sub> <b>sủi bọt mạnh</b>, khí O<sub>2</sub> thoát ra nhanh hơn hẳn.' : 'Đường đỏ (có xúc tác) nằm <b>cao hơn</b>: cùng thời gian thu được nhiều O<sub>2</sub> hơn. Sau phản ứng, MnO<sub>2</sub> vẫn còn nguyên 0,1 g.') : `Hạt nào có năng lượng thấp hơn đỉnh đồi (E<sub>a</sub>) sẽ lăn trở lại. Có xúc tác, phản ứng đi qua nhiều giai đoạn, mỗi giai đoạn có <b>đỉnh thấp hơn</b> ⇒ nhiều hạt vượt qua hơn.`); }
    const nhomTN = a.hang(a.nhom());
    a.nut('⚫ Thêm MnO₂', () => { t = 0; che = 'tn'; c.dat('tn', true); }, { vao: nhomTN }); a.nut('↺ Làm lại', () => { t = -1; B = []; qua = [0, 0]; }, { vao: nhomTN, phu: true });
    const c = a.chon([['tn', '🧪 Thí nghiệm'], ['nl', '⛰️ Ngọn đồi năng lượng']], k => { che = k; B = []; qua = [0, 0]; noi(); }, { td: 'Cách nhìn', dau: 'tn', imLang: true });
    noi();
    a.ket(`<p>• 2H<sub>2</sub>O<sub>2</sub> → 2H<sub>2</sub>O + O<sub>2</sub>. MnO<sub>2</sub> là <b>chất xúc tác</b>: làm tăng tốc độ phản ứng nhưng sau phản ứng không bị biến đổi về lượng và chất.</p>
      <p>• <b>Năng lượng hoạt hoá</b> (E<sub>a</sub>) là năng lượng tối thiểu để va chạm giữa các hạt gây ra phản ứng. Xúc tác làm phản ứng đi qua nhiều giai đoạn có E<sub>a</sub> <b>thấp hơn</b> ⇒ số hạt đủ năng lượng nhiều hơn.</p>
      <p class="ghi">Đồ thị chỉ minh hoạ hình dạng (như Hình 19.6 SGK).</p>`);
    a.hoi([{ h: 'Sau phản ứng phân huỷ H<sub>2</sub>O<sub>2</sub>, khối lượng MnO<sub>2</sub> làm xúc tác', d: ['giảm hết', 'giảm một nửa', 'không đổi', 'tăng lên'], dung: 2 }]);
  } },
] });
