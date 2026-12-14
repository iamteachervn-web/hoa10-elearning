/* =========================================================
   DỮ LIỆU WEB HOÁ HỌC 10 — thêm/bớt học liệu ở đây rồi chạy lại  node dong-goi.js
   Mỗi học liệu:
     id     tên ngắn không dấu (cũng là tên file trong hoc-lieu/)
     bai    mã bài (xem BAI)            muc   elearning | clip | baitap | mophong | trochoi | tailieu
     ten, mo (mô tả ngắn), ngay (ngày đăng yyyy-mm-dd), tg (thời lượng)
     nguon  file gốc trong thư mục 🗂️ VIỆC ĐÃ LÀM (máy đóng gói tự chép vào hoc-lieu/; e-learning: gói SCORM .zip)
     video  (chỉ clip) link Google Drive / YouTube / TikTok của clip — để trống: thẻ hiện "Sắp có"
     ngang:true  clip quay ngang 16:9 (mặc định khung dọc 9:16)
     drive  (PDF) link Google Drive — có link thì web mở bản trên Drive, KHÔNG chép file lên Netlify cho nhẹ
     ks     (chỉ khảo sát) mã bài khảo sát trong khao-sat-du-lieu.js
     an:true  tạm ẩn
     choi:true   trò chơi tự luyện (trang ở KHO_EL + choi/?bai=N, dữ liệu choi/du-lieu/baiNN.js), không gửi điểm
     mp:true     mô phỏng (trang ở KHO_EL + mophong/index.html?bai=N, mã ở mophong/bai/bNN.js), không gửi điểm
     luyen:true  luyện dạng + bài 15 phút (trang ở KHO_EL + luyen/, dữ liệu câu hỏi: luyen/du-lieu/baiNN.js)
   ========================================================= */
const CHUONG = {
  0: 'Mở đầu',
  1: 'Chương 1. Cấu tạo nguyên tử',
  2: 'Chương 2. Bảng tuần hoàn các nguyên tố hoá học và định luật tuần hoàn',
  3: 'Chương 3. Liên kết hoá học',
  4: 'Chương 4. Phản ứng oxi hoá – khử',
  5: 'Chương 5. Năng lượng hoá học',
  6: 'Chương 6. Tốc độ phản ứng',
  7: 'Chương 7. Nguyên tố nhóm VIIA',
};
const BAI = [
  { ma: '1', ch: 1, ten: 'Thành phần của nguyên tử' },
  { ma: '2', ch: 1, ten: 'Nguyên tố hoá học' },
  { ma: '3', ch: 1, ten: 'Cấu trúc lớp vỏ electron nguyên tử' },
  { ma: '4', ch: 1, ten: 'Ôn tập chương 1' },
  { ma: '5', ch: 2, ten: 'Cấu tạo của bảng tuần hoàn các nguyên tố hoá học' },
  { ma: '6', ch: 2, ten: 'Xu hướng biến đổi một số tính chất của nguyên tử các nguyên tố trong một chu kì và trong một nhóm' },
  { ma: '7', ch: 2, ten: 'Xu hướng biến đổi thành phần và một số tính chất của hợp chất trong một chu kì' },
  { ma: '8', ch: 2, ten: 'Định luật tuần hoàn. Ý nghĩa của bảng tuần hoàn các nguyên tố hoá học' },
  { ma: '9', ch: 2, ten: 'Ôn tập chương 2' },
  { ma: '10', ch: 3, ten: 'Quy tắc octet' },
  { ma: '11', ch: 3, ten: 'Liên kết ion' },
  { ma: '12', ch: 3, ten: 'Liên kết cộng hoá trị' },
  { ma: '13', ch: 3, ten: 'Liên kết hydrogen và tương tác van der Waals' },
  { ma: '14', ch: 3, ten: 'Ôn tập chương 3' },
  { ma: '15', ch: 4, ten: 'Phản ứng oxi hoá – khử' },
  { ma: '16', ch: 4, ten: 'Ôn tập chương 4' },
  { ma: '17', ch: 5, ten: 'Biến thiên enthalpy trong các phản ứng hoá học' },
  { ma: '18', ch: 5, ten: 'Ôn tập chương 5' },
  { ma: '19', ch: 6, ten: 'Tốc độ phản ứng' },
  { ma: '20', ch: 6, ten: 'Ôn tập chương 6' },
  { ma: '21', ch: 7, ten: 'Nhóm halogen' },
  { ma: '22', ch: 7, ten: 'Hydrogen halide. Muối halide' },
  { ma: '23', ch: 7, ten: 'Ôn tập chương 7' },
];
const MUC = {
  elearning: { ten: 'E-learning', icon: '🎓', mau: 'tim', mo: 'Bài giảng tự học có lời giảng, câu hỏi xen giữa' },
  clip:      { ten: 'Clip hoá học', icon: '🎬', mau: 'do', mo: 'Clip tóm tắt, thí nghiệm, phim ngắn' },
  baitap:    { ten: 'Bài tập & khảo sát', icon: '✍️', mau: 'cam', mo: 'Phiếu, đề luyện, khảo sát đầu – cuối chương' },
  mophong:   { ten: 'Mô phỏng', icon: '🔬', mau: 'xanh', mo: 'Thí nghiệm ảo, mô hình động, xoay 3D — tự khám phá rồi rút ra kết luận' },
  trochoi:   { ten: 'Trò chơi', icon: '🎮', mau: 'vang', mo: 'Tự chơi luyện tập trên điện thoại: phi thuyền, ô chữ, Đỉnh cao Hoá học, cân bằng phản ứng…' },
  tailieu:   { ten: 'Poster & tài liệu', icon: '📄', mau: 'xam', mo: 'Poster tóm tắt, bảng tuần hoàn bỏ túi' },
};
const V10 = '2026-10/', V11 = '2026-11/', WEB_CU = '2026-10/Web lop Hoa 10/hoc-lieu/';

const HOC_LIEU = [
  /* ---------- E-LEARNING (đã duyệt) — nguồn là gói SCORM .zip, máy đóng gói tự giải nén thành thư mục ---------- */
  { id: 'bai1-elearning-thanh-phan-nguyen-tu', bai: '1', muc: 'elearning', ten: 'E-learning: Thành phần của nguyên tử',
    mo: 'Bạn Prô cùng cô Thơi dẫn bài 21 cảnh, có lời giảng và phụ đề, 11 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 1 Thanh phan cua nguyen tu/📤 GUI HOC SINH/SCORM - Thanh phan cua nguyen tu - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 18 phút' },
  { id: 'bai2-elearning-nguyen-to-hoa-hoc', bai: '2', muc: 'elearning', ten: 'E-learning: Nguyên tố hoá học',
    mo: 'Bạn Đơ cùng cô Thơi dẫn bài 17 cảnh, có lời giảng và phụ đề, 10 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 2 Nguyen to hoa hoc/📤 GUI HOC SINH/SCORM - Nguyen to hoa hoc - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 15 phút' },
  { id: 'bai3-elearning-lop-vo-electron', bai: '3', muc: 'elearning', ten: 'E-learning: Lớp vỏ electron',
    mo: 'Bạn Spin cùng cô Thơi dẫn bài 23 cảnh, có lời giảng và phụ đề, 14 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 3 Cau truc lop vo electron/📤 GUI HOC SINH/SCORM - Lop vo electron - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 20 phút' },
  { id: 'bai4-elearning-on-tap-chuong-1', bai: '4', muc: 'elearning', ten: 'E-learning: Ôn tập Chương 1',
    mo: 'Bạn Nguyên cùng cô Thơi và em ôn lại Chương 1 qua 18 cảnh, 14 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 4 On tap chuong 1/📤 GUI HOC SINH/SCORM - On tap Chuong 1 - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 18 phút' },
  { id: 'bai5-elearning-cau-tao-bang-tuan-hoan', bai: '5', muc: 'elearning', ten: 'E-learning: Cấu tạo bảng tuần hoàn',
    mo: 'Bạn Bo cùng cô Thơi dẫn bài 21 cảnh, có lời giảng và phụ đề, bảng tuần hoàn màu vẽ lại, 12 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 5 Cau tao bang tuan hoan/📤 GUI HOC SINH/SCORM - Cau tao bang tuan hoan - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 21 phút' },
  { id: 'bai6-elearning-xu-huong-bien-doi', bai: '6', muc: 'elearning', ten: 'E-learning: Xu hướng biến đổi tính chất',
    mo: 'Bạn Neo cùng cô Thơi dẫn bài 23 cảnh, có lời giảng và phụ đề, phim hai thí nghiệm của cô, 14 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 6 Xu huong bien doi tinh chat/📤 GUI HOC SINH/SCORM - Xu huong bien doi tinh chat - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 22 phút' },
  { id: 'bai7-elearning-oxide-hydroxide', bai: '7', muc: 'elearning', ten: 'E-learning: Oxide và hydroxide',
    mo: 'Bạn Quỳ cùng cô Thơi dẫn bài 20 cảnh, có lời giảng và phụ đề, hai phim thí nghiệm của cô, 11 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 7 Xu huong oxide hydroxide/📤 GUI HOC SINH/SCORM - Oxide va hydroxide - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 17 phút' },
  { id: 'bai8-elearning-dinh-luat-tuan-hoan', bai: '8', muc: 'elearning', ten: 'E-learning: Định luật tuần hoàn',
    mo: 'Bạn Ghim cùng cô Thơi dẫn bài 22 cảnh, có lời giảng và phụ đề, 13 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 8 Dinh luat tuan hoan/📤 GUI HOC SINH/SCORM - Dinh luat tuan hoan - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 22 phút' },
  { id: 'bai9-elearning-on-tap-chuong-2', bai: '9', muc: 'elearning', ten: 'E-learning: Ôn tập Chương 2',
    mo: 'Bạn La Bàn cùng cô Thơi và em ôn lại Chương 2 qua 22 cảnh, 16 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 9 On tap chuong 2/📤 GUI HOC SINH/SCORM - On tap Chuong 2 - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 21 phút' },
  { id: 'bai10-elearning-quy-tac-octet', bai: '10', muc: 'elearning', ten: 'E-learning: Quy tắc octet',
    mo: 'Bạn Neon dẫn bài 17 cảnh cùng cô Thơi, có lời giảng và phụ đề, 7 hoạt động kéo thả – điền – nối, giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 10 Quy tac octet/📤 GUI HOC SINH/SCORM - Quy tac octet - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 12 phút' },
  { id: 'bai11-elearning-lien-ket-ion', bai: '11', muc: 'elearning', ten: 'E-learning: Liên kết ion',
    mo: 'Bạn Nam Châm dẫn bài 21 cảnh cùng cô Thơi, có lời giảng và phụ đề, 9 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 11 Lien ket ion/📤 GUI HOC SINH/SCORM - Lien ket ion - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 18 phút' },
  { id: 'bai12-elearning-lien-ket-cong-hoa-tri', bai: '12', muc: 'elearning', ten: 'E-learning: Liên kết cộng hoá trị',
    mo: 'Bạn Mảnh Ghép dẫn bài 27 cảnh cùng cô Thơi, có lời giảng và phụ đề, 12 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 12 Lien ket cong hoa tri/📤 GUI HOC SINH/SCORM - Lien ket cong hoa tri - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 25 phút' },
  { id: 'bai13-elearning-lien-ket-hydrogen', bai: '13', muc: 'elearning', ten: 'E-learning: Liên kết hydrogen và tương tác van der Waals',
    mo: 'Bạn Giọt Nước dẫn bài 28 cảnh cùng cô Thơi, có lời giảng và phụ đề, 12 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 13 Lien ket hydrogen va van der Waals/📤 GUI HOC SINH/SCORM - Lien ket hydrogen va van der Waals - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 23 phút' },
  { id: 'bai14-elearning-on-tap-chuong-3', bai: '14', muc: 'elearning', ten: 'E-learning: Ôn tập Chương 3',
    mo: 'Bạn Kim Cương cùng em ôn lại Chương 3 qua 17 cảnh theo sơ đồ hệ thống hoá của SGK, 10 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 14 On tap chuong 3/📤 GUI HOC SINH/SCORM - On tap Chuong 3 - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 16 phút' },

  { id: 'bai15-elearning-phan-ung-oxi-hoa-khu', bai: '15', muc: 'elearning', ten: 'E-learning: Phản ứng oxi hoá – khử',
    mo: 'Bạn Lửa cùng cô Thơi dẫn bài 22 cảnh, có lời giảng và phụ đề, 14 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 15 Phan ung oxi hoa khu/📤 GUI HOC SINH/SCORM - Phan ung oxi hoa khu - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 20 phút' },
  { id: 'bai16-elearning-on-tap-chuong-4', bai: '16', muc: 'elearning', ten: 'E-learning: Ôn tập Chương 4',
    mo: 'Bạn Pin cùng cô Thơi và em ôn lại Chương 4 qua 18 cảnh, 13 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 16 On tap chuong 4/📤 GUI HOC SINH/SCORM - On tap Chuong 4 - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 15 phút' },
  { id: 'bai17-elearning-bien-thien-enthalpy', bai: '17', muc: 'elearning', ten: 'E-learning: Biến thiên enthalpy trong các phản ứng hoá học',
    mo: 'Bạn Nhiệt Kế cùng cô Thơi dẫn bài 29 cảnh, có lời giảng và phụ đề, 18 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 17 Bien thien enthalpy/📤 GUI HOC SINH/SCORM - Bien thien enthalpy - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 26 phút' },
  { id: 'bai18-elearning-on-tap-chuong-5', bai: '18', muc: 'elearning', ten: 'E-learning: Ôn tập Chương 5',
    mo: 'Bạn Que Diêm cùng cô Thơi và em ôn lại Chương 5 qua 25 cảnh, 17 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 18 On tap chuong 5/📤 GUI HOC SINH/SCORM - On tap Chuong 5 - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 22 phút' },
  { id: 'bai19-elearning-toc-do-phan-ung', bai: '19', muc: 'elearning', ten: 'E-learning: Tốc độ phản ứng',
    mo: 'Bạn Bấm Giờ cùng cô Thơi dẫn bài 36 cảnh, có lời giảng và phụ đề, 22 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 19 Toc do phan ung/📤 GUI HOC SINH/SCORM - Toc do phan ung - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 31 phút' },
  { id: 'bai20-elearning-on-tap-chuong-6', bai: '20', muc: 'elearning', ten: 'E-learning: Ôn tập Chương 6',
    mo: 'Bạn Ốc Sên cùng cô Thơi và em ôn lại Chương 6 qua 24 cảnh, 16 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 20 On tap chuong 6/📤 GUI HOC SINH/SCORM - On tap Chuong 6 - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 18 phút' },
  { id: 'bai21-elearning-nhom-halogen', bai: '21', muc: 'elearning', ten: 'E-learning: Nhóm halogen',
    mo: 'Bạn Hạt Muối cùng cô Thơi dẫn bài 34 cảnh, có lời giảng và phụ đề, 22 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 21 Nhom halogen/📤 GUI HOC SINH/SCORM - Nhom halogen - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 32 phút' },
  { id: 'bai22-elearning-hydrogen-halide', bai: '22', muc: 'elearning', ten: 'E-learning: Hydrogen halide. Muối halide',
    mo: 'Bạn Ống Nghiệm cùng cô Thơi dẫn bài 26 cảnh, có lời giảng và phụ đề, 17 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 22 Hydrogen halide Muoi halide/📤 GUI HOC SINH/SCORM - Hydrogen halide - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 21 phút' },
  { id: 'bai23-elearning-on-tap-chuong-7', bai: '23', muc: 'elearning', ten: 'E-learning: Ôn tập Chương 7',
    mo: 'Bạn Rong Biển cùng cô Thơi và em ôn lại Chương 7 qua 21 cảnh, 14 hoạt động có giải thích khi sai. Học xong máy tự ghi điểm.',
    nguon: V11 + 'E-learning - Hoa 10 Bai 23 On tap chuong 7/📤 GUI HOC SINH/SCORM - On tap Chuong 7 - Hoa hoc 10.zip', ngay: '2026-11-20', tg: '≈ 16 phút' },

  /* ---------- KHẢO SÁT (đo tiến bộ) ---------- */
  { id: 'ks-c1-dau', bai: '1', muc: 'baitap', ks: 'c1-dau', ten: 'Khảo sát ĐẦU Chương 1', mo: 'Làm trước khi học Bài 1. 12 câu Biết – Hiểu – Vận dụng, 15 phút. Không lấy điểm — để cô biết lớp cần gì.', ngay: '2026-11-24', tg: '15 phút' },
  { id: 'ks-c1-cuoi', bai: '4', muc: 'baitap', ks: 'c1-cuoi', ten: 'Khảo sát CUỐI Chương 1', mo: '12 câu cùng mức độ với bài đầu chương. So sánh để thấy em tiến bộ đến đâu.', ngay: '2026-11-24', tg: '15 phút' },
  { id: 'ks-c2-dau', bai: '5', muc: 'baitap', ks: 'c2-dau', ten: 'Khảo sát ĐẦU Chương 2', mo: 'Làm trước khi học Bài 5. 12 câu, 15 phút, không lấy điểm.', ngay: '2026-11-24', tg: '15 phút' },
  { id: 'ks-c2-cuoi', bai: '9', muc: 'baitap', ks: 'c2-cuoi', ten: 'Khảo sát CUỐI Chương 2', mo: 'Làm sau Bài 9. So với bài đầu chương để đo tiến bộ.', ngay: '2026-11-24', tg: '15 phút' },
  { id: 'ks-c3-dau', bai: '10', muc: 'baitap', ks: 'c3-dau', ten: 'Khảo sát ĐẦU Chương 3', mo: '12 câu Biết – Hiểu – Vận dụng, 15 phút. Không lấy điểm — để cô biết lớp cần gì.', ngay: '2026-11-09', tg: '15 phút' },
  { id: 'ks-c3-cuoi', bai: '14', muc: 'baitap', ks: 'c3-cuoi', ten: 'Khảo sát CUỐI Chương 3', mo: '12 câu cùng mức độ với bài đầu chương. So sánh để thấy em tiến bộ đến đâu.', ngay: '2026-11-09', tg: '15 phút' },
  { id: 'ks-c4-dau', bai: '15', muc: 'baitap', ks: 'c4-dau', ten: 'Khảo sát ĐẦU Chương 4', mo: 'Làm trước khi học Bài 15. 12 câu, 15 phút, không lấy điểm.', ngay: '2026-11-09', tg: '15 phút' },
  { id: 'ks-c4-cuoi', bai: '16', muc: 'baitap', ks: 'c4-cuoi', ten: 'Khảo sát CUỐI Chương 4', mo: 'Làm sau Bài 16. So với bài đầu chương để đo tiến bộ.', ngay: '2026-11-09', tg: '15 phút' },
  { id: 'ks-c5-dau', bai: '17', muc: 'baitap', ks: 'c5-dau', ten: 'Khảo sát ĐẦU Chương 5', mo: 'Làm trước khi học Bài 17. 12 câu, 15 phút, không lấy điểm.', ngay: '2026-11-25', tg: '15 phút' },
  { id: 'ks-c5-cuoi', bai: '18', muc: 'baitap', ks: 'c5-cuoi', ten: 'Khảo sát CUỐI Chương 5', mo: 'Làm sau Bài 18. So với bài đầu chương để đo tiến bộ.', ngay: '2026-11-25', tg: '15 phút' },
  { id: 'ks-c6-dau', bai: '19', muc: 'baitap', ks: 'c6-dau', ten: 'Khảo sát ĐẦU Chương 6', mo: 'Làm trước khi học Bài 19. 12 câu, 15 phút, không lấy điểm.', ngay: '2026-11-25', tg: '15 phút' },
  { id: 'ks-c6-cuoi', bai: '20', muc: 'baitap', ks: 'c6-cuoi', ten: 'Khảo sát CUỐI Chương 6', mo: 'Làm sau Bài 20. So với bài đầu chương để đo tiến bộ.', ngay: '2026-11-25', tg: '15 phút' },
  { id: 'ks-c7-dau', bai: '21', muc: 'baitap', ks: 'c7-dau', ten: 'Khảo sát ĐẦU Chương 7', mo: 'Làm trước khi học Bài 21. 12 câu, 15 phút, không lấy điểm.', ngay: '2026-11-25', tg: '15 phút' },
  { id: 'ks-c7-cuoi', bai: '23', muc: 'baitap', ks: 'c7-cuoi', ten: 'Khảo sát CUỐI Chương 7', mo: 'Làm sau Bài 23. So với bài đầu chương để đo tiến bộ.', ngay: '2026-11-25', tg: '15 phút' },

  /* ---------- CHẨN ĐOÁN HAI BẬC (trước / sau tiết) — câu ở chan-doan-du-lieu.js ---------- */
  { id: 'cd-b10', bai: '10', muc: 'baitap', ks: 'cd-b10', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 10', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-23', tg: '5–7 phút' },
  { id: 'cd-b10-sau', bai: '10', muc: 'baitap', ks: 'cd-b10-sau', ten: '⏩ Sau tiết: 5 câu kiểm tra lại Bài 10', mo: 'Làm SAU giờ học. So với bài trước tiết để em thấy chỗ hiểu nhầm đã gỡ được chưa. Không lấy điểm.', ngay: '2026-11-23', tg: '5–7 phút' },
  { id: 'cd-b11-t1', bai: '11', muc: 'baitap', ks: 'cd-b11-t1', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 11 · tiết 1', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-23', tg: '5–7 phút' },
  { id: 'cd-b11-t2', bai: '11', muc: 'baitap', ks: 'cd-b11-t2', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 11 · tiết 2', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-23', tg: '5–7 phút' },
  { id: 'cd-b11-sau', bai: '11', muc: 'baitap', ks: 'cd-b11-sau', ten: '⏩ Sau tiết: 5 câu kiểm tra lại Bài 11', mo: 'Làm SAU giờ học. So với bài trước tiết để em thấy chỗ hiểu nhầm đã gỡ được chưa. Không lấy điểm.', ngay: '2026-11-23', tg: '5–7 phút' },
  { id: 'cd-b12-t1', bai: '12', muc: 'baitap', ks: 'cd-b12-t1', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 12 · tiết 1', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-23', tg: '5–7 phút' },
  { id: 'cd-b12-t2', bai: '12', muc: 'baitap', ks: 'cd-b12-t2', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 12 · tiết 2', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-23', tg: '5–7 phút' },
  { id: 'cd-b12-t3', bai: '12', muc: 'baitap', ks: 'cd-b12-t3', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 12 · tiết 3', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-23', tg: '5–7 phút' },
  { id: 'cd-b12-sau', bai: '12', muc: 'baitap', ks: 'cd-b12-sau', ten: '⏩ Sau tiết: 5 câu kiểm tra lại Bài 12', mo: 'Làm SAU giờ học. So với bài trước tiết để em thấy chỗ hiểu nhầm đã gỡ được chưa. Không lấy điểm.', ngay: '2026-11-23', tg: '5–7 phút' },
  { id: 'cd-b13-t1', bai: '13', muc: 'baitap', ks: 'cd-b13-t1', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 13 · tiết 1', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-23', tg: '5–7 phút' },
  { id: 'cd-b13-t2', bai: '13', muc: 'baitap', ks: 'cd-b13-t2', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 13 · tiết 2', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-23', tg: '5–7 phút' },
  { id: 'cd-b13-sau', bai: '13', muc: 'baitap', ks: 'cd-b13-sau', ten: '⏩ Sau tiết: 5 câu kiểm tra lại Bài 13', mo: 'Làm SAU giờ học. So với bài trước tiết để em thấy chỗ hiểu nhầm đã gỡ được chưa. Không lấy điểm.', ngay: '2026-11-23', tg: '5–7 phút' },
  { id: 'cd-b14', bai: '14', muc: 'baitap', ks: 'cd-b14', ten: '🧭 Trước tiết: 8 câu chẩn đoán Bài 14', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-23', tg: '≈ 10 phút' },
  /* Chương 1, 2 (thêm 24/11/2026): MỞ để HS tự do làm, KHÔNG giao nhiệm vụ (sếp chốt 24/11/2026; xem CHUONG_TU_DO trong cai-dat.js). */
  { id: 'cd-b1-t1', bai: '1', muc: 'baitap', ks: 'cd-b1-t1', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 1 · tiết 1', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b1-t2', bai: '1', muc: 'baitap', ks: 'cd-b1-t2', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 1 · tiết 2', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b1-sau', bai: '1', muc: 'baitap', ks: 'cd-b1-sau', ten: '⏩ Sau tiết: 5 câu kiểm tra lại Bài 1', mo: 'Làm SAU giờ học. So với bài trước tiết để em thấy chỗ hiểu nhầm đã gỡ được chưa. Không lấy điểm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b2-t1', bai: '2', muc: 'baitap', ks: 'cd-b2-t1', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 2 · tiết 1', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b2-t2', bai: '2', muc: 'baitap', ks: 'cd-b2-t2', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 2 · tiết 2', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b2-t3', bai: '2', muc: 'baitap', ks: 'cd-b2-t3', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 2 · tiết 3', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b2-sau', bai: '2', muc: 'baitap', ks: 'cd-b2-sau', ten: '⏩ Sau tiết: 5 câu kiểm tra lại Bài 2', mo: 'Làm SAU giờ học. So với bài trước tiết để em thấy chỗ hiểu nhầm đã gỡ được chưa. Không lấy điểm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b3-t1', bai: '3', muc: 'baitap', ks: 'cd-b3-t1', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 3 · tiết 1', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b3-t2', bai: '3', muc: 'baitap', ks: 'cd-b3-t2', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 3 · tiết 2', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b3-t3', bai: '3', muc: 'baitap', ks: 'cd-b3-t3', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 3 · tiết 3', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b3-sau', bai: '3', muc: 'baitap', ks: 'cd-b3-sau', ten: '⏩ Sau tiết: 5 câu kiểm tra lại Bài 3', mo: 'Làm SAU giờ học. So với bài trước tiết để em thấy chỗ hiểu nhầm đã gỡ được chưa. Không lấy điểm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b4', bai: '4', muc: 'baitap', ks: 'cd-b4', ten: '🧭 Trước tiết: 8 câu chẩn đoán Bài 4', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '≈ 10 phút' },
  { id: 'cd-b5', bai: '5', muc: 'baitap', ks: 'cd-b5', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 5', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b5-sau', bai: '5', muc: 'baitap', ks: 'cd-b5-sau', ten: '⏩ Sau tiết: 5 câu kiểm tra lại Bài 5', mo: 'Làm SAU giờ học. So với bài trước tiết để em thấy chỗ hiểu nhầm đã gỡ được chưa. Không lấy điểm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b6-t1', bai: '6', muc: 'baitap', ks: 'cd-b6-t1', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 6 · tiết 1', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b6-t2', bai: '6', muc: 'baitap', ks: 'cd-b6-t2', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 6 · tiết 2', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b6-sau', bai: '6', muc: 'baitap', ks: 'cd-b6-sau', ten: '⏩ Sau tiết: 5 câu kiểm tra lại Bài 6', mo: 'Làm SAU giờ học. So với bài trước tiết để em thấy chỗ hiểu nhầm đã gỡ được chưa. Không lấy điểm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b7-t1', bai: '7', muc: 'baitap', ks: 'cd-b7-t1', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 7 · tiết 1', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b7-t2', bai: '7', muc: 'baitap', ks: 'cd-b7-t2', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 7 · tiết 2', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b7-sau', bai: '7', muc: 'baitap', ks: 'cd-b7-sau', ten: '⏩ Sau tiết: 5 câu kiểm tra lại Bài 7', mo: 'Làm SAU giờ học. So với bài trước tiết để em thấy chỗ hiểu nhầm đã gỡ được chưa. Không lấy điểm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b8-t1', bai: '8', muc: 'baitap', ks: 'cd-b8-t1', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 8 · tiết 1', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b8-t2', bai: '8', muc: 'baitap', ks: 'cd-b8-t2', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 8 · tiết 2', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b8-sau', bai: '8', muc: 'baitap', ks: 'cd-b8-sau', ten: '⏩ Sau tiết: 5 câu kiểm tra lại Bài 8', mo: 'Làm SAU giờ học. So với bài trước tiết để em thấy chỗ hiểu nhầm đã gỡ được chưa. Không lấy điểm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b9', bai: '9', muc: 'baitap', ks: 'cd-b9', ten: '🧭 Trước tiết: 8 câu chẩn đoán Bài 9', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '≈ 10 phút' },
  /* Chương 4 (thêm 24/11/2026) */
  { id: 'cd-b15-t1', bai: '15', muc: 'baitap', ks: 'cd-b15-t1', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 15 · tiết 1', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b15-t2', bai: '15', muc: 'baitap', ks: 'cd-b15-t2', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 15 · tiết 2', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b15-t3', bai: '15', muc: 'baitap', ks: 'cd-b15-t3', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 15 · tiết 3', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b15-sau', bai: '15', muc: 'baitap', ks: 'cd-b15-sau', ten: '⏩ Sau tiết: 5 câu kiểm tra lại Bài 15', mo: 'Làm SAU giờ học. So với bài trước tiết để em thấy chỗ hiểu nhầm đã gỡ được chưa. Không lấy điểm.', ngay: '2026-11-24', tg: '5–7 phút' },
  { id: 'cd-b16', bai: '16', muc: 'baitap', ks: 'cd-b16', ten: '🧭 Trước tiết: 8 câu chẩn đoán Bài 16', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-24', tg: '≈ 10 phút' },
  /* Chương 5, 6, 7 (thêm 25/11/2026) */
  { id: 'cd-b17-t1', bai: '17', muc: 'baitap', ks: 'cd-b17-t1', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 17 · tiết 1', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b17-t2', bai: '17', muc: 'baitap', ks: 'cd-b17-t2', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 17 · tiết 2', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b17-t3', bai: '17', muc: 'baitap', ks: 'cd-b17-t3', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 17 · tiết 3', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b17-t4', bai: '17', muc: 'baitap', ks: 'cd-b17-t4', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 17 · tiết 4', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b17-t5', bai: '17', muc: 'baitap', ks: 'cd-b17-t5', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 17 · tiết 5', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b17-sau', bai: '17', muc: 'baitap', ks: 'cd-b17-sau', ten: '⏩ Sau tiết: 5 câu kiểm tra lại Bài 17', mo: 'Làm SAU giờ học. So với bài trước tiết để em thấy chỗ hiểu nhầm đã gỡ được chưa. Không lấy điểm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b18', bai: '18', muc: 'baitap', ks: 'cd-b18', ten: '🧭 Trước tiết: 8 câu chẩn đoán Bài 18', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '≈ 10 phút' },
  { id: 'cd-b19-t1', bai: '19', muc: 'baitap', ks: 'cd-b19-t1', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 19 · tiết 1', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b19-t2', bai: '19', muc: 'baitap', ks: 'cd-b19-t2', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 19 · tiết 2', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b19-t3', bai: '19', muc: 'baitap', ks: 'cd-b19-t3', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 19 · tiết 3', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b19-t4', bai: '19', muc: 'baitap', ks: 'cd-b19-t4', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 19 · tiết 4', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b19-sau', bai: '19', muc: 'baitap', ks: 'cd-b19-sau', ten: '⏩ Sau tiết: 5 câu kiểm tra lại Bài 19', mo: 'Làm SAU giờ học. So với bài trước tiết để em thấy chỗ hiểu nhầm đã gỡ được chưa. Không lấy điểm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b20', bai: '20', muc: 'baitap', ks: 'cd-b20', ten: '🧭 Trước tiết: 8 câu chẩn đoán Bài 20', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '≈ 10 phút' },
  { id: 'cd-b21-t1', bai: '21', muc: 'baitap', ks: 'cd-b21-t1', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 21 · tiết 1', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b21-t2', bai: '21', muc: 'baitap', ks: 'cd-b21-t2', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 21 · tiết 2', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b21-t3', bai: '21', muc: 'baitap', ks: 'cd-b21-t3', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 21 · tiết 3', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b21-sau', bai: '21', muc: 'baitap', ks: 'cd-b21-sau', ten: '⏩ Sau tiết: 5 câu kiểm tra lại Bài 21', mo: 'Làm SAU giờ học. So với bài trước tiết để em thấy chỗ hiểu nhầm đã gỡ được chưa. Không lấy điểm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b22-t1', bai: '22', muc: 'baitap', ks: 'cd-b22-t1', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 22 · tiết 1', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b22-t2', bai: '22', muc: 'baitap', ks: 'cd-b22-t2', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 22 · tiết 2', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b22-t3', bai: '22', muc: 'baitap', ks: 'cd-b22-t3', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 22 · tiết 3', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b22-t4', bai: '22', muc: 'baitap', ks: 'cd-b22-t4', ten: '🧭 Trước tiết: 5 câu chẩn đoán Bài 22 · tiết 4', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b22-sau', bai: '22', muc: 'baitap', ks: 'cd-b22-sau', ten: '⏩ Sau tiết: 5 câu kiểm tra lại Bài 22', mo: 'Làm SAU giờ học. So với bài trước tiết để em thấy chỗ hiểu nhầm đã gỡ được chưa. Không lấy điểm.', ngay: '2026-11-25', tg: '5–7 phút' },
  { id: 'cd-b23', bai: '23', muc: 'baitap', ks: 'cd-b23', ten: '🧭 Trước tiết: 8 câu chẩn đoán Bài 23', mo: 'Làm SAU khi học xong bài E-learning, TRƯỚC giờ lên lớp. Mỗi câu chọn đáp án rồi bấm «chắc chắn» hay «đoán». Không lấy điểm — để cô dạy đúng chỗ lớp còn hiểu nhầm.', ngay: '2026-11-25', tg: '≈ 10 phút' },

  /* ---------- BÀI TẬP ---------- */
  /* Luyện dạng (17/11/2026): trang luyện nằm ở kho GitHub (KHO_EL + luyen/), không tốn dung lượng Netlify; nguồn câu: 2026-11/Luyen-dang-Hoa-10-Bai-1-16/soan/ */
  { id: 'bai1-luyen-dang', bai: '1', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 1 + bài 15 phút', mo: '3 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Các loại hạt cấu tạo nên nguyên tử · Bài toán tổng số hạt p, n, e · Kích thước và khối lượng nguyên tử. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-17', tg: '30 câu + 15 phút' },
  { id: 'bai2-luyen-dang', bai: '2', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 2 + bài 15 phút', mo: '4 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Kí hiệu nguyên tử – xác định số hạt · Nguyên tố hoá học – đồng vị · Tính nguyên tử khối trung bình · Tính % đồng vị khi biết nguyên tử khối trung bình. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-17', tg: '40 câu + 15 phút' },
  { id: 'bai3-luyen-dang', bai: '3', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 3 + bài 15 phút', mo: '4 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Lớp, phân lớp, orbital và số electron tối đa · Viết cấu hình electron · Ô orbital – electron độc thân · Từ cấu hình electron suy ra tính chất và tìm nguyên tố. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-17', tg: '40 câu + 15 phút' },
  { id: 'bai4-luyen-dang', bai: '4', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 4 + bài 15 phút', mo: '3 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Số hạt trong ion và phân tử · Bài tập tổng hợp về đồng vị · Cấu hình electron của nguyên tử và ion. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-17', tg: '30 câu + 15 phút' },
  { id: 'bai5-luyen-dang', bai: '5', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 5 + bài 15 phút', mo: '4 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Nguyên tắc sắp xếp – ô, chu kì, nhóm · Từ cấu hình electron xác định vị trí · Từ vị trí suy ra cấu hình electron, số hiệu nguyên tử · Phân loại nguyên tố. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-17', tg: '40 câu + 15 phút' },
  { id: 'bai6-luyen-dang', bai: '6', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 6 + bài 15 phút', mo: '4 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Bán kính nguyên tử · Độ âm điện · Tính kim loại – tính phi kim · So sánh, sắp xếp tổng hợp. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-17', tg: '40 câu + 15 phút' },
  { id: 'bai7-luyen-dang', bai: '7', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 7 + bài 15 phút', mo: '3 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Công thức oxide cao nhất và hydroxide tương ứng · Tính acid – base của oxide và hydroxide · Xác định nguyên tố từ công thức oxide cao nhất, hydroxide. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-17', tg: '30 câu + 15 phút' },
  { id: 'bai8-luyen-dang', bai: '8', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 8 + bài 15 phút', mo: '3 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Định luật tuần hoàn · Từ vị trí suy ra cấu tạo và tính chất · So sánh tính chất với các nguyên tố lân cận. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-17', tg: '30 câu + 15 phút' },
  { id: 'bai9-luyen-dang', bai: '9', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 9 + bài 15 phút', mo: '3 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Xác định vị trí từ cấu hình nguyên tử, ion và dữ kiện số hiệu · Tổng hợp xu hướng biến đổi tính chất · Bài toán xác định nguyên tố. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-17', tg: '30 câu + 15 phút' },
  { id: 'bai10-luyen-dang', bai: '10', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 10 + bài 15 phút', mo: '3 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Liên kết hoá học và quy tắc octet · Nhường – nhận electron, ion tạo thành · Cấu hình khí hiếm, kí hiệu Lewis. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-17', tg: '30 câu + 15 phút' },
  { id: 'bai11-luyen-dang', bai: '11', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 11 + bài 15 phút', mo: '4 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Ion – sự tạo thành ion · Sự hình thành liên kết ion – nhận biết hợp chất ion · Tinh thể ion – tính chất của hợp chất ion · Công thức hợp chất ion – số hạt trong hợp chất ion. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-17', tg: '40 câu + 15 phút' },
  { id: 'bai12-luyen-dang', bai: '12', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 12 + bài 15 phút', mo: '4 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Liên kết đơn, đôi, ba – công thức Lewis · Phân loại liên kết theo hiệu độ âm điện · Liên kết σ, liên kết π, liên kết cho – nhận · Năng lượng liên kết. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-17', tg: '40 câu + 15 phút' },
  { id: 'bai13-luyen-dang', bai: '13', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 13 + bài 15 phút', mo: '3 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Bản chất và điều kiện tạo liên kết hydrogen · Ảnh hưởng của liên kết hydrogen đến tính chất vật lí · Tương tác van der Waals – so sánh nhiệt độ sôi. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-17', tg: '30 câu + 15 phút' },
  { id: 'bai14-luyen-dang', bai: '14', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 14 + bài 15 phút', mo: '3 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Xác định loại liên kết trong chất · Công thức cấu tạo – đếm liên kết σ, π và cặp electron · Liên kết và tính chất vật lí. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-17', tg: '30 câu + 15 phút' },
  { id: 'bai15-luyen-dang', bai: '15', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 15 + bài 15 phút', mo: '4 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Xác định số oxi hoá · Chất oxi hoá, chất khử – nhận biết phản ứng oxi hoá – khử · Lập phương trình bằng phương pháp thăng bằng electron · Bài toán bảo toàn electron. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-17', tg: '40 câu + 15 phút' },
  { id: 'bai16-luyen-dang', bai: '16', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 16 + bài 15 phút', mo: '3 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Số oxi hoá và vai trò của chất · Cân bằng và phân tích phương trình oxi hoá – khử · Bài toán tổng hợp và phản ứng oxi hoá – khử trong thực tiễn. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-17', tg: '30 câu + 15 phút' },
  { id: 'bai17-luyen-dang', bai: '17', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 17 + bài 15 phút', mo: '4 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Phản ứng toả nhiệt, thu nhiệt – phương trình nhiệt hoá học · Tính ΔrH theo nhiệt tạo thành · Tính ΔrH theo năng lượng liên kết · Tính nhiệt lượng theo lượng chất. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-19', tg: '40 câu + 15 phút' },
  { id: 'bai18-luyen-dang', bai: '18', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 18 + bài 15 phút', mo: '3 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Tính nhiệt tạo thành của một chất từ ΔrH của phản ứng · Độ bền của các dạng đơn chất – so sánh nhiệt toả ra của nhiên liệu · Bài toán thực tiễn: dịch truyền, bình gas, hiệu suất. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-19', tg: '30 câu + 15 phút' },
  { id: 'bai19-luyen-dang', bai: '19', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 19 + bài 15 phút', mo: "4 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Tính tốc độ trung bình của phản ứng · Định luật tác dụng khối lượng: v = k·C(A)ᵃ·C(B)ᵇ · Hệ số nhiệt độ Van't Hoff · Các yếu tố ảnh hưởng đến tốc độ phản ứng và ứng dụng. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.", ngay: '2026-11-19', tg: '40 câu + 15 phút' },
  { id: 'bai20-luyen-dang', bai: '20', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 20 + bài 15 phút', mo: "3 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Thay đổi một điều kiện – tốc độ tăng, giảm hay không đổi? · Đọc bảng số liệu, tính tốc độ trung bình và nhận xét · Hệ số Van't Hoff – tìm nhiệt độ, thời gian, γ. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.", ngay: '2026-11-19', tg: '30 câu + 15 phút' },
  { id: 'bai21-luyen-dang', bai: '21', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 21 + bài 15 phút', mo: '4 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Trạng thái tự nhiên – cấu tạo nguyên tử, phân tử – số oxi hoá · Tính chất vật lí của đơn chất halogen · Tính chất hoá học – viết phương trình, xác định vai trò · Bài toán về halogen. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-19', tg: '40 câu + 15 phút' },
  { id: 'bai22-luyen-dang', bai: '22', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 22 + bài 15 phút', mo: '4 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Hydrogen halide – cấu tạo, nhiệt độ sôi, tính acid · Tính chất hoá học của hydrochloric acid · Muối halide – nhận biết ion halide, tính khử của ion halide · Bài toán về hydrochloric acid và muối halide. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-19', tg: '40 câu + 15 phút' },
  { id: 'bai23-luyen-dang', bai: '23', muc: 'baitap', luyen: true, ten: 'Luyện dạng Bài 23 + bài 15 phút', mo: '3 dạng (mỗi dạng 10 câu, chọn xong thấy ngay đáp án và lời giải): Tổng hợp xu hướng biến đổi trong nhóm halogen · Nhận biết – điều chế – an toàn – ứng dụng · Bài toán tổng hợp chương 7. Cuối bài có bài luyện 15 phút chấm điểm, gửi cô.', ngay: '2026-11-19', tg: '30 câu + 15 phút' },
  /* Phiếu bài tập theo dạng thức đề tốt nghiệp (16/11/2026) — nguồn: Phieu-bai-tap-Hoa-10-Bai-1-16/phieu/…_HS.pdf.
     Bản trên Drive (thư mục «Web Hoa 10 - Clip va tai lieu») — sửa phiếu thì trên Drive dùng «Quản lý phiên bản» để giữ nguyên link. */
  { id: 'bai1-phieu-bai-tap', bai: '1', muc: 'baitap', ten: 'Phiếu bài tập Bài 1 — Thành phần của nguyên tử (PDF)', mo: 'Tóm tắt lý thuyết + 30 câu nhiều lựa chọn, 10 câu đúng sai, 10 câu trả lời ngắn, trình bày như đề thi tốt nghiệp. In ra hoặc làm vào vở.', drive: 'https://drive.google.com/file/d/1p8G_EBdV_3-egaivZ1tU18oLW6P-3yA3/view', nguon: V11 + 'Phieu-bai-tap-Hoa-10-Bai-1-16/phieu/Phieu-bai-tap-Bai-01-Hoa-10_HS.pdf', ngay: '2026-11-16', tg: '50 câu' },
  { id: 'bai2-phieu-bai-tap', bai: '2', muc: 'baitap', ten: 'Phiếu bài tập Bài 2 — Nguyên tố hoá học (PDF)', mo: 'Tóm tắt lý thuyết + 30 câu nhiều lựa chọn, 10 câu đúng sai, 10 câu trả lời ngắn, trình bày như đề thi tốt nghiệp. In ra hoặc làm vào vở.', drive: 'https://drive.google.com/file/d/1zYV0Ut4ubIIqnNIfYx_RP4ywMZAI5shE/view', nguon: V11 + 'Phieu-bai-tap-Hoa-10-Bai-1-16/phieu/Phieu-bai-tap-Bai-02-Hoa-10_HS.pdf', ngay: '2026-11-16', tg: '50 câu' },
  { id: 'bai5-phieu-bai-tap', bai: '5', muc: 'baitap', ten: 'Phiếu bài tập Bài 5 — Cấu tạo bảng tuần hoàn (PDF)', mo: 'Tóm tắt lý thuyết + 30 câu nhiều lựa chọn, 10 câu đúng sai, 10 câu trả lời ngắn, trình bày như đề thi tốt nghiệp. In ra hoặc làm vào vở.', drive: 'https://drive.google.com/file/d/1aRClboYQBNIX7L8aUd4JTk-H7xWteiuc/view', nguon: V11 + 'Phieu-bai-tap-Hoa-10-Bai-1-16/phieu/Phieu-bai-tap-Bai-05-Hoa-10_HS.pdf', ngay: '2026-11-16', tg: '50 câu' },
  { id: 'bai10-phieu-bai-tap', bai: '10', muc: 'baitap', ten: 'Phiếu bài tập Bài 10 — Quy tắc octet (PDF)', mo: 'Tóm tắt lý thuyết + 30 câu nhiều lựa chọn, 10 câu đúng sai, 10 câu trả lời ngắn, trình bày như đề thi tốt nghiệp. In ra hoặc làm vào vở.', drive: 'https://drive.google.com/file/d/1VgMeyxDw2rdm_3wYNjfphLK2PZKA0zNP/view', nguon: V11 + 'Phieu-bai-tap-Hoa-10-Bai-1-16/phieu/Phieu-bai-tap-Bai-10-Hoa-10_HS.pdf', ngay: '2026-11-16', tg: '50 câu' },
  { id: 'bai11-phieu-bai-tap', bai: '11', muc: 'baitap', ten: 'Phiếu bài tập Bài 11 — Liên kết ion (PDF)', mo: 'Tóm tắt lý thuyết + 30 câu nhiều lựa chọn, 10 câu đúng sai, 10 câu trả lời ngắn, trình bày như đề thi tốt nghiệp. In ra hoặc làm vào vở.', drive: 'https://drive.google.com/file/d/12gpbkrxg0w1NU22C0xGNihyYiDp2MXrg/view', nguon: V11 + 'Phieu-bai-tap-Hoa-10-Bai-1-16/phieu/Phieu-bai-tap-Bai-11-Hoa-10_HS.pdf', ngay: '2026-11-16', tg: '50 câu' },
  { id: 'bai12-phieu-bai-tap', bai: '12', muc: 'baitap', ten: 'Phiếu bài tập Bài 12 — Liên kết cộng hoá trị (PDF)', mo: 'Tóm tắt lý thuyết + 30 câu nhiều lựa chọn, 10 câu đúng sai, 10 câu trả lời ngắn, trình bày như đề thi tốt nghiệp. In ra hoặc làm vào vở.', drive: 'https://drive.google.com/file/d/1ol6nYesCm4ymsE2coNfTeFRYpUNtgtWG/view', nguon: V11 + 'Phieu-bai-tap-Hoa-10-Bai-1-16/phieu/Phieu-bai-tap-Bai-12-Hoa-10_HS.pdf', ngay: '2026-11-16', tg: '50 câu' },
  { id: 'bai13-phieu-bai-tap', bai: '13', muc: 'baitap', ten: 'Phiếu bài tập Bài 13 — Liên kết hydrogen và tương tác van der Waals (PDF)', mo: 'Tóm tắt lý thuyết + 30 câu nhiều lựa chọn, 10 câu đúng sai, 10 câu trả lời ngắn, trình bày như đề thi tốt nghiệp. In ra hoặc làm vào vở.', drive: 'https://drive.google.com/file/d/1WqRCGi11evlT42CwTpyUt4TPM1QsGgpn/view', nguon: V11 + 'Phieu-bai-tap-Hoa-10-Bai-1-16/phieu/Phieu-bai-tap-Bai-13-Hoa-10_HS.pdf', ngay: '2026-11-16', tg: '50 câu' },
  { id: 'bai14-phieu-bai-tap', bai: '14', muc: 'baitap', ten: 'Phiếu bài tập Bài 14 — Ôn tập Chương 3 (PDF)', mo: 'Tóm tắt lý thuyết + 30 câu nhiều lựa chọn, 10 câu đúng sai, 10 câu trả lời ngắn, trình bày như đề thi tốt nghiệp. In ra hoặc làm vào vở.', drive: 'https://drive.google.com/file/d/1Lsrh7rvXAcF2BB8yF3dqwQf0Of7JOZjE/view', nguon: V11 + 'Phieu-bai-tap-Hoa-10-Bai-1-16/phieu/Phieu-bai-tap-Bai-14-Hoa-10_HS.pdf', ngay: '2026-11-16', tg: '50 câu' },
  { id: 'bai15-phieu-bai-tap', bai: '15', muc: 'baitap', ten: 'Phiếu bài tập Bài 15 — Phản ứng oxi hoá – khử (PDF)', mo: 'Tóm tắt lý thuyết + 30 câu nhiều lựa chọn, 10 câu đúng sai, 10 câu trả lời ngắn, trình bày như đề thi tốt nghiệp. In ra hoặc làm vào vở.', drive: 'https://drive.google.com/file/d/1Au7u3oWJWNN-l-VqkyZCCKESuFpu1TuL/view', nguon: V11 + 'Phieu-bai-tap-Hoa-10-Bai-1-16/phieu/Phieu-bai-tap-Bai-15-Hoa-10_HS.pdf', ngay: '2026-11-16', tg: '50 câu' },
  { id: 'bai16-phieu-bai-tap', bai: '16', muc: 'baitap', ten: 'Phiếu bài tập Bài 16 — Ôn tập Chương 4 (PDF)', mo: 'Tóm tắt lý thuyết + 30 câu nhiều lựa chọn, 10 câu đúng sai, 10 câu trả lời ngắn, trình bày như đề thi tốt nghiệp. In ra hoặc làm vào vở.', drive: 'https://drive.google.com/file/d/13u3Ttcj3SkOH3mngJx-pNnP9mKskNrGU/view', nguon: V11 + 'Phieu-bai-tap-Hoa-10-Bai-1-16/phieu/Phieu-bai-tap-Bai-16-Hoa-10_HS.pdf', ngay: '2026-11-16', tg: '50 câu' },
  { id: 'bai17-phieu-bai-tap', bai: '17', muc: 'baitap', ten: 'Phiếu bài tập Bài 17 — Biến thiên enthalpy trong các phản ứng hoá học (PDF)', mo: 'Tóm tắt lý thuyết + 30 câu nhiều lựa chọn, 10 câu đúng sai, 10 câu trả lời ngắn, trình bày như đề thi tốt nghiệp. In ra hoặc làm vào vở.', drive: 'https://drive.google.com/file/d/1zr6Yta1NMOgc8OtOWVbz183sD100yUqy/view', nguon: V11 + 'Phieu-bai-tap-Hoa-10-Bai-17-23/phieu/Phieu-bai-tap-Bai-17-Hoa-10_HS.pdf', ngay: '2026-12-02', tg: '50 câu' },
  { id: 'bai18-phieu-bai-tap', bai: '18', muc: 'baitap', ten: 'Phiếu bài tập Bài 18 — Ôn tập Chương 5 (PDF)', mo: 'Tóm tắt lý thuyết + 30 câu nhiều lựa chọn, 10 câu đúng sai, 10 câu trả lời ngắn, trình bày như đề thi tốt nghiệp. In ra hoặc làm vào vở.', drive: 'https://drive.google.com/file/d/1OqGUGuqQvQHQ5b0tYZBJjoZjQGMK_Ky6/view', nguon: V11 + 'Phieu-bai-tap-Hoa-10-Bai-17-23/phieu/Phieu-bai-tap-Bai-18-Hoa-10_HS.pdf', ngay: '2026-12-02', tg: '50 câu' },
  { id: 'bai19-phieu-bai-tap', bai: '19', muc: 'baitap', ten: 'Phiếu bài tập Bài 19 — Tốc độ phản ứng (PDF)', mo: 'Tóm tắt lý thuyết + 30 câu nhiều lựa chọn, 10 câu đúng sai, 10 câu trả lời ngắn, trình bày như đề thi tốt nghiệp. In ra hoặc làm vào vở.', drive: 'https://drive.google.com/file/d/1JMssLFM3Hu2QM8iDxvmHK8M3-KR4U1I7/view', nguon: V11 + 'Phieu-bai-tap-Hoa-10-Bai-17-23/phieu/Phieu-bai-tap-Bai-19-Hoa-10_HS.pdf', ngay: '2026-12-02', tg: '50 câu' },
  { id: 'bai20-phieu-bai-tap', bai: '20', muc: 'baitap', ten: 'Phiếu bài tập Bài 20 — Ôn tập Chương 6 (PDF)', mo: 'Tóm tắt lý thuyết + 30 câu nhiều lựa chọn, 10 câu đúng sai, 10 câu trả lời ngắn, trình bày như đề thi tốt nghiệp. In ra hoặc làm vào vở.', drive: 'https://drive.google.com/file/d/13onHf0TvonuOkHriRay6CkBvj5UlmK-d/view', nguon: V11 + 'Phieu-bai-tap-Hoa-10-Bai-17-23/phieu/Phieu-bai-tap-Bai-20-Hoa-10_HS.pdf', ngay: '2026-12-02', tg: '50 câu' },
  { id: 'bai21-phieu-bai-tap', bai: '21', muc: 'baitap', ten: 'Phiếu bài tập Bài 21 — Nhóm halogen (PDF)', mo: 'Tóm tắt lý thuyết + 30 câu nhiều lựa chọn, 10 câu đúng sai, 10 câu trả lời ngắn, trình bày như đề thi tốt nghiệp. In ra hoặc làm vào vở.', drive: 'https://drive.google.com/file/d/1WC4VPZr9eUr3XVja3vvKpvhzFAJGJk9l/view', nguon: V11 + 'Phieu-bai-tap-Hoa-10-Bai-17-23/phieu/Phieu-bai-tap-Bai-21-Hoa-10_HS.pdf', ngay: '2026-12-02', tg: '50 câu' },
  { id: 'bai22-phieu-bai-tap', bai: '22', muc: 'baitap', ten: 'Phiếu bài tập Bài 22 — Hydrogen halide. Muối halide (PDF)', mo: 'Tóm tắt lý thuyết + 30 câu nhiều lựa chọn, 10 câu đúng sai, 10 câu trả lời ngắn, trình bày như đề thi tốt nghiệp. In ra hoặc làm vào vở.', drive: 'https://drive.google.com/file/d/1EnywOVH1MvHASCrZanCKamiojs1WSkan/view', nguon: V11 + 'Phieu-bai-tap-Hoa-10-Bai-17-23/phieu/Phieu-bai-tap-Bai-22-Hoa-10_HS.pdf', ngay: '2026-12-02', tg: '50 câu' },
  { id: 'bai23-phieu-bai-tap', bai: '23', muc: 'baitap', ten: 'Phiếu bài tập Bài 23 — Ôn tập Chương 7 (PDF)', mo: 'Tóm tắt lý thuyết + 30 câu nhiều lựa chọn, 10 câu đúng sai, 10 câu trả lời ngắn, trình bày như đề thi tốt nghiệp. In ra hoặc làm vào vở.', drive: 'https://drive.google.com/file/d/1R07voNU9Fa1nfQe5JZxzOUmkNVW-X72I/view', nguon: V11 + 'Phieu-bai-tap-Hoa-10-Bai-17-23/phieu/Phieu-bai-tap-Bai-23-Hoa-10_HS.pdf', ngay: '2026-12-02', tg: '50 câu' },
  { id: 'bai3-bai-tap-ve-nha', bai: '3', muc: 'baitap', ten: 'Bài tập về nhà — Bài 3', mo: '12 câu như phiếu giấy: cấu hình electron, ô orbital, kim loại/phi kim. Máy chấm từng ý, có lời giải.', nguon: WEB_CU + 'bai3-bai-tap-ve-nha.html', ngay: '2026-10-08', tg: '≈ 45 phút' },
  { id: 'bai3-50-cau-trac-nghiem', bai: '3', muc: 'baitap', ten: '50 câu trắc nghiệm chọn lọc — Bài 3', mo: '30 câu nhiều lựa chọn · 8 đúng/sai · 12 trả lời ngắn. Máy chấm, có lời giải.', nguon: WEB_CU + 'bai3-50-cau-trac-nghiem.html', ngay: '2026-10-08', tg: '≈ 60 phút' },
  { id: 'bai4-phieu-luyen-tap', bai: '4', muc: 'baitap', ten: 'Phiếu luyện tập — Ôn tập chương 1', mo: '8 câu: xếp electron, ô orbital, trả lời ngắn. Chỉ lỗi hay gặp, luyện lại câu sai.', nguon: WEB_CU + 'bai4-phieu-luyen-tap.html', ngay: '2026-10-07', tg: '≈ 15 phút' },
  { id: 'de-luyen-tap-chuong-1', bai: '4', muc: 'baitap', ten: 'Đề luyện tập Chương 1 (dạng đề mới)', mo: '8 nhiều lựa chọn · 2 đúng/sai · 4 trả lời ngắn. Máy chấm, có lời giải.', nguon: WEB_CU + 'de-luyen-tap-chuong-1.html', ngay: '2026-10-07', tg: '25 phút' },
  { id: 'bai6-phieu-on-tap', bai: '6', muc: 'baitap', ten: 'Phiếu ôn tập Bài 6 (PDF)', mo: 'Phiếu in cho học sinh: xu hướng biến đổi bán kính, độ âm điện, tính kim loại – phi kim.', drive: 'https://drive.google.com/file/d/1C-Rf_wGaGfBkHsygnfCiP0SM0iYXdPpT/view', nguon: V11 + 'Phieu-on-tap-Bai-6-Hoa-10/Phieu-on-tap-Bai-6-Hoa-10_HS.pdf', ngay: '2026-11-03' },
  { id: 'bai7-phieu-on-tap', bai: '7', muc: 'baitap', ten: 'Phiếu ôn tập Bài 7 (PDF)', mo: 'Phiếu in: oxide và hydroxide cao nhất trong một chu kì.', drive: 'https://drive.google.com/file/d/1vIQyVyIuVo6T2K07ec3C-aW5mEk8QTfP/view', nguon: V11 + 'Phieu-on-tap-Bai-7-Hoa-10/Phieu-on-tap-Bai-7-Hoa-10_HS.pdf', ngay: '2026-11-04' },
  { id: 'bai8-phieu-on-tap', bai: '8', muc: 'baitap', ten: 'Phiếu ôn tập Bài 8 (PDF)', mo: 'Phiếu in: định luật tuần hoàn, ý nghĩa bảng tuần hoàn.', drive: 'https://drive.google.com/file/d/1ogyr2BS9__ltsGmawjSzb7_kdL8JqgIt/view', nguon: V11 + 'Phieu-on-tap-Bai-8-Hoa-10/Phieu-on-tap-Bai-8-Hoa-10_HS.pdf', ngay: '2026-11-05' },
  { id: 'bai9-phieu-on-tap', bai: '9', muc: 'baitap', ten: 'Phiếu ôn tập Bài 9 (PDF)', mo: 'Phiếu in: ôn tập chương 2.', drive: 'https://drive.google.com/file/d/1HCfJn8ZSZ8TgXut_S2_BJi-0PGVpoRms/view', nguon: V11 + 'Phieu-on-tap-Bai-9-Hoa-10/Phieu-on-tap-Bai-9-Hoa-10_HS.pdf', ngay: '2026-11-06' },

  /* ---------- MÔ PHỎNG (21/11/2026): mỗi bài 2–5 mô phỏng (thí nghiệm ảo, mô hình động) cho HS tự khám phá, không gửi điểm.
     Trang ở KHO_EL + mophong/index.html?bai=N, mã ở nguon/mophong/bai/bNN.js. 8 mô phỏng cũ (bài giảng trên lớp) đã gỡ theo yêu cầu cô. ---------- */
  { id: 'bai1-mo-phong', bai: '1', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 1 — 3 mô phỏng', mo: 'Ống tia âm cực của Thomson · Bắn phá lá vàng của Rutherford · Nguyên tử nhỏ cỡ nào, nặng ở đâu. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-11-21', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai2-mo-phong', bai: '2', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 2 — 2 mô phỏng', mo: 'Lắp nguyên tử – kí hiệu – đồng vị · Máy phổ khối lượng và nguyên tử khối trung bình. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-11-21', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai3-mo-phong', bai: '3', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 3 — 3 mô phỏng', mo: 'Từ quỹ đạo đến đám mây electron · Orbital s, p xoay 3D · Xếp electron vào ô orbital (máy báo lỗi Pauli, Hund). Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-11-21', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai4-mo-phong', bai: '4', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 4 — 2 mô phỏng', mo: 'Soi một nguyên tử – ion · Bài toán tổng số hạt nhìn bằng thanh hạt. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-11-21', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai5-mo-phong', bai: '5', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 5 — 2 mô phỏng', mo: 'Bảng tuần hoàn tương tác (ô, chu kì, nhóm, khối) · Xây bảng tuần hoàn từ Z = 1 đến 36. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-11-21', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai6-mo-phong', bai: '6', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 6 — 3 mô phỏng', mo: 'Bản đồ xu hướng bán kính – độ âm điện – tính kim loại · Thí nghiệm ảo Na, Mg với nước · Nước chlorine với KI. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-11-21', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai7-mo-phong', bai: '7', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 7 — 3 mô phỏng', mo: 'Thí nghiệm ảo Na₂O, MgO, P₂O₅ với nước + quỳ tím · Na₂CO₃ nhỏ vào HNO₃ · Thang acid – base chu kì 2, 3. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-11-21', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai8-mo-phong', bai: '8', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 8 — 2 mô phỏng', mo: 'Vẽ đồ thị tính chất theo Z · Máy suy luận từ vị trí ra tính chất. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-11-21', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai9-mo-phong', bai: '9', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 9 — 2 mô phỏng', mo: 'So sánh hai nguyên tố qua nguyên tố “cầu nối” · Hai chiều vị trí ⇄ cấu hình electron. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-11-21', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai10-mo-phong', bai: '10', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 10 — 2 mô phỏng', mo: 'Nhường hay nhận electron để giống khí hiếm · Góp chung hay cho – nhận: Cl₂, H₂O, NaF. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-11-21', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai11-mo-phong', bai: '11', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 11 — 4 mô phỏng', mo: 'Electron đi đâu khi tạo liên kết ion · Tinh thể NaCl 3D · Thử tính dẫn điện · Vì sao tinh thể ion giòn. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-11-21', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai12-mo-phong', bai: '12', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 12 — 5 mô phỏng', mo: 'Công thức electron – Lewis – cấu tạo · Kéo co electron (Δχ) · Xen phủ σ, π · Phân tử 3D · Năng lượng liên kết. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-11-21', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai13-mo-phong', bai: '13', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 13 — 4 mô phỏng', mo: 'Liên kết hydrogen động · Đun nóng: chất nào sôi trước · Nước đá nổi · Lưỡng cực tạm thời van der Waals. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-11-21', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai14-mo-phong', bai: '14', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 14 — 2 mô phỏng', mo: 'Thám tử liên kết (thử tính chất, đoán loại liên kết) · Máy tổng hợp: hai nguyên tố → loại liên kết. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-11-21', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai15-mo-phong', bai: '15', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 15 — 3 mô phỏng', mo: 'Số oxi hoá bằng cách “dồn” electron · Đinh sắt vào CuSO₄, H₂SO₄ loãng · Cân thăng bằng electron. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-11-21', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai16-mo-phong', bai: '16', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 16 — 3 mô phỏng', mo: 'Đinh sắt bị gỉ khi nào · Lò cao luyện gang · Sấm sét làm đạm cho lúa, sản xuất H₂SO₄. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-11-21', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai17-mo-phong', bai: '17', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 17 — 4 mô phỏng', mo: 'Thí nghiệm ảo toả nhiệt – thu nhiệt (nhiệt kế + đồ thị) · Sơ đồ enthalpy và phương trình nhiệt hoá học · Cầu thang nhiệt tạo thành · Phá vỡ – hình thành liên kết. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-12-02', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai18-mo-phong', bai: '18', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 18 — 4 mô phỏng', mo: 'Cuộc thi đun nước bằng các nhiên liệu · Kéo mức năng lượng: P đỏ – P trắng, kim cương – graphite · Tìm nhiệt tạo thành của CO, CH₄ · Bình gas dùng được mấy ngày. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-12-02', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai19-mo-phong', bai: '19', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 19 — 6 mô phỏng', mo: 'Tốc độ trung bình (H₂O₂) · Chữ X biến mất (nồng độ) · Va chạm hiệu quả nhìn vi mô · Mg với nước nóng (nhiệt độ) · Đá vôi đập nhỏ (bề mặt) · Xúc tác MnO₂ và năng lượng hoạt hoá. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-12-02', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai20-mo-phong', bai: '20', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 20 — 4 mô phỏng', mo: "Kẽm – sulfuric acid: thay đổi một điều kiện · Cầu thang Van't Hoff và chuối chín · Tốc độ tính theo chất nào cũng như nhau · Tự vẽ đồ thị thể tích O₂. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.", ngay: '2026-12-02', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai21-mo-phong', bai: '21', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 21 — 8 mô phỏng', mo: 'Bốn halogen ở các nhiệt độ · Nguyên tử halogen, số oxi hoá của Cl · Na, Fe cháy trong Cl₂ · Halogen + hydrogen · Chlorine ẩm tẩy màu · Halogen đẩy nhau khỏi muối · Lắp bộ điều chế Cl₂ · Điện phân dung dịch NaCl. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-12-02', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai22-mo-phong', bai: '22', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 22 — 7 mô phỏng', mo: 'Vì sao HF sôi cao bất thường · Acid mạnh, acid yếu · 10 thí nghiệm với HCl · Khắc chữ lên thuỷ tinh bằng HF · Nhận biết ion halide bằng AgNO₃ · NaX rắn + H₂SO₄ đặc · Muối ăn: ruộng muối, kết tinh lại, nước muối sinh lí. Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-12-02', tg: '≈ 5 phút/mô phỏng' },
  { id: 'bai23-mo-phong', bai: '23', muc: 'mophong', mp: true, ten: 'Mô phỏng Bài 23 — 3 mô phỏng', mo: 'Đoán xu hướng cả nhóm halogen · Thám tử năm lọ mất nhãn · Bài toán hai muối halide (câu 6 SGK). Chạm, kéo, xoay để tự khám phá; mỗi mô phỏng có kết luận và câu hỏi nhanh.', ngay: '2026-12-02', tg: '≈ 5 phút/mô phỏng' },

  /* ---------- TRÒ CHƠI (21/11/2026): mỗi bài 3 trò HS tự chơi trên điện thoại, không gửi điểm. Trang ở KHO_EL + choi/,
     dữ liệu soạn ở 2026-11/Tro-choi-Hoa-10-Bai-1-16/soan/ (python -X utf8 dung.py). 10 trò chơi nhóm/đối kháng cũ đã gỡ theo yêu cầu cô. ---------- */
  { id: 'bai1-tro-choi', bai: '1', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 1 — 3 trò tự luyện', mo: 'Xưởng lắp nguyên tử · Đỉnh cao Hoá học · Đúng hay sai 60 giây. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-11-21', tg: '≈ 5 phút/trò' },
  { id: 'bai2-tro-choi', bai: '2', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 2 — 3 trò tự luyện', mo: 'Ai về nhà nấy · Phi thuyền đồng vị · Ô chữ nguyên tố. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-11-21', tg: '≈ 5 phút/trò' },
  { id: 'bai3-tro-choi', bai: '3', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 3 — 3 trò tự luyện', mo: 'Điền electron vào ô orbital · Xếp hàng electron · Đúng hay sai. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-11-21', tg: '≈ 5 phút/trò' },
  { id: 'bai4-tro-choi', bai: '4', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 4 — 3 trò tự luyện', mo: 'Xưởng nguyên tử & ion · Phi thuyền ôn chương 1 · Ô chữ chương 1. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-11-21', tg: '≈ 5 phút/trò' },
  { id: 'bai5-tro-choi', bai: '5', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 5 — 3 trò tự luyện', mo: 'Truy tìm ô nguyên tố · Đỉnh cao Hoá học · Đúng hay sai. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-11-21', tg: '≈ 5 phút/trò' },
  { id: 'bai6-tro-choi', bai: '6', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 6 — 3 trò tự luyện', mo: 'Xếp hàng xu hướng · Tăng hay giảm? · Phi thuyền xu hướng. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-11-21', tg: '≈ 5 phút/trò' },
  { id: 'bai7-tro-choi', bai: '7', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 7 — 3 trò tự luyện', mo: 'Base hay acid? · Đỉnh cao Hoá học · Thang acid – base. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-11-21', tg: '≈ 5 phút/trò' },
  { id: 'bai8-tro-choi', bai: '8', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 8 — 3 trò tự luyện', mo: 'Thám tử tính chất · Phi thuyền định luật tuần hoàn · Đúng hay sai. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-11-21', tg: '≈ 5 phút/trò' },
  { id: 'bai9-tro-choi', bai: '9', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 9 — 3 trò tự luyện', mo: 'Kim loại, phi kim hay khí hiếm? · Xếp hàng ôn chương 2 · Ô chữ chương 2. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-11-21', tg: '≈ 5 phút/trò' },
  { id: 'bai10-tro-choi', bai: '10', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 10 — 3 trò tự luyện', mo: 'Lò octet · Đỉnh cao Hoá học · Đúng hay sai. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-11-21', tg: '≈ 5 phút/trò' },
  { id: 'bai11-tro-choi', bai: '11', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 11 — 3 trò tự luyện', mo: 'Ghép ion trung hoà · Săn hợp chất ion · Phi thuyền tinh thể ion. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-11-21', tg: '≈ 5 phút/trò' },
  { id: 'bai12-tro-choi', bai: '12', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 12 — 3 trò tự luyện', mo: 'Phân loại liên kết theo Δχ · Đỉnh cao Hoá học · Thang độ bền – độ phân cực. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-11-21', tg: '≈ 5 phút/trò' },
  { id: 'bai13-tro-choi', bai: '13', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 13 — 3 trò tự luyện', mo: 'Thợ săn liên kết hydrogen · Đường đua nhiệt độ sôi · Đúng hay sai. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-11-21', tg: '≈ 5 phút/trò' },
  { id: 'bai14-tro-choi', bai: '14', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 14 — 3 trò tự luyện', mo: 'Ô chữ liên kết hoá học · Phi thuyền ôn chương 3 · Đúng hay sai. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-11-21', tg: '≈ 5 phút/trò' },
  { id: 'bai15-tro-choi', bai: '15', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 15 — 3 trò tự luyện', mo: 'Thợ săn số oxi hoá · Cân bằng electron · Oxi hoá hay khử? Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-11-21', tg: '≈ 5 phút/trò' },
  { id: 'bai16-tro-choi', bai: '16', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 16 — 3 trò tự luyện', mo: 'Thử thách cân bằng · Ô chữ oxi hoá – khử · Phi thuyền ôn chương 4. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-11-21', tg: '≈ 5 phút/trò' },
  { id: 'bai17-tro-choi', bai: '17', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 17 — 3 trò tự luyện', mo: 'Cỗ máy enthalpy · Toả nhiệt hay thu nhiệt? · Đỉnh cao Hoá học. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-12-01', tg: '≈ 5 phút/trò' },
  { id: 'bai18-tro-choi', bai: '18', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 18 — 3 trò tự luyện', mo: 'Cỗ máy enthalpy – thử thách · Ô chữ năng lượng · Phi thuyền ôn chương 5. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-12-01', tg: '≈ 5 phút/trò' },
  { id: 'bai19-tro-choi', bai: '19', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 19 — 3 trò tự luyện', mo: 'Núm điều khiển phản ứng · Nhanh hơn hay chậm hơn? · Đúng hay sai – tốc độ. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-12-01', tg: '≈ 5 phút/trò' },
  { id: 'bai20-tro-choi', bai: '20', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 20 — 3 trò tự luyện', mo: 'Đường đua tốc độ · Ô chữ tốc độ · Phi thuyền ôn chương 6. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-12-01', tg: '≈ 5 phút/trò' },
  { id: 'bai21-tro-choi', bai: '21', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 21 — 3 trò tự luyện', mo: 'Đường đua halogen · Lò phản ứng halogen · Đỉnh cao Hoá học. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-12-01', tg: '≈ 5 phút/trò' },
  { id: 'bai22-tro-choi', bai: '22', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 22 — 3 trò tự luyện', mo: 'Thám tử ống nghiệm · HCl gặp chất nào? · Phi thuyền hydrogen halide. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-12-01', tg: '≈ 5 phút/trò' },
  { id: 'bai23-tro-choi', bai: '23', muc: 'trochoi', choi: true, ten: 'Trò chơi Bài 23 — 3 trò tự luyện', mo: 'Cân bằng phản ứng halogen · Ô chữ halogen · Đúng hay sai – chương 7. Chơi trên điện thoại, mỗi trò 3 sao, chơi lại bao nhiêu lần cũng được.', ngay: '2026-12-01', tg: '≈ 5 phút/trò' },

  /* ---------- POSTER & TÀI LIỆU ---------- */
  { id: 'bang-tuan-hoan-bo-tui', bai: '5', muc: 'tailieu', ten: 'Bảng tuần hoàn bỏ túi (PDF)', mo: 'In ra kẹp vở: kí hiệu, Z, nguyên tử khối, độ âm điện.', drive: 'https://drive.google.com/file/d/1xPC7nK7MsCkYh_dAwVHsNf5uyQpmQDe5/view', nguon: V11 + 'Bang tuan hoan bo tui - Hoa 10 - co Thoi.pdf', ngay: '2026-11-02' },
  { id: 'poster-tom-tat-bai-1-9', bai: '9', muc: 'tailieu', ten: 'Poster tóm tắt kiến thức Bài 1–9 (PDF)', mo: 'Một trang A3: kiến thức trọng tâm từng bài chương 1, 2.', drive: 'https://drive.google.com/file/d/1sFhgu2R6c9yMmKkZQwXPS15-fEOPs644/view', nguon: V11 + 'Poster-Hoa-10-Bai-1-9/Poster 1 - Tom tat kien thuc Bai 1-9 Hoa 10.pdf', ngay: '2026-11-07' },
  { id: 'poster-phan-dang-bai-1-9', bai: '9', muc: 'tailieu', ten: 'Poster phân dạng bài tập Bài 1–9 (PDF)', mo: '10 dạng bài, mỗi dạng: cách làm – 2 ví dụ có lời giải – lỗi hay gặp.', drive: 'https://drive.google.com/file/d/1hMUgJ30SBzHbjp9rb3hYW_YwOeCNEquz/view', nguon: V11 + 'Poster-Hoa-10-Bai-1-9/Poster 2 - Phan dang bai tap Bai 1-9 Hoa 10.pdf', ngay: '2026-11-07' },

  /* ---------- CLIP (dán link Drive/YouTube/TikTok vào video:'') ---------- */
  { id: 'clip-bai1-tom-tat', bai: '1', muc: 'clip', ten: 'Thành phần của nguyên tử — tóm tắt', video: 'https://drive.google.com/file/d/1uJhZXBwJ8szusZw1oyhCP6NG6clusEO6/view', nguon: V10 + 'Video TikTok - Hoá 10 Bài 1 Thành phần của nguyên tử.mp4', ngay: '2026-10-05' },
  { id: 'clip-bai2-tom-tat', bai: '2', muc: 'clip', ten: 'Nguyên tố hoá học — tóm tắt', video: 'https://drive.google.com/file/d/1eaPAsfbWS_3OCWDg5NU2DOzHoWT-abZN/view', nguon: V10 + 'Video TikTok - Hoá 10 Bài 2 Nguyên tố hoá học.mp4', ngay: '2026-10-06' },
  { id: 'clip-bai2-bin', bai: '2', muc: 'clip', ten: 'Bài 2 trong 2 phút cùng Bin', video: 'https://drive.google.com/file/d/1Ylejer1ZHXT7QNhZyH3Sdm2YYZihIUAR/view', nguon: V10 + 'Video TikTok - Hoa 10 Bai 2 Tom tat 2 phut - ban Bin.mp4', ngay: '2026-10-10' },
  { id: 'clip-bai3-bin', bai: '3', muc: 'clip', ten: 'Bài 3 trong 2 phút cùng Bin', video: 'https://drive.google.com/file/d/1WUIFm1NtzXNWp9Lh4GQFE7UdiqKbtDXK/view', nguon: V10 + 'Video TikTok - Hoa 10 Bai 3 Tom tat 2 phut - ban Bin.mp4', ngay: '2026-10-10' },
  { id: 'clip-bai3-luyen-cau-hinh', bai: '3', muc: 'clip', ten: 'Luyện cấu hình electron', video: 'https://drive.google.com/file/d/1yJSj6ntJP9pyDkBDXyfM16brFD4mlLZn/view', nguon: V10 + 'TikTok - Luyen cau hinh electron Hoa 10.mp4', ngay: '2026-10-09' },
  { id: 'clip-gk1-lo-trinh', bai: '4', muc: 'clip', ten: 'Ôn giữa kì I cùng Bin — Lộ trình 7 ngày', video: 'https://drive.google.com/file/d/1wfl9a9_mvS16aumjG1hlp-y8ohaz-Ev4/view', nguon: V10 + 'Video TikTok - On giua ki cung Bin (Hoa 10)/Video 0 - Lo trinh on 7 ngay - ban Bin.mp4', ngay: '2026-10-28' },
  { id: 'clip-gk1-dang1', bai: '4', muc: 'clip', ten: 'Ôn giữa kì I — Dạng 1: Đếm số hạt', video: 'https://drive.google.com/file/d/10eXye_kS5cPrRM2j2K14CYAdoxBexgEO/view', nguon: V10 + 'Video TikTok - On giua ki cung Bin (Hoa 10)/Video 1 - Dang 1 Dem so hat tu ki hieu - ban Bin.mp4', ngay: '2026-10-28' },
  { id: 'clip-gk1-dang2', bai: '4', muc: 'clip', ten: 'Ôn giữa kì I — Dạng 2: Tổng số hạt', video: 'https://drive.google.com/file/d/1CZNNAmAS6bBcb5sEuaObGcIIcrJtK6_d/view', nguon: V10 + 'Video TikTok - On giua ki cung Bin (Hoa 10)/Video 2 - Dang 2 Bai toan tong so hat - ban Bin.mp4', ngay: '2026-10-28' },
  { id: 'clip-gk1-dang3', bai: '4', muc: 'clip', ten: 'Ôn giữa kì I — Dạng 3: Nguyên tử khối trung bình', video: 'https://drive.google.com/file/d/1YLSb2UCFxaVkLY3XqlIgQr-qq8l0MfHg/view', nguon: V10 + 'Video TikTok - On giua ki cung Bin (Hoa 10)/Video 3 - Dang 3 Nguyen tu khoi trung binh - ban Bin.mp4', ngay: '2026-10-28' },
  { id: 'clip-gk1-dang4', bai: '4', muc: 'clip', ten: 'Ôn giữa kì I — Dạng 4: Phân tử từ đồng vị', video: 'https://drive.google.com/file/d/1bPjBgu3Gq3u1tnGYxgYzrGBDC5BGGN7L/view', nguon: V10 + 'Video TikTok - On giua ki cung Bin (Hoa 10)/Video 4 - Dang 4 So loai phan tu tu dong vi - ban Bin.mp4', ngay: '2026-10-28' },
  { id: 'clip-gk1-dang5', bai: '4', muc: 'clip', ten: 'Ôn giữa kì I — Dạng 5: Cấu hình electron', video: 'https://drive.google.com/file/d/1bZIONumPsnkwB0IyqpQVIVHzWuX_8gfe/view', nguon: V10 + 'Video TikTok - On giua ki cung Bin (Hoa 10)/Video 5 - Dang 5 Cau hinh electron - ban Bin.mp4', ngay: '2026-10-28' },
  { id: 'clip-gk1-dang6', bai: '5', muc: 'clip', ten: 'Ôn giữa kì I — Dạng 6: Vị trí trong bảng tuần hoàn', video: 'https://drive.google.com/file/d/124WgxyyFkMo0jMBrUQVBMBpnywElF-Z3/view', nguon: V10 + 'Video TikTok - On giua ki cung Bin (Hoa 10)/Video 6 - Dang 6 Vi tri trong bang tuan hoan - ban Bin.mp4', ngay: '2026-10-28' },
  { id: 'clip-bai5-gioi-thieu', ngang: true, bai: '5', muc: 'clip', ten: 'Giới thiệu Bài 5 — Bảng tuần hoàn', video: 'https://drive.google.com/file/d/1HfJ85E8NpOvVF2MsdYMA85DreGiGbiGE/view', nguon: V10 + 'Video - Hoa 10 Bai 5 Gioi thieu bai hoc.mp4', ngay: '2026-10-20' },
  { id: 'clip-bai5-bin', bai: '5', muc: 'clip', ten: 'Bài 5 trong 2 phút cùng Bin', video: 'https://drive.google.com/file/d/1AaMYpImL4OddMDVble36kB_reI02aYiE/view', nguon: V10 + 'Video TikTok - Hoa 10 Bai 5 Tom tat 2 phut - ban Bin.mp4', ngay: '2026-10-21' },
  { id: 'clip-bai6-tn1', ngang: true, bai: '6', muc: 'clip', ten: 'Thí nghiệm: Na, Mg với nước', video: 'https://drive.google.com/file/d/114_mE93zJBCDLgDVc05zdsZEzaYE44FH/view', nguon: V10 + 'Video TN1 Hoa 10 Bai 6 - Na Mg voi nuoc.mp4', ngay: '2026-10-29' },
  { id: 'clip-bai6-tn2', ngang: true, bai: '6', muc: 'clip', ten: 'Thí nghiệm: Nước chlorine và KI', video: 'https://drive.google.com/file/d/1XpAPCB-FIp8JtQsXhbi3V1HCtqBfDG5N/view', nguon: V10 + 'Video TN2 Hoa 10 Bai 6 - Nuoc chlorine va KI.mp4', ngay: '2026-10-29' },
  { id: 'clip-bai6-tiktok', bai: '6', muc: 'clip', ten: 'Bài 6 — Xu hướng biến đổi tính chất', video: 'https://drive.google.com/file/d/1nxiLDjeKEehXXIX1mkNOB8WBsVSeIuaY/view', nguon: V11 + 'Video-TikTok-Bai-6-Hoa-10/Video TikTok - Bai 6 Hoa 10 - co nhac nen.mp4', ngay: '2026-11-02' },
  { id: 'clip-bai7-tn1', ngang: true, bai: '7', muc: 'clip', ten: 'Thí nghiệm: Oxide với nước', video: 'https://drive.google.com/file/d/1BLvJoaNQoED4kpw_IPGY-NgOWieoRM5g/view', nguon: V11 + 'Video TN1 Hoa 10 Bai 7 - Oxide voi nuoc.mp4', ngay: '2026-11-02' },
  { id: 'clip-bai7-tn2', ngang: true, bai: '7', muc: 'clip', ten: 'Thí nghiệm: Na2CO3 và HNO3', video: 'https://drive.google.com/file/d/13RClbCwfj5ZNA6M8ARUVT19or2oASbvo/view', nguon: V11 + 'Video TN2 Hoa 10 Bai 7 - Na2CO3 va HNO3.mp4', ngay: '2026-11-02' },
  { id: 'clip-bai7-tiktok', bai: '7', muc: 'clip', ten: 'Bài 7 — Oxide và hydroxide trong chu kì', video: 'https://drive.google.com/file/d/1LaSiaP8-qKuEcs1qZIja6iKC0p7kNIqo/view', nguon: V11 + 'Video-TikTok-Bai-7-Hoa-10/Video TikTok - Bai 7 Hoa 10 - co nhac nen.mp4', ngay: '2026-11-03' },
  { id: 'clip-bai8-tiktok', bai: '8', muc: 'clip', ten: 'Bài 8 — Định luật tuần hoàn', video: 'https://drive.google.com/file/d/1fFP8BPPVd2qR0HFZbxO9WDsJV_xFPU_D/view', nguon: V11 + 'Video-TikTok-Bai-8-Hoa-10/Video TikTok - Bai 8 Hoa 10 - co nhac nen.mp4', ngay: '2026-11-05' },
  { id: 'clip-bai9-tiktok', bai: '9', muc: 'clip', ten: 'Bài 9 — Ôn tập chương 2', video: 'https://drive.google.com/file/d/1YFFC7c0aTuUNwqBVyjY7xsCXvdFuRMkT/view', nguon: V11 + 'Video-TikTok-Bai-9-Hoa-10/Video TikTok - Bai 9 Hoa 10 - co nhac nen.mp4', ngay: '2026-11-06' },
  { id: 'clip-c2-dang1', bai: '9', muc: 'clip', ten: 'Dạng bài 1: So sánh, sắp xếp tính chất', video: 'https://drive.google.com/file/d/1uuvixWQAnafFtFz-oES5nAmmcNLQ27YA/view', nguon: V11 + 'Video-TikTok-Dang-bai-Chuong-2-Hoa-10/Dang 1 - So sanh sap xep tinh chat - co nhac nen.mp4', ngay: '2026-11-07' },
  { id: 'clip-c2-dang2', bai: '9', muc: 'clip', ten: 'Dạng bài 2: Từ Z suy ra lý lịch nguyên tố', video: 'https://drive.google.com/file/d/1YDG3OWo2Ygi8VP7AeSP9hIbLx2sPKJF7/view', nguon: V11 + 'Video-TikTok-Dang-bai-Chuong-2-Hoa-10/Dang 2 - Tu Z suy ra ly lich nguyen to - co nhac nen.mp4', ngay: '2026-11-07' },
  { id: 'clip-c2-dang3', bai: '9', muc: 'clip', ten: 'Dạng bài 3: Oxide cao nhất và hợp chất với H', video: 'https://drive.google.com/file/d/1zLQajZX1S7ZfYqzfzxD02rzO6QUehgOy/view', nguon: V11 + 'Video-TikTok-Dang-bai-Chuong-2-Hoa-10/Dang 3 - Oxide cao nhat va hop chat voi H - co nhac nen.mp4', ngay: '2026-11-07' },
  { id: 'clip-c2-dang4', bai: '9', muc: 'clip', ten: 'Dạng bài 4: Hai nguyên tố liên tiếp', video: 'https://drive.google.com/file/d/1Bm3QeNQlSbYX1afscopmftwwYNE-ve07/view', nguon: V11 + 'Video-TikTok-Dang-bai-Chuong-2-Hoa-10/Dang 4 - Hai nguyen to lien tiep - co nhac nen.mp4', ngay: '2026-11-07' },
  { id: 'clip-c2-dang5', bai: '9', muc: 'clip', ten: 'Dạng bài 5: Tìm nguyên tố theo % khối lượng', video: 'https://drive.google.com/file/d/1Bm2316BqJLragexg_2q5nnn7KxTRDn9j/view', nguon: V11 + 'Video-TikTok-Dang-bai-Chuong-2-Hoa-10/Dang 5 - Tim nguyen to theo phan tram khoi luong - co nhac nen.mp4', ngay: '2026-11-07' },
  { id: 'clip-c2-dang6', bai: '9', muc: 'clip', ten: 'Dạng bài 6: Tìm kim loại theo phương trình', video: 'https://drive.google.com/file/d/1MoLeCYqcFyQMcHiKD3vlBDkNkigkPmlq/view', nguon: V11 + 'Video-TikTok-Dang-bai-Chuong-2-Hoa-10/Dang 6 - Tim kim loai theo phuong trinh - co nhac nen.mp4', ngay: '2026-11-07' },
  { id: 'clip-bai10-phim-ai', bai: '10', muc: 'clip', ten: 'Phim ngắn: Ma trơi và con số 8', video: 'https://drive.google.com/file/d/1loj7p3mqfmCA6CBzwLQyiWcky6gynWbb/view', nguon: V11 + 'Phim-AI-Bai-10-Quy-tac-octet/thanh-pham/Ma trơi và con số 8 – mở đầu Bài 10 Quy tắc octet - ban gui Zalo.mp4', ngay: '2026-11-09' },
  { id: 'clip-bai10-tiktok', bai: '10', muc: 'clip', ten: 'Bài 10 — Quy tắc octet cùng Bạn Neo', video: 'https://drive.google.com/file/d/1IINojYhNR00DODGelK6-ObvXOCTQvouI/view', nguon: V11 + 'Video-TikTok-Bai-10-Hoa-10/Video TikTok - Bai 10 Hoa 10 - co nhac nen.mp4', ngay: '2026-11-09' },
  { id: 'clip-nhan-tin-1', bai: '11', muc: 'clip', ten: 'Nguyên tố nhắn tin — Tập 1: Na và Cl', video: 'https://drive.google.com/file/d/1uATlY9oFmuFGWmvKNF0_BkKzU7K5beNj/view', nguon: V11 + 'Video-TikTok-Nguyen-to-nhan-tin/Nguyen to nhan tin - Tap 1 - Na va Cl - co nhac nen.mp4', ngay: '2026-11-07' },
  { id: 'clip-nhan-tin-2', bai: '11', muc: 'clip', ten: 'Nguyên tố nhắn tin — Tập 2: Ca và hai bạn Cl', video: 'https://drive.google.com/file/d/1XsAu2SoJBuUwhHRYYKEXHIllDRztRcmy/view', nguon: V11 + 'Video-TikTok-Nguyen-to-nhan-tin/Nguyen to nhan tin - Tap 2 - Ca va hai ban Cl - co nhac nen.mp4', ngay: '2026-11-07' },
  { id: 'clip-nhan-tin-3', bai: '12', muc: 'clip', ten: 'Nguyên tố nhắn tin — Tập 3: Cl gặp Cl', video: 'https://drive.google.com/file/d/1x9EGrKD9AU4rRRTKSlUMUtkUEN_WVfJM/view', nguon: V11 + 'Video-TikTok-Nguyen-to-nhan-tin/Nguyen to nhan tin - Tap 3 - Cl gap Cl - co nhac nen.mp4', ngay: '2026-11-07' },
];

/* =========================================================
   LỊCH NHIỆM VỤ TỪNG TUẦN (01/12/2026) — web TỰ CHUYỂN TUẦN theo ngày, không phải chép tay.
   Giao tuần mới: thêm một khối vào cuối danh sách (tu = ngày đầu, den = ngày cuối, viết năm-tháng-ngày; id học liệu ở trên).
   KHÔNG xoá tuần cũ: Góc lớp dùng để học sinh xem lại, làm bù và tính % hoàn thành.
   Hết ngày «den» mà chưa có tuần mới → nhiệm vụ thành việc tuần trước, Góc lớp báo cô chưa giao tuần mới.
   ========================================================= */
const LICH_TUAN = [
  {
    tu: '2026-11-20', den: '2026-11-29',
    tuan: '20/11 – 29/11/2026 · làm lần lượt từ trên xuống, theo lời cô dặn từng tiết',
    '10A2': ['ks-c3-dau', 'bai10-elearning-quy-tac-octet', 'cd-b10', 'bai11-elearning-lien-ket-ion', 'cd-b11-t1', 'bai10-luyen-dang', 'cd-b10-sau', 'bai12-elearning-lien-ket-cong-hoa-tri', 'cd-b12-t1', 'bai11-luyen-dang', 'cd-b11-sau', 'bai12-luyen-dang', 'cd-b12-sau'],
    '10A3': ['ks-c3-dau', 'bai10-elearning-quy-tac-octet', 'cd-b10', 'bai11-elearning-lien-ket-ion', 'cd-b11-t1', 'bai10-luyen-dang', 'cd-b10-sau', 'bai12-elearning-lien-ket-cong-hoa-tri', 'cd-b12-t1', 'bai11-luyen-dang', 'cd-b11-sau', 'bai12-luyen-dang', 'cd-b12-sau'],
    '10A4': ['ks-c3-dau', 'bai10-elearning-quy-tac-octet', 'cd-b10', 'bai10-luyen-dang', 'cd-b10-sau'],
  },
  {
    tu: '2026-11-30', den: '2026-12-06',
    tuan: '30/11 – 06/12/2026 · làm lần lượt từ trên xuống, theo lời cô dặn từng tiết',
    '10A2': ['bai13-elearning-lien-ket-hydrogen', 'cd-b13-t1', 'bai13-luyen-dang', 'cd-b13-sau'],
    '10A3': ['bai13-elearning-lien-ket-hydrogen', 'cd-b13-t1', 'bai13-luyen-dang', 'cd-b13-sau'],
    '10A4': ['bai11-elearning-lien-ket-ion', 'cd-b11-t1', 'bai11-luyen-dang', 'cd-b11-sau'],
  },
  {
    tu: '2026-12-07', den: '2026-12-13',
    tuan: '07/12 – 13/12/2026 · làm lần lượt từ trên xuống, theo lời cô dặn từng tiết',
    '10A2': ['bai14-elearning-on-tap-chuong-3', 'cd-b14', 'bai14-luyen-dang', 'ks-c3-cuoi'],
    '10A3': ['bai14-elearning-on-tap-chuong-3', 'cd-b14', 'bai14-luyen-dang', 'ks-c3-cuoi'],
    '10A4': ['bai12-elearning-lien-ket-cong-hoa-tri', 'cd-b12-t1', 'bai12-luyen-dang'],
  },
  {
    tu: '2026-12-14', den: '2026-12-20',
    tuan: 'Tuần 15 · 14/12 – 20/12/2026 · làm lần lượt từ trên xuống, theo lời cô dặn từng tiết',
    '10A4': ['cd-b12-sau', 'bai13-elearning-lien-ket-hydrogen', 'cd-b13-t1', 'bai13-luyen-dang'],
  },
];
/* TUẦN CÔ TỰ GIAO TRÊN TRANG CÔ (14/12/2026): thẻ «📌 Giao bài tuần» (giao-lich.js) lưu lên máy chủ,
   chung.js lấy về và nhớ trong máy (hoa10_lich). Trùng ngày «tu» với tuần ở trên thì lớp nào cô giao trên web, lớp đó theo web.
   mo = { lớp: { id: giờ mở } } — gộp vào MO_LUC như giờ hẹn viết tay. */
(function napLichMayChu() {
  if (typeof CH !== 'undefined' || typeof localStorage === 'undefined') return;
  let x = null; try { x = JSON.parse(localStorage.getItem('hoa10_lich') || 'null'); } catch (e) {}
  if (!x || !Array.isArray(x.lich)) return;
  x.lich.forEach(t => {
    if (!t || !/^\d{4}-\d{2}-\d{2}$/.test(t.tu || '')) return;
    let cu = LICH_TUAN.find(a => a.tu === t.tu);
    if (!cu) LICH_TUAN.push(cu = { tu: t.tu, den: t.den, tuan: '' });
    if (t.den) cu.den = t.den;
    if (t.tuan) cu.tuan = t.tuan;
    Object.keys(t).forEach(k => { if (Array.isArray(t[k])) cu[k] = t[k].slice(); });
    if (typeof MO_LUC === 'object') Object.entries(t.mo || {}).forEach(([l, ds]) => Object.entries(ds || {}).forEach(([id, g]) => {
      const h = HOC_LIEU.find(y => y.id === id);
      [id].concat(h && h.ks ? [h.ks] : []).forEach(k => {
        const m = MO_LUC[k];
        MO_LUC[k] = Object.assign(typeof m === 'string' ? Object.fromEntries(Object.keys(SI_SO).map(q => [q, m])) : m || {}, { [l]: g });
      });
    }));
  });
})();
/* Ba bảng dưới do máy điền từ LICH_TUAN — đừng sửa tay.
   NHIEM_VU = tuần đang chạy; GIAO_TRUOC = mọi bài các tuần trước; TUAN_CU = từng tuần trước, mới nhất đứng đầu. */
const NHIEM_VU = Object.assign({ tuan: '' }, CH.nv);   // bản đồng nghiệp: lấy từ máy chủ của thầy cô
const GIAO_TRUOC = CH.gt || {};
/* Mọi bài đã giao cho lớp tính tới thời điểm luc (mili giây) — để xem lại bảng xếp hạng tuần đã qua.
   null = không biết (bản đồng nghiệp không có lịch tuần) → tuần cũ chỉ xếp theo điểm chăm. */
function daGiaoToi(lop, luc) {
  if (typeof CH !== 'undefined') return null;
  const moc = n => Date.parse(n + 'T00:00:00+07:00');
  const mo = id => { const m = typeof MO_LUC === 'object' ? MO_LUC[id] : null, g = m && (typeof m === 'string' ? m : m[lop]); return !g || luc >= Date.parse(g); };
  return [...new Set([].concat(...LICH_TUAN.filter(t => moc(t.tu) <= luc).map(t => t[lop] || [])))].filter(mo);
}
const TUAN_CU = [];
(function () {
  if (typeof CH !== 'undefined') return;   // bản đồng nghiệp: nhiệm vụ lấy từ máy chủ của thầy cô
  const gio = Date.now(), moc = n => Date.parse(n + 'T00:00:00+07:00');
  // Câu «sau tiết» tính vào % hoàn thành (sếp chốt 01/12/2026) nhưng CHỈ từ giờ mở khoá của lớp (MO_LUC trong cai-dat.js):
  // chưa tới giờ thì chưa là nhiệm vụ — không mở sớm, không kéo % xuống khi các em chưa được làm.
  const daMo = (id, l) => { const m = typeof MO_LUC === 'object' ? MO_LUC[id] : null, g = m && (typeof m === 'string' ? m : m[l]); return !g || gio >= Date.parse(g); };
  const lich = LICH_TUAN.slice().sort((a, b) => moc(a.tu) - moc(b.tu)).filter(t => moc(t.tu) <= gio);
  const nay = lich.length && gio < moc(lich[lich.length - 1].den) + 864e5 ? lich.pop() : null;
  (typeof SI_SO === 'object' ? Object.keys(SI_SO) : []).forEach(l => {   // dong-goi.js đọc tệp này không kèm cai-dat.js
    NHIEM_VU[l] = (nay && nay[l] || []).filter(h => daMo(h, l));
    GIAO_TRUOC[l] = [...new Set([].concat(...lich.map(t => t[l] || [])))].filter(h => daMo(h, l));
  });
  NHIEM_VU.tuan = nay ? nay.tuan : '';
  TUAN_CU.push(...lich.reverse().map(t => Object.assign({}, t, Object.fromEntries(Object.keys(t).filter(l => Array.isArray(t[l])).map(l => [l, t[l].filter(h => daMo(h, l))])))));
})();
