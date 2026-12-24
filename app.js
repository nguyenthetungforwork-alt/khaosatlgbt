/* Tệp sinh tự động từ src/app.js bằng tools/build.js. Sửa src/app.js rồi chạy lại lệnh build. */
"use strict";
/* Ứng dụng khảo sát + trang quản trị. Tách khỏi index.html để chạy được với chính sách bảo mật CSP chặn mã nhúng. */
{
    const SECS = {
        A: { t: 'Về bạn', d: 'Vài thông tin để hiểu bạn là ai khi dùng LGBT.', q: '“Mỗi món gốm là một câu chuyện của đất, nước và lửa.”' },
        B: { t: 'Ấn tượng đầu & giao diện', d: 'Cảm nhận của bạn ngay từ lần đầu mở trang.', q: '“Ấn tượng đầu tiên như lớp men: mỏng thôi mà quyết định tất cả.”' },
        C: { t: 'Tìm và xem sản phẩm', d: 'Tìm món gốm ưng ý và xem thông tin sản phẩm.', q: '“Tìm đúng món gốm cũng như tìm đúng người tri kỷ.”' },
        D: { t: 'Giỏ hàng & đặt hàng', d: 'Từ lúc bỏ vào giỏ đến khi đặt đơn xong.', q: '“Đơn hàng trọn vẹn là khi món gốm đến tay nguyên vẹn.”' },
        E: { t: 'Đăng nhập & tài khoản', d: 'Đăng ký, đăng nhập và an toàn thông tin.', q: '“Niềm tin được nung từ những điều nhỏ nhất.”' },
        F: { t: 'Chat, trợ lý AI & tư vấn viên', d: 'Nếu chưa dùng trợ lý AI, chỉ cần chọn “Chưa dùng”, các câu về AI sẽ tự bỏ qua.', q: '“Một lời tư vấn đúng lúc đáng giá như một mẻ lò thành công.”' },
        G: { t: 'Dành cho người bán', d: 'Phần này hiện vì bạn chọn vai trò Người bán hoặc Cả hai.', q: '“Người thợ giỏi cần một gian hàng dễ dùng.”' },
        H: { t: 'Lỗi & đánh giá chung', d: 'Lỗi nặng nhất bạn gặp và cảm nhận chung.', q: '“Mỗi lỗi bạn chỉ ra là một vết rạn chúng tôi kịp hàn lại.”' },
    };
    const CHEER = { A: 'Chào bạn! Mình đi cùng bạn từng phần nhé.', B: 'Trang nhìn có ưng mắt không nè?', C: 'Bạn có tìm được món ưng ý không?', D: 'Tới phần giỏ hàng rồi!', E: 'Còn vài câu về tài khoản thôi.', F: 'Trợ lý AI có giúp được bạn không?', G: 'Cảm ơn bạn đã mở gian hàng!', H: 'Phần cuối rồi, cố lên!' };
    const PROVINCES = ['Hà Nội', 'TP. Hồ Chí Minh', 'Hải Phòng', 'Đà Nẵng', 'Cần Thơ', 'Huế', 'An Giang', 'Bắc Ninh', 'Cà Mau', 'Cao Bằng', 'Đắk Lắk', 'Điện Biên', 'Đồng Nai', 'Đồng Tháp', 'Gia Lai', 'Hà Tĩnh', 'Hưng Yên', 'Khánh Hòa', 'Lai Châu', 'Lâm Đồng', 'Lạng Sơn', 'Lào Cai', 'Nghệ An', 'Ninh Bình', 'Phú Thọ', 'Quảng Ngãi', 'Quảng Ninh', 'Quảng Trị', 'Sơn La', 'Tây Ninh', 'Thái Nguyên', 'Thanh Hóa', 'Tuyên Quang', 'Vĩnh Long', 'Ngoài Việt Nam'];
    const YN = ['Có', 'Không'];
    /* danh sách quốc gia, vùng lãnh thổ (sinh bởi tools/gen-countries.js) */
    const COUNTRIES = ["Việt Nam", "Ả Rập Xê-út", "Afghanistan", "Ai Cập", "Albania", "Algeria", "Andorra", "Angola", "Anguilla", "Antigua và Barbuda", "Áo", "Argentina", "Armenia", "Aruba", "Azerbaijan", "Ấn Độ", "Ba Lan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Bắc Macedonia", "Belarus", "Belize", "Benin", "Bermuda", "Bhutan", "Bỉ", "Bolivia", "Bosnia và Herzegovina", "Botswana", "Bồ Đào Nha", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Ca-ri-bê Hà Lan", "Các tiểu đảo xa của Hoa Kỳ", "Các Tiểu Vương quốc Ả Rập Thống nhất", "Cameroon", "Campuchia", "Canada", "Cape Verde", "Chad", "Chile", "Colombia", "Comoros", "Congo - Brazzaville", "Congo - Kinshasa", "Costa Rica", "Cộng hòa Dominica", "Cộng hòa Trung Phi", "Côte d’Ivoire", "Croatia", "Cuba", "Curaçao", "Djibouti", "Dominica", "Đài Loan", "Đan Mạch", "Đảo Bouvet", "Đảo Giáng Sinh", "Đảo Man", "Đảo Norfolk", "Đức", "Ecuador", "El Salvador", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji", "Gabon", "Gambia", "Georgia", "Ghana", "Gibraltar", "Greenland", "Grenada", "Guadeloupe", "Guam", "Guatemala", "Guernsey", "Guiana thuộc Pháp", "Guinea", "Guinea Xích Đạo", "Guinea-Bissau", "Guyana", "Hà Lan", "Haiti", "Hàn Quốc", "Hoa Kỳ", "Honduras", "Hồng Kông (Trung Quốc)", "Hungary", "Hy Lạp", "Iceland", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Jersey", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kosovo", "Kuwait", "Kyrgyzstan", "Lãnh thổ Ấn Độ Dương thuộc Anh", "Lãnh thổ phía Nam Thuộc Pháp", "Lào", "Latvia", "Lesotho", "Li-băng", "Liberia", "Libya", "Liechtenstein", "Litva", "Luxembourg", "Ma Cao (Trung Quốc)", "Ma-rốc", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Martinique", "Mauritania", "Mauritius", "Mayotte", "Mexico", "Micronesia", "Moldova", "Monaco", "Montenegro", "Montserrat", "Mozambique", "Mông Cổ", "Myanmar (Miến Điện)", "Na Uy", "Nam Cực", "Nam Georgia & Quần đảo Nam Sandwich", "Nam Phi", "Nam Sudan", "Namibia", "Nauru", "Nepal", "New Caledonia", "New Zealand", "Nga", "Nhật Bản", "Nicaragua", "Niger", "Nigeria", "Niue", "Oman", "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Pháp", "Phần Lan", "Philippines", "Polynesia thuộc Pháp", "Puerto Rico", "Qatar", "Quần đảo Åland", "Quần đảo Bắc Mariana", "Quần đảo Cayman", "Quần đảo Cocos (Keeling)", "Quần đảo Cook", "Quần đảo Falkland", "Quần đảo Faroe", "Quần đảo Heard và McDonald", "Quần đảo Marshall", "Quần đảo Pitcairn", "Quần đảo Solomon", "Quần đảo Turks và Caicos", "Quần đảo Virgin thuộc Anh", "Quần đảo Virgin thuộc Hoa Kỳ", "Réunion", "Romania", "Rwanda", "Saint Pierre và Miquelon", "Samoa", "Samoa thuộc Mỹ", "San Marino", "São Tomé và Príncipe", "Séc", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Sint Maarten", "Síp", "Slovakia", "Slovenia", "Somalia", "Sri Lanka", "St. Barthélemy", "St. Helena", "St. Kitts và Nevis", "St. Lucia", "St. Martin", "St. Vincent và Grenadines", "Sudan", "Suriname", "Svalbard và Jan Mayen", "Syria", "Tajikistan", "Tanzania", "Tây Ban Nha", "Tây Sahara", "Thái Lan", "Thành Vatican", "Thổ Nhĩ Kỳ", "Thụy Điển", "Thụy Sĩ", "Timor-Leste", "Togo", "Tokelau", "Tonga", "Triều Tiên", "Trinidad và Tobago", "Trung Quốc", "Tunisia", "Turkmenistan", "Tuvalu", "Úc", "Uganda", "Ukraina", "Uruguay", "Uzbekistan", "Vanuatu", "Venezuela", "Vương quốc Anh", "Wallis và Futuna", "Yemen", "Zambia", "Zimbabwe", "Khác"];
    const Q = [
        { k: 'name', s: 'A', t: 'short', q: 'Tên của bạn', ph: 'Tên hoặc biệt danh của bạn' },
        { k: 'q1', s: 'A', t: 'single', q: 'Bạn dùng LGBT với vai trò gì?', o: ['Người mua', 'Người bán', 'Cả hai', 'Chỉ xem thử'] },
        { k: 'age', s: 'A', t: 'single', q: 'Bạn bao nhiêu tuổi?', o: ['Dưới 18', '18–24', '25–34', '35–44', '45–54', '55 trở lên'] },
        { k: 'country', s: 'A', t: 'select', q: 'Bạn đến từ nước nào?', o: COUNTRIES, sortL: 1, ph: 'Chọn quốc gia', d: { when: 'Khác', label: 'Nước nào?' } },
        { k: 'born', s: 'A', t: 'select', when: [[['country', ['Việt Nam']]]], q: 'Bạn sinh ra ở tỉnh/thành phố nào?', o: PROVINCES, ph: 'Chọn tỉnh/thành phố', hint: 'Theo 34 tỉnh, thành phố sau sáp nhập năm 2025.' },
        { k: 'q2', s: 'A', t: 'multi', q: 'Bạn vào trang bằng thiết bị nào?', o: ['Điện thoại', 'Máy tính bảng', 'Máy tính'], hint: 'Chọn tất cả thiết bị bạn đã dùng.' },
        { k: 'q3', s: 'A', t: 'single', q: 'Bạn dùng ngôn ngữ nào trên trang?', o: ['Tiếng Việt', 'English', '中文'] },
        { k: 'q4', s: 'B', t: 'scale', q: 'Lần đầu vào trang, bạn có hiểu ngay LGBT bán gì không?', lo: 'Không hiểu', hi: 'Hiểu ngay' },
        { k: 'q5', s: 'B', t: 'scale', q: 'Bạn đánh giá màu sắc, hình ảnh và logo thế nào?', lo: 'Rất xấu', hi: 'Rất đẹp' },
        { k: 'q6', s: 'B', t: 'scale', q: 'Trang tải có nhanh không?', lo: 'Rất chậm', hi: 'Rất nhanh' },
        { k: 'q7', s: 'B', t: 'single', when: [[['q2', ['Điện thoại', 'Máy tính bảng']]]], q: 'Trên điện thoại hoặc máy tính bảng, có chỗ nào bị lệch, chữ đè lên nhau hoặc khó bấm không?', o: YN, d: { when: 'Có', label: 'Chỗ nào? (trang nào, nút nào, bạn dùng máy gì)' } },
        { k: 'q8', s: 'C', t: 'scale', q: 'Tìm được món gốm bạn muốn có dễ không?', lo: 'Rất khó', hi: 'Rất dễ' },
        { k: 'q9', s: 'C', t: 'scale', q: 'Trang sản phẩm có đủ thông tin để bạn quyết định mua không (ảnh, kích thước, men, nghệ nhân, giá)?', lo: 'Thiếu nhiều', hi: 'Rất đầy đủ' },
        { k: 'q10', s: 'C', t: 'short', opt: 1, q: 'Bạn còn muốn xem thêm thông tin gì về sản phẩm?', ph: 'Ví dụ: ảnh thật khi cầm trên tay, cách bảo quản…' },
        { k: 'q11', s: 'C', t: 'scale', q: 'Giá hiển thị theo tiền tệ của bạn có rõ ràng, dễ hiểu không?', lo: 'Rất khó hiểu', hi: 'Rất rõ ràng' },
        { k: 'q13', s: 'D', t: 'single', q: 'Bạn đã đặt hàng thành công chưa?', o: ['Thành công', 'Thử nhưng không được', 'Chưa thử'] },
        { k: 'q12', s: 'D', t: 'scale', when: [[['q13', ['Thành công', 'Thử nhưng không được']]]], q: 'Thêm nhiều món vào giỏ và sửa số lượng có dễ không?', lo: 'Rất khó', hi: 'Rất dễ' },
        { k: 'q14', s: 'D', t: 'single', q: 'Nếu không đặt được, lỗi xảy ra ở bước nào?', o: ['Thêm vào giỏ', 'Điền địa chỉ', 'Chọn vận chuyển', 'Thanh toán', 'Xác nhận đơn', 'Khác'], d: { when: 'Khác', label: 'Bước nào?' }, when: [[['q13', ['Thử nhưng không được']]]] },
        { k: 'q15', s: 'D', t: 'single', when: [[['q13', ['Thành công']]], [['q13', ['Thử nhưng không được']], ['q14', ['Thanh toán', 'Xác nhận đơn', 'Khác']]]], q: 'Bạn thanh toán bằng cách nào và có gặp khó khăn không?', o: ['Tiền mặt khi nhận hàng', 'Chuyển khoản VietQR'], note: { opt: 1, label: 'Khó khăn bạn gặp khi thanh toán', ph: 'Ví dụ: mã QR không quét được…' } },
        { k: 'q16', s: 'D', t: 'single', when: [[['q13', ['Thành công']]], [['q13', ['Thử nhưng không được']], ['q14', ['Chọn vận chuyển', 'Thanh toán', 'Xác nhận đơn', 'Khác']]]], q: 'Phí ship và tổng tiền có đúng như bạn dự tính không?', o: ['Đúng', 'Cao hơn', 'Không rõ'] },
        { k: 'q17', s: 'E', t: 'single', q: 'Bạn đăng nhập bằng cách nào?', o: ['Email + mật khẩu', 'Google', 'Facebook', 'Chưa đăng nhập'] },
        { k: 'q18', s: 'E', t: 'single', q: 'Bạn có gặp lỗi khi đăng ký hoặc đăng nhập không?', o: YN, d: { when: 'Có', label: 'Mô tả lỗi bạn gặp' } },
        { k: 'q19', s: 'E', t: 'single', q: 'Chức năng "Quên mật khẩu" có hoạt động không?', o: ['Được', 'Không được', 'Chưa dùng'] },
        { k: 'q20', s: 'E', t: 'scale', q: 'Bạn có yên tâm về bảo mật thông tin cá nhân trên trang không?', lo: 'Rất lo lắng', hi: 'Rất yên tâm' },
        { k: 'ai', s: 'F', t: 'single', q: 'Bạn đã dùng thử trợ lý AI trên trang chưa?', o: ['Đã dùng', 'Chưa dùng'] },
        { k: 'q21', s: 'F', t: 'scale', when: [[['ai', ['Đã dùng']]]], q: 'Trợ lý AI có trả lời đúng câu bạn hỏi không?', lo: 'Sai hoàn toàn', hi: 'Rất đúng' },
        { k: 'q22', s: 'F', t: 'scale', when: [[['ai', ['Đã dùng']]]], q: 'AI trả lời có đủ nhanh không?', lo: 'Rất chậm', hi: 'Rất nhanh' },
        { k: 'q23', s: 'F', t: 'single', when: [[['ai', ['Đã dùng']]]], q: 'AI có gợi ý sản phẩm phù hợp với nhu cầu hoặc ngân sách của bạn không?', o: ['Có', 'Một phần', 'Không'] },
        { k: 'q24', s: 'F', t: 'single', q: 'Khi cần người thật, bạn có liên hệ được tư vấn viên hoặc người bán không?', o: ['Được', 'Không được', 'Chưa thử'] },
        { k: 'q25', s: 'F', t: 'short', opt: 1, when: [[['ai', ['Đã dùng']]]], q: 'Có câu trả lời nào của AI làm bạn thấy sai, khó chịu hoặc khó hiểu không?', ph: 'Bạn đã hỏi gì và AI trả lời ra sao?' },
        { k: 'q26', s: 'G', t: 'scale', q: 'Đăng ký bán hàng và đọc thoả thuận người bán có rõ ràng không?', lo: 'Rất khó hiểu', hi: 'Rất rõ ràng' },
        { k: 'q27', s: 'G', t: 'scale', q: 'Đăng sản phẩm, xem đơn và trả lời tin nhắn khách có dễ không?', lo: 'Rất khó', hi: 'Rất dễ', note: { opt: 1, label: 'Bạn bị vướng ở đâu?', ph: 'Ví dụ: không tải được ảnh sản phẩm…' } },
        { k: 'q28', s: 'H', t: 'long', opt: 1, q: 'Mô tả lỗi nặng nhất bạn gặp: bạn đang làm gì, trang hiện ra gì?', ph: 'Bạn đang làm gì → bấm vào đâu → trang hiện ra gì.', img: 1 },
        { k: 'q29', s: 'H', t: 'nps', q: 'Bạn sẵn lòng giới thiệu LGBT cho bạn bè ở mức nào?', lo: 'Chắc chắn không', hi: 'Chắc chắn có' },
        { k: 'q30', s: 'H', t: 'short', opt: 1, q: 'Nếu chỉ được sửa một điều trên trang, bạn muốn sửa gì?' },
    ];
    Q.forEach((q, i) => q.n = i + 1);
    /* ===== ngôn ngữ ===== */
    const I = window.I18N || { UI: {}, SECS: {}, CHEER: {}, MSG: {}, Q: {} }, LI = { vi: 0, en: 1, zh: 2 };
    let LANG = 'vi';
    try {
        LANG = localStorage.getItem('lgbt-lang') || '';
    }
    catch (e) { }
    if (!LI.hasOwnProperty(LANG)) {
        const n = (navigator.language || 'vi').toLowerCase();
        LANG = n.startsWith('vi') ? 'vi' : n.startsWith('zh') ? 'zh' : 'en';
    }
    const tr = (k, v) => { const a = I.UI[k]; let x = a ? (a[LI[LANG]] || a[0]) : k; if (v)
        for (const [kk, vv] of Object.entries(v))
            x = x.split('{' + kk + '}').join(vv); return x; };
    const pick = k => { const a = I.MSG[k]; if (!a)
        return ''; const l = a[LI[LANG]] || a[0]; return l[Math.floor(Math.random() * l.length)]; };
    const cheerTxt = k => { const a = I.CHEER[k]; return a ? (a[LI[LANG]] || a[0]) : (CHEER[k] || ''); };
    const sec = s => { const X = SECS[s]; if (LANG === 'vi' || !I.SECS[s])
        return X; const t = I.SECS[s][LI[LANG] - 1]; return { t: t[0], d: t[1], q: t[2] }; };
    function tq(q) {
        const t = (LANG !== 'vi' && I.Q[q.k] && I.Q[q.k][LANG]) || {};
        return { q: t.q || q.q, lo: t.lo || q.lo, hi: t.hi || q.hi, hint: t.hint || q.hint, ph: t.ph || q.ph, dl: t.d || (q.d && q.d.label), nl: t.nl || (q.note && q.note.label), np: t.np || (q.note && q.note.ph),
            opt: o => { const x = t.o; if (!x)
                return o; if (Array.isArray(x)) {
                const i = q.o.indexOf(o);
                return i >= 0 && x[i] ? x[i] : o;
            } return x[o] || o; } };
    }
    const SELLER = ['Người bán', 'Cả hai'];
    const secVisible = (s, a) => s !== 'G' || SELLER.includes(a.q1);
    /* điều kiện hiện câu: dạng dữ liệu để máy chủ kiểm tra y hệt (OR của các nhóm AND) */
    const condOk = (w, a) => !w || w.some(g => g.every(([k, vs]) => [].concat(a[k] == null ? [] : a[k]).some(x => vs.includes(x))));
    const qVisible = (q, a) => secVisible(q.s, a) && condOk(q.when, a);
    const esc = v => String(v !== null && v !== void 0 ? v : '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const $ = id => document.getElementById(id);
    const main = $('main'), MAX_IMG = 2, KEY = 'lgbt-survey-v3', API = /^https?:$/.test(location.protocol);
    const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12));
    /* ===== trạng thái người trả lời ===== */
    let S = { a: {}, rid: uid(), startedAt: Date.now(), reached: 0, completed: false };
    try {
        const s = JSON.parse(localStorage.getItem(KEY) || 'null');
        if (s && s.rid && s.a && typeof s.a === 'object')
            S = s;
    }
    catch (e) { }
    let A = S.a, images = Array.isArray(S.img) ? S.img.filter(x => typeof x === 'string').slice(0, 2) : [], view = 'home', step = 0;
    /* tải lại trang: mở lại đúng chỗ đang làm, không quay về đầu */
    if (['form', 'review', 'done'].includes(S.view) && Object.keys(A).length || S.view === 'form') {
        view = S.view;
        step = Math.max(0, +S.step || 0);
        if (view === 'done' && !S.completed)
            view = 'review';
    }
    const AGREE_V = 2; /* đổi số này khi thoả thuận thay đổi để mọi người đồng ý lại */
    const agreed = () => !!S.agreedAt && S.agreeV === AGREE_V;
    const save = () => { S.a = A; try {
        localStorage.setItem(KEY, JSON.stringify(S));
    }
    catch (e) {
        try {
            const t = Object.assign({}, S, { img: [] });
            localStorage.setItem(KEY, JSON.stringify(t));
        }
        catch (_) { }
    } };
    const steps = () => Object.keys(SECS).filter(s => secVisible(s, A));
    const filled = v => Array.isArray(v) ? v.length > 0 : v !== '' && v != null && !(typeof v === 'string' && !v.trim());
    const answered = q => filled(A[q.k]);
    function missing(q) {
        const m = [];
        if (!q.opt && !answered(q))
            m.push(q.k);
        if (q.d && A[q.k] === q.d.when && !filled(A[q.k + '_d']))
            m.push(q.k + '_d');
        if (q.note && !q.note.opt && !filled(A[q.k + '_note']))
            m.push(q.k + '_note');
        return m;
    }
    /* ===== thông tin thiết bị ===== */
    let vid = '';
    try {
        vid = localStorage.getItem('lgbt-vid') || '';
        if (!vid) {
            vid = uid();
            localStorage.setItem('lgbt-vid', vid);
        }
    }
    catch (e) {
        vid = uid();
    }
    function device() {
        var _a;
        const ua = navigator.userAgent || '', tp = navigator.maxTouchPoints || 0;
        const os = /iPhone|iPod/.test(ua) ? 'iOS' : /iPad/.test(ua) || (/Macintosh/.test(ua) && tp > 1) ? 'iPadOS' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /CrOS/.test(ua) ? 'ChromeOS' : /Mac OS X|Macintosh/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Khác';
        const browser = /Zalo/i.test(ua) ? 'Zalo' : /FBAN|FBAV|FB_IAB/.test(ua) ? 'Facebook' : /Instagram/.test(ua) ? 'Instagram' : /TikTok|musical_ly/i.test(ua) ? 'TikTok' : /Edg\//.test(ua) ? 'Edge' : /OPR\/|Opera/.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /CocCoc|coc_coc/i.test(ua) ? 'Cốc Cốc' : /CriOS|Chrome\//.test(ua) ? 'Chrome' : /FxiOS|Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Khác';
        const type = os === 'iPadOS' || /Tablet/.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua)) ? 'Máy tính bảng' : /Mobi|iPhone|Android/.test(ua) ? 'Điện thoại' : 'Máy tính';
        return { ua: ua.slice(0, 300), os, browser, type, screen: `${screen.width}x${screen.height}`, viewport: `${innerWidth}x${innerHeight}`, dpr: devicePixelRatio || 1,
            lang: navigator.language || '', langs: (navigator.languages || []).slice(0, 4).join(', '), tz: Intl.DateTimeFormat().resolvedOptions().timeZone || '', touch: tp,
            cores: navigator.hardwareConcurrency || null, mem: navigator.deviceMemory || null, net: ((_a = navigator.connection) === null || _a === void 0 ? void 0 : _a.effectiveType) || '', referrer: (document.referrer || '').slice(0, 200),
            theme: document.documentElement.classList.contains('dark') ? 'tối' : 'sáng' };
    }
    const post = (url, body) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (API)
        post('/api/track', { vid, device: device(), referrer: (document.referrer || '').slice(0, 200) }).catch(() => { });
    /* ===== ảnh thật: gốm Bát Tràng trên Wikimedia Commons (CC BY-SA 4.0) ===== */
    const PH = { home: ['e/ea/Bat-Trang-Ceramic-Village16.jpg', 0, '50% 40%'], A: ['8/8b/Bat-Trang-Ceramic-Village7.jpg', 0], B: ['0/0b/Bat-Trang-Ceramic-Village15.jpg', 0, '50% 35%'], C: ['b/ba/Bat-Trang-Ceramic-Village3.jpg', 0],
        D: ['9/99/Bat-Trang-Ceramic-Village12.jpg', 0], E: ['c/c0/Bat-Trang-Ceramic-Village13.jpg', 0], F: ['a/a5/Bat-Trang-Ceramic-Village11.jpg', 0], G: ['6/6e/Bat_Trang_pottery_and_ceramics_village_in_2016_20.jpg', 1],
        H: ['1/10/Bat-Trang-Ceramic-Village8.jpg', 0], rv: ['5/5b/Bat-Trang-Ceramic-Village5.jpg', 0], done: ['0/09/Bat-Trang-Ceramic-Village4.jpg', 0], adm: ['9/99/Bat-Trang-Ceramic-Village12.jpg', 0] };
    const AUTH = ['Steven C. Price', 'Vuong Tri Binh'];
    function scene(k) {
        const [p, au, pos] = PH[k] || PH.home, f = p.split('/')[2], w = innerWidth < 700 ? 960 : 1280;
        return `<div class="ph" style="background-image:url('https://thumb.wikimedia.org/wikipedia/commons/thumb/${p}/${w}px-${f}');background-position:${pos || '50% 50%'}"></div><a class="credit" href="https://commons.wikimedia.org/wiki/File:${f}" target="_blank" rel="noopener" title="${esc(AUTH[au])} · CC BY-SA 4.0">📷 ${esc(AUTH[au])} · CC BY-SA 4.0</a>`;
    }
    /* ===== trang chào ===== */
    function home() {
        const resume = Object.keys(A).length > 0 && !S.completed;
        main.innerHTML = `<div class="card"><div class="hero" style="min-height:340px">${scene('home')}<div class="tx"><span class="kick">${tr('kick')}</span><h1>${tr('h1')}</h1><p>${tr('lead')}</p></div></div>
  <div class="body"><div class="hello"><h3>${tr('hello')}</h3>${tr('intro')}</div>
  <div class="feats">
   <div class="feat"><div class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></svg></div><b>${tr('f1')}</b><span>${tr('f1s', { n: Q.length })}</span></div>
   <div class="feat"><div class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg></div><b>${tr('f2')}</b><span>${tr('f2s')}</span></div>
   <div class="feat"><div class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M21 17l-5-5-8 7"/></svg></div><b>${tr('f3')}</b><span>${tr('f3s')}</span></div>
  </div>
  <div class="center"><button class="btn pri big" id="start" type="button">${tr(S.completed ? 'startReview' : resume ? 'startResume' : 'start')} →</button>
  ${S.completed || resume ? ` <button class="btn" id="fresh" type="button">${tr('fresh')}</button>` : ''}<span class="hslot" aria-hidden="true"></span></div>
  <p class="consent">${tr('consent')}</p><p class="privacy">${tr('privacy')}</p>${S.reached || S.completed ? `<p class="center" style="margin-top:12px"><button class="btn sm" id="wd" type="button">${tr('withdraw')}</button></p>` : ''}<p class="good center" id="wdMsg" role="status">${esc(wdNote)}</p></div></div>`;
        wdNote = '';
        $('start').onclick = () => { if (!agreed()) {
            view = 'agree';
            return render();
        } goSurvey(); };
        bindWithdraw();
        if ($('fresh'))
            $('fresh').onclick = () => { flush(); S = { a: {}, rid: uid(), startedAt: Date.now(), reached: 0, completed: false }; A = S.a; images = []; save(); render(); };
        say(cheerTxt('A'), 6000);
    }
    /* ===== từng phần ===== */
    function optHTML(q) {
        const k = q.k, v = A[k], L = tq(q);
        if (q.t === 'scale' || q.t === 'nps') {
            const vals = q.t === 'nps' ? [...Array(11).keys()] : [1, 2, 3, 4, 5];
            return `<div class="scale${q.t === 'nps' ? ' n11' : ''}" role="radiogroup">${vals.map(x => `<label><input type="radio" name="${k}" value="${x}"${v === x ? ' checked' : ''} aria-label="${x}"><span>${x}</span></label>`).join('')}</div><div class="ends"><span>${vals[0]} = ${esc(L.lo)}</span><span>${vals[vals.length - 1]} = ${esc(L.hi)}</span></div>`;
        }
        if (q.t === 'select') {
            let os = q.o;
            if (q.sortL && LANG !== 'vi') {
                const c = new Intl.Collator(LANG === 'zh' ? 'zh-Hans' : LANG), m = os.slice(1, -1).sort((x, y) => c.compare(L.opt(x), L.opt(y)));
                os = [os[0]].concat(m, [os[os.length - 1]]);
            } /* xếp quốc gia theo ngôn ngữ đang xem, Việt Nam đầu, Khác cuối */
            return `<select name="${k}"><option value="">${esc(L.ph)}</option>${os.map(o => `<option value="${esc(o)}"${v === o ? ' selected' : ''}>${esc(L.opt(o))}</option>`).join('')}</select>`;
        }
        if (q.t === 'short')
            return `<input type="text" name="${k}" maxlength="500" value="${esc(v || '')}" placeholder="${esc(L.ph || tr('short'))}">`;
        if (q.t === 'long')
            return `<textarea name="${k}" rows="5" maxlength="4000" placeholder="${esc(L.ph || '')}">${esc(v || '')}</textarea>`;
        const multi = q.t === 'multi';
        return `<div class="opts">${q.o.map(o => `<label class="opt"><input type="${multi ? 'checkbox' : 'radio'}" name="${k}" value="${esc(o)}"${(multi ? (v || []).includes(o) : v === o) ? ' checked' : ''}><i></i><span>${esc(L.opt(o))}</span></label>`).join('')}</div>`;
    }
    function qHTML(q) {
        const k = q.k, L = tq(q);
        return `<div class="q${answered(q) ? ' on' : ''}" id="q-${k}"${qVisible(q, A) ? '' : ' hidden'}>
   <p><b class="num">${q.n}</b><span>${esc(L.q)} ${q.opt ? `<small class="optag">${tr('optional')}</small>` : '<em title="' + tr('required') + '">*</em>'}</span></p>${L.hint ? `<div class="hint">${esc(L.hint)}</div>` : ''}${optHTML(q)}
   ${q.d ? `<div class="sub" id="d-${k}"${A[k] === q.d.when ? '' : ' hidden'}><label for="${k}_d">${esc(L.dl)} *</label><textarea id="${k}_d" name="${k}_d" rows="2" maxlength="1500">${esc(A[k + '_d'] || '')}</textarea></div>` : ''}
   ${q.note ? `<div class="sub"><label for="${k}_note">${esc(L.nl)} ${q.note.opt ? `<small class="optag">${tr('optional')}</small>` : '*'}</label><input type="text" id="${k}_note" name="${k}_note" maxlength="500" value="${esc(A[k + '_note'] || '')}" placeholder="${esc(L.np || '')}"></div>` : ''}
   ${q.img ? `<div class="drop"><label class="btn" for="file">${tr('attach')}</label><input id="file" type="file" accept="image/*" multiple hidden><span class="small" id="imgNote">${tr('imgOpt', { n: MAX_IMG })}</span><div class="thumbs" id="thumbs"></div></div>` : ''}
   <p class="need" hidden>${tr('needQ')}</p></div>`;
    }
    function form() {
        const ss = steps();
        if (step >= ss.length)
            step = ss.length - 1;
        const s = ss[step], X = sec(s);
        main.innerHTML = `<div class="card"><div class="hero">${scene(s)}<div class="tx"><span class="kick">${tr('part', { i: step + 1, n: ss.length })}</span><h2>${tr('partS', { s })}: ${esc(X.t)}</h2><p>${esc(X.d)}</p></div></div><div class="quote">${esc(X.q)}</div></div>
   <p class="legend">${tr('legend')}</p><form id="f" novalidate>${Q.filter(q => q.s === s).map(qHTML).join('')}</form><p class="msg" id="err" role="alert"></p><p class="savest" id="saveSt" aria-live="polite"></p>`;
        $('step').innerHTML = ss.map((x, i) => `<i class="${i < step ? 'done' : i === step ? 'cur' : ''}" title="${tr('partS', { s: x })}">${x}</i>`).join('') + `<span>${tr('part', { i: step + 1, n: ss.length })}</span>`;
        $('prev').textContent = tr(step === 0 ? 'home' : 'back');
        $('next').textContent = tr(step === ss.length - 1 ? 'toReview' : 'next');
        secDone = sectionComplete(s);
        cheer(cheerTxt(s));
        const f = $('f');
        f.addEventListener('input', onInput);
        f.addEventListener('change', onInput);
        f.addEventListener('submit', e => e.preventDefault());
        drawThumbs();
        setSave(S.saveState || '');
    }
    function onInput(e) {
        const el = e.target;
        if (el.id === 'file') {
            if (e.type === 'change')
                addImgs(el);
            return;
        }
        const name = el.name;
        if (!name)
            return;
        const base = name.replace(/_(d|note)$/, ''), q = Q.find(x => x.k === base);
        if (!q)
            return;
        const was = !missing(q).length;
        if (name !== base)
            A[name] = el.value;
        else if (q.t === 'multi')
            A[name] = [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(x => x.value);
        else if (q.t === 'scale' || q.t === 'nps')
            A[name] = Number(el.value);
        else
            A[name] = el.value;
        const box = $('q-' + base);
        box.classList.toggle('on', answered(q));
        if (!missing(q).length) {
            box.classList.remove('bad');
            box.querySelector('.need').hidden = true;
        }
        if (q.d)
            $('d-' + base).hidden = A[base] !== q.d.when;
        Q.forEach(x => { const b = $('q-' + x.k); if (b)
            b.hidden = !qVisible(x, A); }); /* câu phụ thuộc: chỉ hiện khi hợp với câu trả lời trước */
        markDirty();
        meter();
        if (!was && !missing(q).length) {
            if (!secDone && sectionComplete(q.s)) {
                secDone = true;
                cheer(pick('sec'), true);
            }
            else if ((q.t === 'scale' && A[base] <= 2) || (q.t === 'nps' && A[base] <= 4))
                cheer(pick('low'));
            else if ((q.t === 'scale' && A[base] >= 4) || (q.t === 'nps' && A[base] >= 9))
                cheer(pick('high'));
            else
                cheer(pick('ans'));
        }
    }
    const sectionComplete = s => Q.filter(x => x.s === s && qVisible(x, A)).every(x => !missing(x).length);
    let secDone = false;
    function meter() {
        const vis = Q.filter(q => qVisible(q, A) && !q.opt), d = vis.filter(answered).length, p = vis.length ? Math.round(d / vis.length * 100) : 0;
        $('pct').textContent = p + '%';
        $('cnt').textContent = `(${d}/${vis.length})`;
        $('barFill').style.width = p + '%';
    }
    function checkSection(s) {
        let first = null;
        for (const q of Q.filter(x => x.s === s && qVisible(x, A))) {
            const m = missing(q), box = $('q-' + q.k);
            if (!box)
                continue;
            box.classList.toggle('bad', m.length > 0);
            const nd = box.querySelector('.need');
            nd.hidden = !m.length;
            if (m.length) {
                nd.textContent = tr(m.includes(q.k) ? 'needQ' : 'needD');
                if (!first)
                    first = box;
            }
        }
        return first;
    }
    /* lưu từng lượt: mỗi lần chuyển phần gửi bản dở dang */
    function sync(status, keep) {
        if (!API)
            return Promise.resolve({ ok: false, status: 0 });
        const ans = {};
        for (const q of Q) {
            if (!qVisible(q, A))
                continue;
            const v = A[q.k];
            ans[q.k] = v === undefined ? (q.t === 'multi' ? [] : '') : v;
            if (q.d)
                ans[q.k + '_d'] = v === q.d.when ? String(A[q.k + '_d'] || '').trim() : '';
            if (q.note)
                ans[q.k + '_note'] = String(A[q.k + '_note'] || '').trim();
        }
        const body = { id: S.rid, vid, status, final: !!S.wantComplete, consent: { v: S.agreeV || 0, at: S.agreedAt || 0 }, reached: S.reached, startedAt: S.startedAt, answers: ans, device: device(), lang: LANG };
        if (status === 'complete')
            body.images = images.slice(0, MAX_IMG);
        const json = JSON.stringify(body);
        /* mạng treo thì bỏ sau 25 giây để còn gửi lại, không kẹt mãi ở “Đang gửi” */
        const ac = typeof AbortController === 'function' ? new AbortController() : null, t = ac && setTimeout(() => ac.abort(), 25000);
        const p = fetch('/api/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: json, signal: ac ? ac.signal : undefined, keepalive: !!keep && new Blob([json]).size < 60000 });
        const off = () => clearTimeout(t);
        p.then(off, off);
        return p;
    }
    /* ===== lưu liên tục: tự lưu khi đang trả lời, tự gửi lại khi mất mạng ===== */
    let saveT = 0, retryT = 0, retryN = 0, saving = null, rev = 0;
    function setSave(k) { S.saveState = k; const el = $('saveSt'); if (el) {
        el.textContent = k ? tr(k) : '';
        el.className = 'savest ' + (k || '');
    } }
    function markDirty() { rev++; S.dirty = true; save(); clearTimeout(saveT); saveT = setTimeout(() => flush(), 2500); setSave('saveWait'); }
    const allMissing = () => steps().some(s => Q.some(q => q.s === s && qVisible(q, A) && missing(q).length));
    /* rev tăng mỗi khi câu trả lời đổi: phần sửa trong lúc đang gửi vẫn còn "dirty" để gửi tiếp */
    async function flush(keep) {
        clearTimeout(saveT);
        if (saving && !keep) {
            await saving;
            return flush();
        } /* chờ lượt đang gửi xong rồi gửi bản mới nhất; rời trang thì gửi ngay */
        if (!API || !(S.dirty || S.wantComplete) || !Object.keys(A).length)
            return null;
        const form = S, sent = rev, want = !!S.wantComplete, status = S.completed || want ? 'complete' : 'partial';
        if (status === 'complete' && allMissing()) {
            setSave('saveLocal');
            return null;
        }
        setSave('saving');
        const job = sync(status, keep).catch(() => null);
        saving = job;
        const r = await job;
        if (saving === job)
            saving = null;
        if (S !== form)
            return r; /* phiếu này đã được xoá hoặc thay bằng phiếu mới */
        if (r && r.ok) {
            if (rev === sent)
                S.dirty = false;
            retryN = 0;
            clearTimeout(retryT);
            if (want && S.wantComplete) {
                S.wantComplete = false;
                S.completed = true;
                S.submittedAt = Date.now();
                if (view === 'review') {
                    save();
                    view = 'done';
                    render();
                }
            }
            save();
            setSave(S.dirty ? 'saveWait' : 'saved');
            return r;
        }
        if (r && r.status === 428) {
            S.agreedAt = 0;
            S.wantComplete = false;
            save();
            setSave('saveLocal');
            if (view === 'form' || view === 'review') {
                view = 'agree';
                render();
            }
            return r;
        }
        if (r && r.status >= 400 && r.status < 500 && r.status !== 429 && r.status !== 408) {
            if (rev === sent)
                S.dirty = false;
            S.wantComplete = false;
            save();
            setSave('saveBad');
            return r;
        }
        retryN++;
        clearTimeout(retryT);
        retryT = setTimeout(() => flush(), Math.min(120000, 5000 * Math.pow(2, Math.min(retryN, 5))));
        setSave('saveOffline');
        save();
        return r;
    }
    addEventListener('online', () => flush());
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden')
        flush(true); });
    $('prev').onclick = () => { if (view === 'review') {
        view = 'form';
        step = steps().length - 1;
        return render();
    } if (view !== 'form')
        return; if (step === 0)
        view = 'home';
    else
        step--; render(); };
    $('next').onclick = async () => {
        if (view === 'review')
            return submit();
        if (view !== 'form')
            return;
        const ss = steps(), bad = checkSection(ss[step]);
        if (bad) {
            $('err').textContent = tr('needAll');
            bad.scrollIntoView({ behavior: 'smooth', block: 'center' });
            grumble(pick('miss'));
            return;
        }
        S.reached = Math.max(S.reached || 0, step + 1);
        rev++;
        S.dirty = true;
        save();
        flush();
        if (step < ss.length - 1) {
            step++;
            render();
        }
        else {
            view = 'review';
            render();
        }
    };
    /* ảnh */
    function loadImg(file) { return new Promise((res, rej) => { const u = URL.createObjectURL(file), im = new Image(); im.onload = () => { res(im); URL.revokeObjectURL(u); }; im.onerror = rej; im.src = u; }); }
    async function shrink(file) {
        const im = await loadImg(file);
        let w = Math.min(1200, im.naturalWidth), q = .72, out = '';
        for (let i = 0; i < 9; i++) {
            const c = document.createElement('canvas');
            c.width = w;
            c.height = Math.round(im.naturalHeight * w / im.naturalWidth);
            const x = c.getContext('2d');
            x.fillStyle = '#fff';
            x.fillRect(0, 0, c.width, c.height);
            x.drawImage(im, 0, 0, c.width, c.height);
            out = c.toDataURL('image/jpeg', q);
            if (out.length < 100000)
                break;
            if (q > .45)
                q -= .1;
            else
                w = Math.round(w * .8);
        }
        return out;
    }
    async function addImgs(el) {
        const files = [...el.files].filter(f => f.type.startsWith('image/'));
        el.value = '';
        $('imgNote').textContent = tr('imgBusy');
        let bad = 0;
        for (const f of files) {
            if (images.length >= MAX_IMG)
                break;
            try {
                images.push(await shrink(f));
            }
            catch (e) {
                bad++;
            }
        }
        S.img = images;
        markDirty();
        if ($('imgNote'))
            $('imgNote').textContent = tr(bad ? 'imgBad' : images.length >= MAX_IMG ? 'imgFull' : 'imgOpt', { n: MAX_IMG });
        drawThumbs();
    }
    function drawThumbs() {
        const t = $('thumbs');
        if (!t)
            return;
        t.innerHTML = images.map((_, i) => `<div class="thumb"><img alt="${tr('img')} ${i + 1}"><button type="button" data-rm="${i}" aria-label="${tr('rm')} ${i + 1}">×</button></div>`).join('');
        t.querySelectorAll('img').forEach((im, i) => im.src = images[i]);
        t.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { images.splice(+b.dataset.rm, 1); S.img = images; markDirty(); drawThumbs(); });
    }
    /* ===== rút lại phiếu ===== */
    let wdNote = '';
    function bindWithdraw() {
        const b = $('wd');
        if (!b)
            return;
        b.onclick = async () => {
            if (b.dataset.sure !== '1') {
                b.dataset.sure = '1';
                b.textContent = tr('withdrawSure');
                b.classList.add('clay');
                return;
            }
            b.disabled = true;
            /* chờ lượt lưu đang gửi, nếu không nó sẽ ghi lại phiếu vừa xoá */
            clearTimeout(saveT);
            clearTimeout(retryT);
            if (saving)
                await saving;
            const pend = [S.dirty, S.wantComplete];
            S.dirty = S.wantComplete = false;
            let ok = !API;
            if (API) {
                try {
                    ok = (await post('/api/submit', { id: S.rid, status: 'withdraw' })).ok;
                }
                catch (e) {
                    ok = false;
                }
            }
            if (!ok) {
                [S.dirty, S.wantComplete] = pend;
                save();
                b.disabled = false;
                if ($('wdMsg'))
                    $('wdMsg').textContent = tr('withdrawFail');
                return;
            }
            S = { a: {}, rid: uid(), startedAt: Date.now(), reached: 0, completed: false };
            A = S.a;
            images = [];
            save();
            wdNote = tr('withdrawn');
            view = 'home';
            render();
        };
    }
    function goSurvey() { if (S.completed) {
        view = 'review';
    }
    else {
        view = 'form';
        step = Math.min(S.reached || 0, steps().length - 1);
    } render(); }
    /* màn hình thoả thuận: phải đánh dấu đồng ý mới vào được phiếu */
    function agreeView() {
        const P = I.POL || {}, i = LI[LANG], html = (P.agree || [])[i] || (P.agree || [])[0] || '', up = (P.updated || [])[i] || '';
        main.innerHTML = `<div class="card"><div class="hero" style="min-height:220px">${scene('home')}<div class="tx"><span class="kick">${tr('agreeKick')}</span><h1>${tr('agreeH')}</h1><p>${tr('agreeP')}</p></div></div>
   <div class="body"><div class="agreebox doc" tabindex="0" role="document" aria-label="${esc(tr('agreeH'))}">${html}<p class="upd">${esc(up)}</p></div>
   <label class="agreechk"><input type="checkbox" id="agChk"><span>${tr('agreeChk')}</span></label>
   <p class="msg" id="agErr" role="alert"></p>
   <div class="agreebtns"><button class="btn" type="button" id="agNo">${tr('agreeNo')}</button><button class="btn pri big" type="button" id="agGo" aria-disabled="true">${tr('agreeGo')}</button></div></div></div>`;
        const chk = $('agChk'), go = $('agGo'), upd = () => { go.setAttribute('aria-disabled', chk.checked ? 'false' : 'true'); go.classList.toggle('off', !chk.checked); if (chk.checked)
            $('agErr').textContent = ''; };
        chk.onchange = upd;
        upd();
        go.onclick = () => {
            if (!chk.checked) {
                $('agErr').textContent = tr('agreeNeed');
                chk.focus();
                grumble(pick('miss'));
                return;
            }
            S.agreedAt = Date.now();
            S.agreeV = AGREE_V;
            if (Object.keys(A).length)
                S.dirty = true;
            save();
            cheer(pick('sec'));
            goSurvey();
        };
        $('agNo').onclick = () => { view = 'home'; render(); };
    }
    function policy(kind) {
        const P = I.POL || {}, i = LI[LANG], html = (P[kind] || [])[i] || (P[kind] || [])[0] || '', up = (P.updated || [])[i] || '';
        main.innerHTML = `<div class="card"><div class="body doc">${html}<p class="upd">${esc(up)}</p>${kind === 'agree' && agreed() ? `<p class="good">${esc(tr('agreeDone', { t: new Date(S.agreedAt).toLocaleString(LANG === 'zh' ? 'zh-CN' : LANG) }))}</p>` : ''}<p style="margin-top:22px"><a class="btn pri" href="#">${tr('backHome')}</a></p></div></div>`;
    }
    /* ===== xem lại & gửi ===== */
    const show = (q, a, L) => { const v = a[q.k], f = L ? L.opt : (x => x); const s = Array.isArray(v) ? v.map(f).join(', ') : String(typeof v === 'string' ? f(v) : (v !== null && v !== void 0 ? v : '')); const x = [q.d && v === q.d.when ? a[q.k + '_d'] : '', q.note ? a[q.k + '_note'] : ''].filter(Boolean).join(' · '); return (s || '–') + (x ? ' — ' + x : ''); };
    function review() {
        const ss = steps();
        main.innerHTML = `<div class="card"><div class="hero" style="min-height:220px">${scene('rv')}<div class="tx"><span class="kick">${tr('rvKick')}</span><h2>${tr('rvH')}</h2><p>${tr('rvP')} ${tr(S.completed ? 'rvUpd' : 'rvSend')}</p></div></div><div class="body">
   ${ss.map((s, i) => `<section class="rv"><header><h3>${tr('partS', { s })}: ${esc(sec(s).t)}</h3><button class="btn sm" type="button" data-edit="${i}">${tr('edit')}</button></header><dl>${Q.filter(q => q.s === s && qVisible(q, A)).map(q => { const L = tq(q); return `<dt>${q.n}. ${esc(L.q)}</dt><dd>${esc(show(q, A, L))}</dd>`; }).join('')}</dl></section>`).join('')}
   ${images.length ? `<p class="small">${tr('withImgs', { n: images.length })}</p>` : ''}<p class="msg" id="err" role="alert"></p></div></div>`;
        main.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { view = 'form'; step = +b.dataset.edit; render(); });
        $('step').innerHTML = ss.map(x => `<i class="done">${x}</i>`).join('') + `<span>${tr('rvMid')}</span>`;
        $('prev').textContent = tr('back');
        $('next').textContent = tr(S.completed ? 'update' : 'submit');
        cheer(cheerTxt('review'));
    }
    async function submit() {
        const ss = steps();
        for (const [i, s] of ss.entries()) {
            if (Q.some(q => q.s === s && qVisible(q, A) && missing(q).length)) {
                view = 'form';
                step = i;
                render();
                checkSection(s);
                $('err').textContent = tr('secMiss');
                grumble(pick('miss'));
                return;
            }
        }
        const b = $('next'), err = $('err');
        err.textContent = '';
        b.disabled = true;
        b.textContent = tr('sending');
        if (!API) {
            err.textContent = tr('errNone');
            b.disabled = false;
            b.textContent = tr(S.completed ? 'update' : 'submit');
            return;
        }
        S.wantComplete = true;
        S.dirty = true;
        save();
        clearTimeout(retryT);
        retryN = 0;
        const r = await flush();
        if (view !== 'review')
            return; /* đã chuyển sang trang cảm ơn */
        b.disabled = false;
        b.textContent = tr(S.completed ? 'update' : 'submit');
        if (r && r.status === 422) {
            err.textContent = tr('secMiss');
        }
        else if (r && r.status === 503) {
            S.wantComplete = false;
            save();
            err.textContent = tr('errNone');
        }
        else if (!r || !r.ok) {
            err.textContent = tr('errQueued');
        }
    }
    function done() {
        main.innerHTML = `<div class="card"><div class="hero" style="min-height:260px">${scene('done')}<div class="tx"><span class="kick">${tr('dKick')}</span><h1>${tr('dH')}</h1><p>${tr('dP')}</p></div></div>
   <div class="body center" style="margin-top:0"><a class="btn pri" href="https://lgbt-nine.vercel.app" target="_blank" rel="noopener">${tr('dBack')}</a> <button class="btn" id="edit" type="button">${tr('dEdit')}</button> <button class="btn" id="again" type="button">${tr('fresh')}</button><span class="hslot" aria-hidden="true"></span><p style="margin-top:14px"><button class="btn sm" id="wd" type="button">${tr('withdraw')}</button></p><p class="msg" id="wdMsg" role="status"></p></div></div>`;
        bindWithdraw();
        cheer(cheerTxt('done'), true);
        burst();
        $('edit').onclick = () => { view = 'review'; render(); };
        $('again').onclick = () => { S = { a: {}, rid: uid(), startedAt: Date.now(), reached: 0, completed: false }; A = S.a; images = []; save(); view = 'home'; render(); };
    }
    /* ===================== QUẢN TRỊ ===================== */
    let ADM = { key: '', resp: [], visits: [], tab: 'tong-quan', f: { status: 'complete', role: '', age: '', days: '' }, search: '', c: { q: 'q1', by: '', type: 'bar', mode: 'cnt' }, p: { r: 'q1', c: 'age', m: 'cnt' } };
    try {
        ADM.tok = sessionStorage.getItem('lgbt-admin-tok') || '';
        sessionStorage.removeItem('lgbt-admin');
        const u = JSON.parse(sessionStorage.getItem('lgbt-admin-ui') || 'null');
        if (u) {
            if (typeof u.tab === 'string')
                ADM.tab = u.tab;
            if (u.f)
                Object.assign(ADM.f, u.f);
            if (u.c)
                Object.assign(ADM.c, u.c);
            if (u.p)
                Object.assign(ADM.p, u.p);
        }
    }
    catch (e) { }
    const admUI = () => { try {
        sessionStorage.setItem('lgbt-admin-ui', JSON.stringify({ tab: ADM.tab, f: ADM.f, c: ADM.c, p: ADM.p }));
    }
    catch (e) { } };
    /* tự cập nhật số liệu mỗi 60 giây khi đang mở trang quản trị (không làm mất chỗ đang xem) */
    let admTimer = 0;
    function admAuto() { clearInterval(admTimer); admTimer = setInterval(() => { if (location.hash !== '#quan-tri' || !ADM.tok) {
        clearInterval(admTimer);
        return;
    } if (document.hidden || main.querySelector('details[open]') || (document.activeElement && /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)))
        return; loadAdmin(true); }, 60000); }
    const admH = () => ADM.tok ? { 'x-admin-token': ADM.tok } : { 'x-admin-key': ADM.key };
    function admOut(msg) { try {
        sessionStorage.removeItem('lgbt-admin-tok');
    }
    catch (e) { } ADM.tok = ''; ADM.key = ''; adminGate(msg); }
    function adminGate(msg) {
        main.innerHTML = `<div class="card"><div class="hero" style="min-height:200px">${scene('adm')}<div class="tx"><span class="kick">QUẢN TRỊ VIÊN</span><h1>Khu vực quản trị</h1><p>Nhập mật khẩu để xem phân tích và xuất dữ liệu khảo sát.</p></div></div>
   <div class="body"><form id="lg" class="tools"><input type="password" id="pw" placeholder="Mật khẩu quản trị" autocomplete="current-password" style="max-width:320px"><button class="btn pri" type="submit">Đăng nhập</button><a class="btn" href="#">← Về phiếu khảo sát</a></form><p class="msg">${esc(msg || '')}</p></div></div>`;
        $('lg').onsubmit = e => { e.preventDefault(); const v = $('pw').value.trim(); if (v) {
            ADM.key = v;
            ADM.tok = '';
            loadAdmin();
        } };
        $('pw').focus();
    }
    async function loadAdmin(quiet) {
        if (!API)
            return adminGate('Trang quản trị chỉ chạy trên bản đã đưa lên Vercel.');
        const y = scrollY;
        if (quiet !== true)
            main.innerHTML = '<div class="card"><div class="body">Đang tải dữ liệu…</div></div>';
        try {
            const r = await fetch('/api/results', { headers: admH(), cache: 'no-store' });
            if (location.hash !== '#quan-tri')
                return; /* đã rời trang quản trị trong lúc tải */
            if (r.status === 429)
                return admOut('Nhập sai quá nhiều lần. Vui lòng thử lại sau 15 phút.');
            if (r.status === 401)
                return admOut(ADM.tok ? 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.' : 'Sai mật khẩu, thử lại nhé.');
            if (r.status === 503)
                return adminGate('Chưa nối nơi lưu dữ liệu (Upstash Redis) trên Vercel.');
            if (!r.ok)
                throw 0;
            const j = await r.json();
            if (location.hash !== '#quan-tri')
                return;
            ADM.resp = Array.isArray(j.responses) ? j.responses : [];
            ADM.visits = Array.isArray(j.visits) ? j.visits : [];
            ADM.resp.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
            const ipN = new Map();
            ADM.resp.forEach(r => { var _a; const h = (_a = r.geo) === null || _a === void 0 ? void 0 : _a.ipHash; if (h)
                ipN.set(h, (ipN.get(h) || 0) + 1); });
            ADM.resp.forEach(r => { var _a; const w = []; if (r.status === 'complete' && r.durationSec > 0 && r.durationSec < 60)
                w.push('làm xong dưới 1 phút'); const n = ipN.get((_a = r.geo) === null || _a === void 0 ? void 0 : _a.ipHash) || 0; if (n > 5)
                w.push(n + ' phiếu cùng một mạng (có thể là wifi chung)'); r._sus = w; r._ok = !!(r.review && r.review.ok); r._flag = w.length > 0 && !r._ok; });
            if (j.token) {
                ADM.tok = j.token;
                ADM.key = '';
                try {
                    sessionStorage.setItem('lgbt-admin-tok', j.token);
                }
                catch (e) { }
            }
            ADM.at = Date.now();
            drawAdmin();
            if (quiet === true)
                scrollTo(0, y);
            admAuto();
        }
        catch (e) {
            if (quiet === true || location.hash !== '#quan-tri')
                return;
            adminGate('Không tải được dữ liệu, thử lại sau ít phút.');
        }
    }
    const LNAME = { vi: 'Tiếng Việt', en: 'English', zh: '中文' };
    const pct = (x, t) => t ? Math.round(x / t * 100) : 0;
    const fmt = n => typeof n === 'number' ? n.toLocaleString('vi-VN', { maximumFractionDigits: 2 }) : n;
    const dstr = t => { if (!t)
        return ''; const d = new Date(t); return d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }); };
    const dkey = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
    const bars = (list, t, cls = '') => list.map(([k, c, lab]) => `<div class="row ${cls}"><span>${esc(k)}</span><span class="t"><i style="width:${Math.max(0, Math.min(100, t ? c / t * 100 : 0))}%"></i></span><span class="v">${esc(lab !== null && lab !== void 0 ? lab : (c + ' · ' + pct(c, t) + '%'))}</span></div>`).join('');
    const count = (arr, f) => { const m = new Map(); for (const x of arr) {
        const v = f(x);
        for (const k of [].concat(v)) {
            if (k === '' || k == null)
                continue;
            m.set(k, (m.get(k) || 0) + 1);
        }
    } return [...m.entries()].sort((a, b) => b[1] - a[1]); };
    const ans = (r, k) => { var _a; return (_a = r.answers) === null || _a === void 0 ? void 0 : _a[k]; };
    const has = (r, k) => filled(ans(r, k));
    function filtered() {
        const f = ADM.f, now = Date.now();
        return ADM.resp.filter(r => (!f.status || r.status === f.status) && (!f.role || ans(r, 'q1') === f.role) && (!f.age || ans(r, 'age') === f.age) && (!f.days || (now - (r.startedAt || 0)) <= +f.days * 864e5));
    }
    function stats(vals) { const n = vals.length; if (!n)
        return { n: 0 }; const s = [...vals].sort((a, b) => a - b), avg = vals.reduce((x, y) => x + y, 0) / n, med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; return { n, avg, med }; }
    function npsOf(rows) { const v = rows.filter(r => has(r, 'q29')).map(r => Number(ans(r, 'q29'))); if (!v.length)
        return null; const p = v.filter(x => x >= 9).length, d = v.filter(x => x <= 6).length; return { score: Math.round((p - d) / v.length * 100), p, d, n: v.length, passive: v.length - p - d }; }
    function drawAdmin() {
        const T = [['tong-quan', 'Tổng quan'], ['bieu-do', 'Biểu đồ & Pivot'], ['tung-cau', 'Phân tích từng câu'], ['so-sanh', 'Phân tích chung'], ['thiet-bi', 'Thiết bị & truy cập'], ['phieu', 'Danh sách phiếu'], ['xuat', 'Xuất file']];
        const roles = ['Người mua', 'Người bán', 'Cả hai', 'Chỉ xem thử'], ages = Q.find(q => q.k === 'age').o;
        main.innerHTML = `<div class="card"><div class="hero" style="min-height:170px">${scene('adm')}<div class="tx"><span class="kick">QUẢN TRỊ VIÊN</span><h1>Bảng phân tích khảo sát</h1><p>${ADM.resp.length} lượt trả lời · ${ADM.visits.length} thiết bị truy cập · cập nhật lúc ${esc(dstr(ADM.at || Date.now()).split(' ').pop())} (tự làm mới mỗi phút)</p></div></div>
   <div class="body"><div class="tools" style="justify-content:space-between"><div class="tabs" role="tablist">${T.map(([id, l]) => `<button type="button" role="tab" data-tab="${id}" class="${ADM.tab === id ? 'on' : ''}">${l}</button>`).join('')}</div>
   <div class="tools"><button class="btn sm pri" id="xl" type="button">Xuất Excel</button><button class="btn sm" id="reload" type="button">Tải lại</button><button class="btn sm" id="logout" type="button">Đăng xuất</button></div></div>
   <div class="filters"><label>Trạng thái<select id="fs"><option value="complete">Đã hoàn thành</option><option value="partial">Đang làm dở</option><option value="">Tất cả</option></select></label>
   <label>Vai trò<select id="fr"><option value="">Tất cả</option>${roles.map(o => `<option>${esc(o)}</option>`).join('')}</select></label>
   <label>Độ tuổi<select id="fa"><option value="">Tất cả</option>${ages.map(o => `<option>${esc(o)}</option>`).join('')}</select></label>
   <label>Thời gian<select id="fd"><option value="">Toàn bộ</option><option value="1">24 giờ qua</option><option value="7">7 ngày qua</option><option value="30">30 ngày qua</option></select></label></div>
   <p class="good" id="xtop" role="status"></p><div class="panel" id="panel"></div></div></div>`;
        $('fs').value = ADM.f.status;
        $('fr').value = ADM.f.role;
        $('fa').value = ADM.f.age;
        $('fd').value = ADM.f.days;
        [['fs', 'status'], ['fr', 'role'], ['fa', 'age'], ['fd', 'days']].forEach(([id, k]) => $(id).onchange = e => { ADM.f[k] = e.target.value; admUI(); panel(); });
        main.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { ADM.tab = b.dataset.tab; admUI(); main.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x === b)); panel(); });
        $('xl').onclick = () => guard(() => exportXlsx(filtered()));
        $('reload').onclick = loadAdmin;
        $('logout').onclick = () => admOut('');
        panel();
    }
    /* ===== biểu đồ & bảng pivot (vẽ SVG tại chỗ, không cần thư viện ngoài) ===== */
    const PAL = { light: ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647'], dark: ['#338ced', '#e76624', '#00a888', '#d28e05', '#e24d8b', '#0aac23', '#9887ef', '#eb6263'] };
    const isDark = () => document.documentElement.classList.contains('dark');
    const pal = () => PAL[isDark() ? 'dark' : 'light'];
    const ink = () => { const c = getComputedStyle(document.documentElement); return { ink: c.getPropertyValue('--ink').trim() || '#2b1510', mute: c.getPropertyValue('--mute').trim() || '#6e5a50', line: c.getPropertyValue('--line').trim() || '#ecdcc6', card: c.getPropertyValue('--card').trim() || '#fffdf8', other: isDark() ? '#8a7a70' : '#a8998e' }; };
    const OTHER = 'Khác';
    function dims() {
        return [{ k: '_status', l: 'Trạng thái phiếu' }, { k: '_lang', l: 'Ngôn ngữ làm phiếu' }, { k: '_dev', l: 'Loại thiết bị' }, { k: '_day', l: 'Ngày bắt đầu làm' }]
            .concat(Q.filter(q => ['single', 'multi', 'select', 'scale', 'nps'].includes(q.t)).map(q => ({ k: q.k, l: `${q.n}. ${q.q}`, q })));
    }
    const dimOf = k => dims().find(d => d.k === k);
    function dvals(r, k) {
        if (k === '_status')
            return [r.status === 'complete' ? 'Hoàn thành' : 'Dở dang'];
        if (k === '_lang')
            return [LNAME[r.lang || 'vi'] || r.lang];
        if (k === '_dev')
            return [r.device && r.device.type || 'Không rõ'];
        if (k === '_day')
            return r.startedAt ? [dkey(r.startedAt)] : [];
        const v = ans(r, k);
        if (!filled(v))
            return [];
        return Array.isArray(v) ? v.map(String) : [String(v)];
    }
    /* thứ tự nhóm cố định theo phương án của câu hỏi, để màu đi theo đúng nhóm khi đổi bộ lọc */
    function dorder(k, rows, max) {
        const d = dimOf(k), q = d && d.q, seen = count(rows, r => dvals(r, k)).map(x => x[0]);
        let base;
        if (q && q.t === 'scale')
            base = ['1', '2', '3', '4', '5'];
        else if (q && q.t === 'nps')
            base = [...Array(11).keys()].map(String);
        else if (q && q.o && q.t !== 'select')
            base = q.o.slice();
        else if (k === '_day')
            base = seen.slice().sort();
        else if (k === '_status')
            base = ['Hoàn thành', 'Dở dang'];
        else
            base = seen;
        base = base.concat(seen.filter(x => !base.includes(x)));
        if (max && base.length > max) {
            const keep = seen.slice(0, max - 1);
            base = base.filter(x => keep.includes(x));
            base.push(OTHER);
        }
        return base;
    }
    const fold = (vals, order) => [...new Set(vals.map(v => order.includes(v) ? v : OTHER))].filter(v => order.includes(v));
    const short = (s, n) => s.length > n ? s.slice(0, n - 1) + '…' : s;
    const xesc = s => esc(String(s)).replace(/'/g, '&#39;');
    function chartData(R, c) {
        const order = dorder(c.q, R, c.q === '_day' ? 40 : 14), by = c.by && c.by !== c.q ? c.by : '';
        const border = by ? dorder(by, R, 8) : [''];
        const cells = order.map(() => border.map(() => 0)), base = order.map(() => 0), sbase = border.map(() => 0);
        let n = 0;
        for (const r of R) {
            const vs = fold(dvals(r, c.q), order);
            if (!vs.length)
                continue;
            const bs = by ? fold(dvals(r, by), border) : [''];
            if (!bs.length)
                continue;
            n++;
            bs.forEach(b => sbase[border.indexOf(b)]++);
            for (const v of vs) {
                const i = order.indexOf(v);
                base[i]++;
                for (const b of bs)
                    cells[i][border.indexOf(b)]++;
            }
        }
        return { order, border, cells, base, sbase, n, by };
    }
    function svgBars(D, c) {
        const C = ink(), P = pal(), W = 760, lw = 230, vw = 70, multi = !!D.by, stack = multi && c.type === 'stack';
        const val = (i, j) => { const x = D.cells[i][j]; if (c.mode !== 'pct')
            return x; return stack ? (D.base[i] ? x / D.base[i] * 100 : 0) : (multi ? (D.sbase[j] ? x / D.sbase[j] * 100 : 0) : (D.n ? x / D.n * 100 : 0)); };
        const lab = v => c.mode === 'pct' ? Math.round(v) + '%' : String(v);
        const colr = j => D.border[j] === OTHER ? C.other : P[j % 8];
        const rows = D.order.map((k, i) => ({ k, i })).filter(o => D.base[o.i] > 0 || !c.hideEmpty);
        const bh = multi && !stack ? Math.max(7, Math.min(14, 40 / D.border.length)) : 18, gh = multi && !stack ? bh * D.border.length + 2 * (D.border.length - 1) : bh, rowH = gh + 16;
        const top = multi ? 34 + Math.ceil(D.border.length / 4) * 20 : 10, H = top + rows.length * rowH + 24;
        let max = 1;
        rows.forEach(({ i }) => D.border.forEach((_, j) => { max = Math.max(max, val(i, j)); }));
        if (stack)
            max = 100;
        if (c.mode === 'pct' && !stack)
            max = Math.max(max, 1);
        const pw = W - lw - vw - 10, sx = v => v / max * pw;
        let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${xesc(c.title)}" font-family="Be Vietnam Pro, system-ui, sans-serif" font-size="12">`;
        s += `<rect width="${W}" height="${H}" fill="${C.card}"/>`;
        if (multi) {
            let x = lw, y = 18;
            D.border.forEach((b, j) => { const t = short(b, 26), w = 22 + t.length * 6.6; if (x + w > W - 10) {
                x = lw;
                y += 20;
            } s += `<rect x="${x}" y="${y - 9}" width="12" height="12" rx="3" fill="${colr(j)}"/><text x="${x + 17}" y="${y + 1}" fill="${C.ink}">${xesc(t)}</text>`; x += w + 12; });
        }
        [0, .25, .5, .75, 1].forEach(f => { const x = lw + f * pw; s += `<line x1="${x}" x2="${x}" y1="${top - 4}" y2="${H - 20}" stroke="${C.line}" stroke-width="1"/><text x="${x}" y="${H - 6}" text-anchor="middle" fill="${C.mute}" font-size="11">${lab(Math.round(max * f * 10) / 10)}</text>`; });
        rows.forEach(({ k, i }, ri) => {
            const y = top + ri * rowH + 8;
            s += `<text x="${lw - 10}" y="${y + gh / 2 + 4}" text-anchor="end" fill="${C.ink}"><title>${xesc(k)}</title>${xesc(short(k, 34))}</text>`;
            if (stack) {
                let x = lw;
                D.border.forEach((b, j) => {
                    const v = val(i, j), w = sx(v);
                    if (w <= 0)
                        return;
                    const g = w > 2 ? 1 : 0;
                    s += `<rect x="${x + g}" y="${y}" width="${Math.max(0, w - 2 * g)}" height="${bh}" rx="3" fill="${colr(j)}" data-tip="${xesc(k)} · ${xesc(b)}: ${D.cells[i][j]} người (${Math.round(v)}%)"/>`;
                    if (w > 34)
                        s += `<text x="${x + w / 2}" y="${y + bh / 2 + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="600" pointer-events="none">${Math.round(v)}%</text>`;
                    x += w;
                });
                s += `<text x="${W - vw + 6}" y="${y + bh / 2 + 4}" fill="${C.mute}">n=${D.base[i]}</text>`;
            }
            else
                D.border.forEach((b, j) => {
                    const v = val(i, j), w = Math.max(v > 0 ? 3 : 0, sx(v)), yy = y + j * (bh + 2);
                    s += `<rect x="${lw}" y="${yy}" width="${w}" height="${bh}" rx="${Math.min(4, bh / 2)}" fill="${multi ? colr(j) : P[0]}" data-tip="${xesc(k)}${multi ? ' · ' + xesc(b) : ''}: ${D.cells[i][j]} người${c.mode === 'pct' ? ' (' + Math.round(v) + '%)' : ''}"/>`;
                    if (!multi || D.border.length <= 4)
                        s += `<text x="${lw + w + 6}" y="${yy + bh / 2 + 4}" fill="${C.ink}" font-size="11">${lab(Math.round(v * 10) / 10)}</text>`;
                });
        });
        return s + '</svg>';
    }
    function svgCols(D, c) {
        const C = ink(), P = pal(), multi = !!D.by, n = D.order.length, gw = multi ? Math.max(14, Math.min(22, 90 / D.border.length)) : Math.max(10, Math.min(46, 600 / n)), grp = gw * D.border.length + 2 * (D.border.length - 1) + 18;
        const W = Math.max(640, 70 + n * grp), top = multi ? 34 + Math.ceil(D.border.length / 4) * 20 : 16, ph = 240, H = top + ph + 70;
        const val = (i, j) => { const x = D.cells[i][j]; if (c.mode !== 'pct')
            return x; return multi ? (D.sbase[j] ? x / D.sbase[j] * 100 : 0) : (D.n ? x / D.n * 100 : 0); };
        let max = 1;
        D.order.forEach((_, i) => D.border.forEach((_, j) => { max = Math.max(max, val(i, j)); }));
        const lab = v => c.mode === 'pct' ? Math.round(v) + '%' : String(Math.round(v * 10) / 10), colr = j => D.border[j] === OTHER ? C.other : P[j % 8], by0 = top + ph;
        let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${xesc(c.title)}" font-family="Be Vietnam Pro, system-ui, sans-serif" font-size="12"><rect width="${W}" height="${H}" fill="${C.card}"/>`;
        if (multi) {
            let x = 56, y = 18;
            D.border.forEach((b, j) => { const t = short(b, 26), w = 22 + t.length * 6.6; if (x + w > W - 10) {
                x = 56;
                y += 20;
            } s += `<rect x="${x}" y="${y - 9}" width="12" height="12" rx="3" fill="${colr(j)}"/><text x="${x + 17}" y="${y + 1}" fill="${C.ink}">${xesc(t)}</text>`; x += w + 12; });
        }
        [0, .25, .5, .75, 1].forEach(f => { const y = by0 - f * ph; s += `<line x1="50" x2="${W - 6}" y1="${y}" y2="${y}" stroke="${C.line}"/><text x="44" y="${y + 4}" text-anchor="end" fill="${C.mute}" font-size="11">${lab(max * f)}</text>`; });
        D.order.forEach((k, i) => {
            const x0 = 56 + i * grp;
            D.border.forEach((b, j) => {
                const v = val(i, j), h = Math.max(v > 0 ? 3 : 0, v / max * ph), x = x0 + j * (gw + 2);
                s += `<path d="M${x} ${by0}V${by0 - h + Math.min(4, h)}q0 -${Math.min(4, h)} ${Math.min(4, gw / 2)} -${Math.min(4, h)}H${x + gw - Math.min(4, gw / 2)}q${Math.min(4, gw / 2)} 0 ${Math.min(4, gw / 2)} ${Math.min(4, h)}V${by0}Z" fill="${multi ? colr(j) : P[0]}" data-tip="${xesc(k)}${multi ? ' · ' + xesc(b) : ''}: ${D.cells[i][j]} người${c.mode === 'pct' ? ' (' + Math.round(v) + '%)' : ''}"/>`;
                if (!multi && gw >= 18)
                    s += `<text x="${x + gw / 2}" y="${by0 - h - 5}" text-anchor="middle" fill="${C.ink}" font-size="11">${lab(v)}</text>`;
            });
            const cx = x0 + (grp - 18) / 2;
            s += `<text transform="translate(${cx} ${by0 + 14}) rotate(${n > 8 ? -35 : 0})" text-anchor="${n > 8 ? 'end' : 'middle'}" fill="${C.ink}" font-size="11"><title>${xesc(k)}</title>${xesc(short(k, n > 8 ? 22 : 16))}</text>`;
        });
        return s + '</svg>';
    }
    function svgTrend(R) {
        const C = ink(), P = pal(), days = [...Array(30)].map((_, i) => dkey(Date.now() - (29 - i) * 864e5));
        const a = days.map(d => R.filter(r => r.startedAt && dkey(r.startedAt) === d).length), b = days.map(d => R.filter(r => r.completedAt && dkey(r.completedAt) === d).length);
        const W = 760, H = 250, l = 40, t = 16, pw = W - l - 110, ph = H - t - 40, max = Math.max(1, ...a, ...b), X = i => l + i * pw / 29, Y = v => t + ph - v / max * ph;
        const line = (arr, col) => `<path d="${arr.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join('')}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round"/>`;
        let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Số phiếu theo ngày" font-family="Be Vietnam Pro, system-ui, sans-serif" font-size="12"><rect width="${W}" height="${H}" fill="${C.card}"/>`;
        [0, .5, 1].forEach(f => { const v = Math.round(max * f), y = Y(v); s += `<line x1="${l}" x2="${l + pw}" y1="${y}" y2="${y}" stroke="${C.line}"/><text x="${l - 6}" y="${y + 4}" text-anchor="end" fill="${C.mute}" font-size="11">${v}</text>`; });
        days.forEach((d, i) => { if (i % 5 === 4 || i === 0)
            s += `<text x="${X(i)}" y="${H - 14}" text-anchor="middle" fill="${C.mute}" font-size="11">${d.slice(8)}/${d.slice(5, 7)}</text>`; });
        s += line(a, P[0]) + line(b, P[1]);
        s += `<text x="${l + pw + 8}" y="${Y(a[29]) + 4}" fill="${C.ink}">Bắt đầu</text><text x="${l + pw + 8}" y="${Y(b[29]) + (Math.abs(Y(a[29]) - Y(b[29])) < 14 ? 18 : 4)}" fill="${C.ink}">Hoàn thành</text>`;
        days.forEach((d, i) => { s += `<rect x="${X(i) - pw / 58}" y="${t}" width="${pw / 29}" height="${ph}" fill="transparent" class="hov" data-x="${X(i)}" data-tip="${d.slice(8)}/${d.slice(5, 7)}: ${a[i]} bắt đầu · ${b[i]} hoàn thành"/>`; });
        return s + `<line id="xhair" x1="0" x2="0" y1="${t}" y2="${t + ph}" stroke="${C.mute}" stroke-dasharray="3 3" visibility="hidden"/></svg>`;
    }
    /* bảng pivot: hàng × cột, đếm / phần trăm / điểm trung bình */
    function pivotData(R, p) {
        const rk = p.r, ck = p.c && p.c !== rk ? p.c : '', ro = dorder(rk, R, rk === '_day' ? 60 : 25), co = ck ? dorder(ck, R, 12) : ['Tổng'];
        const m = p.m, avgK = m.startsWith('avg:') ? m.slice(4) : '';
        const cell = ro.map(() => co.map(() => ({ n: 0, s: 0, k: 0 }))), rt = ro.map(() => ({ n: 0, s: 0, k: 0 })), ct = co.map(() => ({ n: 0, s: 0, k: 0 })), tt = { n: 0, s: 0, k: 0 };
        for (const r of R) {
            const rv = fold(dvals(r, rk), ro), cv = ck ? fold(dvals(r, ck), co) : ['Tổng'];
            if (!rv.length || !cv.length)
                continue;
            const num = avgK && has(r, avgK) ? Number(ans(r, avgK)) : null;
            if (avgK && num == null)
                continue;
            const add = o => { o.n++; if (num != null) {
                o.s += num;
                o.k++;
            } };
            add(tt);
            rv.forEach(x => add(rt[ro.indexOf(x)]));
            cv.forEach(y => add(ct[co.indexOf(y)]));
            rv.forEach(x => cv.forEach(y => add(cell[ro.indexOf(x)][co.indexOf(y)])));
        }
        const show = (o, i, j) => {
            if (avgK)
                return o.k ? o.s / o.k : null;
            if (m === 'row')
                return i >= 0 && rt[i].n ? o.n / rt[i].n * 100 : (i < 0 && tt.n ? o.n / tt.n * 100 : null);
            if (m === 'col')
                return j >= 0 && ct[j].n ? o.n / ct[j].n * 100 : (j < 0 && tt.n ? o.n / tt.n * 100 : null);
            if (m === 'tot')
                return tt.n ? o.n / tt.n * 100 : null;
            return o.n;
        };
        return { ro, co, cell, rt, ct, tt, show, avgK, ck, fmtv: v => v == null ? '–' : (avgK ? fmt(Math.round(v * 100) / 100) : (m === 'cnt' ? String(v) : fmt(Math.round(v * 10) / 10) + '%')) };
    }
    function pivotHTML(P) {
        const vals = [];
        P.ro.forEach((_, i) => P.co.forEach((_, j) => { const v = P.show(P.cell[i][j], i, j); if (v != null)
            vals.push(v); }));
        const mx = Math.max(...vals, 0), mn = P.avgK ? Math.min(...vals, mx) : 0, rgb = isDark() ? '240,179,84' : '139,26,26';
        const bg = v => v == null || mx === mn && !P.avgK && !mx ? '' : `background:rgba(${rgb},${(0.06 + 0.44 * (mx > mn ? (v - mn) / (mx - mn) : 1)).toFixed(2)})`;
        const ttl = P.ck ? P.co : [];
        let h = `<div class="pvwrap"><table class="pv"><thead><tr><th></th>${P.co.map(c => `<th title="${xesc(c)}">${esc(short(c, 28))}</th>`).join('')}${P.ck ? '<th class="tot">Tổng</th>' : ''}</tr></thead><tbody>`;
        P.ro.forEach((r, i) => { h += `<tr><th title="${xesc(r)}">${esc(short(r, 40))}</th>${P.co.map((c, j) => { const v = P.show(P.cell[i][j], i, j); return `<td style="${bg(v)}" data-tip="${xesc(r)}${P.ck ? ' × ' + xesc(c) : ''}: ${P.cell[i][j].n} người${P.avgK ? ', trung bình ' + P.fmtv(v) : ''}">${P.fmtv(v)}</td>`; }).join('')}${P.ck ? `<td class="tot">${P.fmtv(P.show(P.rt[i], i, -1))}</td>` : ''}</tr>`; });
        if (ttl.length)
            h += `<tr class="tot"><th>Tổng</th>${P.co.map((c, j) => `<td>${P.fmtv(P.show(P.ct[j], -1, j))}</td>`).join('')}<td>${P.fmtv(P.show(P.tt, -1, -1))}</td></tr>`;
        return h + '</tbody></table></div>';
    }
    function pivotCSV(P) {
        const q = v => { v = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(v))
            v = "'" + v; return /[",\n;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
        const lines = [['', ...P.co, ...(P.ck ? ['Tổng'] : [])].map(q).join(',')];
        P.ro.forEach((r, i) => lines.push([r, ...P.co.map((c, j) => P.fmtv(P.show(P.cell[i][j], i, j))), ...(P.ck ? [P.fmtv(P.show(P.rt[i], i, -1))] : [])].map(q).join(',')));
        if (P.ck)
            lines.push(['Tổng', ...P.co.map((c, j) => P.fmtv(P.show(P.ct[j], -1, j))), P.fmtv(P.show(P.tt, -1, -1))].map(q).join(','));
        return '﻿' + lines.join('\r\n');
    }
    function pCharts(R) {
        const c = ADM.c, p = ADM.p, D = dims(), opt = (sel, none) => (none ? `<option value="">${none}</option>` : '') + D.map(d => `<option value="${d.k}"${d.k === sel ? ' selected' : ''}>${esc(short(d.l, 70))}</option>`).join('');
        const avgOpts = Q.filter(q => q.t === 'scale' || q.t === 'nps').map(q => `<option value="avg:${q.k}"${p.m === 'avg:' + q.k ? ' selected' : ''}>Điểm TB câu ${q.n}${q.t === 'nps' ? ' (0–10)' : ' (1–5)'}</option>`).join('');
        const d = dimOf(c.q) || D[0];
        c.title = d.l + (c.by ? ' · chia theo ' + (dimOf(c.by) || {}).l : '');
        const CD = chartData(R, c), P = pivotData(R, p);
        const sel = (id, v, o) => `<select id="${id}">${o.map(([k, l]) => `<option value="${k}"${k === v ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
        return `<div class="box"><h3>Biểu đồ theo câu hỏi</h3><p class="sub2">Tính trên ${R.length} phiếu theo bộ lọc phía trên · rê chuột vào cột để xem số cụ thể. Câu nhiều lựa chọn: mỗi người có thể được đếm ở nhiều nhóm.</p>
   <div class="filters cf"><label>Câu hỏi / chỉ số<select id="cq">${opt(c.q)}</select></label><label>Chia theo nhóm<select id="cb">${opt(c.by, 'Không chia')}</select></label>
   <label>Kiểu biểu đồ${sel('ct', c.type, [['bar', 'Thanh ngang'], ['col', 'Cột đứng'], ['stack', 'Thanh chồng 100%']])}</label><label>Hiển thị${sel('cm', c.mode, [['cnt', 'Số người'], ['pct', 'Phần trăm']])}</label></div>
   <div class="chart" id="chartBox">${CD.n ? (c.type === 'col' ? svgCols(CD, c) : svgBars(CD, Object.assign({}, c, { type: c.by ? c.type : 'bar' }))) : '<p class="small">Chưa có câu trả lời cho câu này theo bộ lọc hiện tại.</p>'}</div>
   <div class="tools" style="margin-top:10px"><button class="btn sm" type="button" id="dlsvg">Tải biểu đồ (SVG)</button><button class="btn sm" type="button" id="dlpng">Tải biểu đồ (PNG)</button><span class="small" id="cmsg" role="status"></span></div></div>
   <div class="box"><h3>Phiếu theo ngày (30 ngày qua)</h3><p class="sub2">Toàn bộ phiếu, không theo bộ lọc · rê chuột để xem từng ngày.</p><div class="chart" id="trendBox">${svgTrend(ADM.resp)}</div></div>
   <div class="box"><h3>Bảng pivot</h3><p class="sub2">Chọn hàng, cột và giá trị để tự tạo bảng chéo. Màu càng đậm giá trị càng cao. Cột “Tổng” đếm số người (không cộng trùng câu nhiều lựa chọn).</p>
   <div class="filters cf"><label>Hàng<select id="pr">${opt(p.r)}</select></label><label>Cột<select id="pc">${opt(p.c, 'Không chia cột')}</select></label>
   <label>Giá trị<select id="pm"><option value="cnt"${p.m === 'cnt' ? ' selected' : ''}>Số người</option><option value="row"${p.m === 'row' ? ' selected' : ''}>% theo hàng</option><option value="col"${p.m === 'col' ? ' selected' : ''}>% theo cột</option><option value="tot"${p.m === 'tot' ? ' selected' : ''}>% trên tổng</option>${avgOpts}</select></label></div>
   ${P.tt.n ? pivotHTML(P) : '<p class="small">Chưa có dữ liệu cho lựa chọn này.</p>'}
   <div class="tools" style="margin-top:10px"><button class="btn sm" type="button" id="dlpv">Tải bảng pivot (CSV, mở bằng Excel)</button></div></div>`;
    }
    function bindCharts(R) {
        const c = ADM.c, p = ADM.p, re = () => { admUI(); const y = scrollY; panel(); scrollTo(0, y); };
        [['cq', 'q'], ['cb', 'by'], ['ct', 'type'], ['cm', 'mode']].forEach(([id, k]) => $(id).onchange = e => { c[k] = e.target.value; if (k === 'by' && !c.by && c.type === 'stack')
            c.type = 'bar'; if (k === 'type' && c.type === 'stack' && !c.by)
            c.by = 'q1'; re(); });
        [['pr', 'r'], ['pc', 'c'], ['pm', 'm']].forEach(([id, k]) => $(id).onchange = e => { p[k] = e.target.value; re(); });
        const svg = () => { const s = $('chartBox').querySelector('svg'); return s ? s.outerHTML : ''; };
        const name = () => 'bieu-do-' + c.q + (c.by ? '-theo-' + c.by : '') + '-' + dkey(Date.now());
        $('dlsvg').onclick = () => { const s = svg(); if (s)
            dl(name() + '.svg', s, 'image/svg+xml'); };
        $('dlpng').onclick = () => {
            const s = svg();
            if (!s)
                return;
            const u = URL.createObjectURL(new Blob([s], { type: 'image/svg+xml' })), im = new Image();
            im.onload = () => {
                const vb = $('chartBox').querySelector('svg').viewBox.baseVal, k = 2, cv = document.createElement('canvas');
                cv.width = vb.width * k;
                cv.height = vb.height * k;
                const g = cv.getContext('2d');
                g.drawImage(im, 0, 0, cv.width, cv.height);
                URL.revokeObjectURL(u);
                cv.toBlob(b => { if (b)
                    dl(name() + '.png', b, 'image/png'); });
            };
            im.onerror = () => { URL.revokeObjectURL(u); $('cmsg').textContent = 'Trình duyệt không xuất được PNG, hãy tải bản SVG.'; };
            im.src = u;
        };
        $('dlpv').onclick = () => dl('pivot-' + p.r + (p.c ? '-x-' + p.c : '') + '-' + dkey(Date.now()) + '.csv', pivotCSV(pivotData(R, p)), 'text/csv;charset=utf-8');
    }
    /* chú thích nổi khi rê chuột / chạm vào biểu đồ, bảng */
    (() => {
        const tip = document.createElement('div');
        tip.className = 'ctip';
        tip.setAttribute('role', 'tooltip');
        document.body.appendChild(tip);
        const show = (e, el) => {
            tip.textContent = el.getAttribute('data-tip');
            tip.style.display = 'block';
            const x = Math.min(innerWidth - tip.offsetWidth - 8, e.clientX + 14), y = e.clientY - tip.offsetHeight - 12;
            tip.style.left = Math.max(8, x) + 'px';
            tip.style.top = (y < 8 ? e.clientY + 18 : y) + 'px';
            const xh = el.classList && el.classList.contains('hov') && el.ownerSVGElement && el.ownerSVGElement.querySelector('#xhair');
            if (xh) {
                xh.setAttribute('x1', el.dataset.x);
                xh.setAttribute('x2', el.dataset.x);
                xh.setAttribute('visibility', 'visible');
            }
        };
        const hide = () => { tip.style.display = 'none'; const xh = document.getElementById('xhair'); if (xh)
            xh.setAttribute('visibility', 'hidden'); };
        document.addEventListener('pointermove', e => { const el = e.target && e.target.closest && e.target.closest('#panel [data-tip]'); if (el)
            show(e, el);
        else if (tip.style.display === 'block')
            hide(); }, { passive: true });
        addEventListener('scroll', hide, { passive: true });
    })();
    function panel() {
        const P = $('panel'), R = filtered();
        const fn = { 'bieu-do': pCharts, 'tong-quan': pOverview, 'tung-cau': pQuestions, 'so-sanh': pCompare, 'thiet-bi': pDevices, 'phieu': pList, 'xuat': pExport }[ADM.tab];
        P.innerHTML = fn(R);
        if (ADM.tab === 'phieu')
            bindList(R);
        if (ADM.tab === 'xuat')
            bindExport(R);
        if (ADM.tab === 'tung-cau')
            bindSearch();
        if (ADM.tab === 'bieu-do')
            bindCharts(R);
    }
    function pOverview(R) {
        const all = ADM.resp, comp = all.filter(r => r.status === 'complete'), part = all.filter(r => r.status !== 'complete');
        const dur = stats(comp.map(r => r.durationSec).filter(x => x > 0 && x < 7200)), nps = npsOf(R);
        const ok = R.filter(r => has(r, 'q13')), okP = ok.length ? pct(ok.filter(r => ans(r, 'q13') === 'Thành công').length, ok.length) + '%' : '–';
        const scales = Q.filter(q => q.t === 'scale').map(q => [q, stats(R.filter(r => has(r, q.k)).map(r => Number(ans(r, q.k))))]).filter(([, s]) => s.n);
        const low = [...scales].sort((a, b) => a[1].avg - b[1].avg);
        const days = [...Array(14)].map((_, i) => { const t = Date.now() - (13 - i) * 864e5; return dkey(t); });
        const byDay = days.map(k => [k, ADM.resp.filter(r => dkey(r.startedAt || r.updatedAt) === k).length, ADM.visits.filter(v => dkey(v.firstAt) === k).length]);
        const maxD = Math.max(1, ...byDay.map(x => Math.max(x[1], x[2])));
        const reached = Object.keys(SECS).map(s => { const el = all.filter(r => secVisible(s, r.answers || {})); const ok = el.filter(r => { if (r.status === 'complete')
            return true; const i = Object.keys(SECS).filter(x => secVisible(x, r.answers || {})).indexOf(s); return i >= 0 && (r.reached || 0) > i; }).length; return [`Phần ${s}${s === 'G' ? ' (chỉ người bán)' : ''}`, ok, `${ok}/${el.length} · ${pct(ok, el.length)}%`, el.length]; });
        const ins = [];
        if (low[0])
            ins.push(`Điểm thấp nhất: <b>${esc(low[0][0].q)}</b> (${fmt(low[0][1].avg)}/5). Nên ưu tiên sửa.`);
        if (low.length > 1)
            ins.push(`Điểm cao nhất: <b>${esc(low[low.length - 1][0].q)}</b> (${fmt(low[low.length - 1][1].avg)}/5).`);
        const e14 = count(R.filter(r => has(r, 'q14')), r => ans(r, 'q14'))[0];
        if (e14)
            ins.push(`Bước đặt hàng hay lỗi nhất: <b>${esc(e14[0])}</b> (${e14[1]} người).`);
        const q7 = R.filter(r => has(r, 'q7'));
        if (q7.length)
            ins.push(`<b>${pct(q7.filter(r => ans(r, 'q7') === 'Có').length, q7.length)}%</b> người dùng điện thoại/máy tính bảng gặp lỗi hiển thị.`);
        const q18 = R.filter(r => has(r, 'q18'));
        if (q18.length)
            ins.push(`<b>${pct(q18.filter(r => ans(r, 'q18') === 'Có').length, q18.length)}%</b> người gặp lỗi khi đăng ký/đăng nhập.`);
        if (nps)
            ins.push(`NPS hiện tại <b>${nps.score}</b>: ${nps.p} người ủng hộ, ${nps.passive} trung lập, ${nps.d} không ủng hộ.`);
        if (part.length)
            ins.push(`${part.length} người bỏ dở giữa chừng. Phần bỏ nhiều nhất xem ở biểu đồ “Đi tới phần”.`);
        return `<div class="kpis">
   <div class="kpi"><b>${ADM.visits.length}</b><span>thiết bị đã truy cập</span></div>
   <div class="kpi c"><b>${all.filter(r => r._flag).length}</b><span>phiếu đáng ngờ chưa kiểm tra</span></div>
   <div class="kpi"><b>${all.length}</b><span>lượt bắt đầu trả lời</span></div>
   <div class="kpi"><b>${comp.length}</b><span>phiếu hoàn thành</span></div>
   <div class="kpi c"><b>${pct(comp.length, all.length)}%</b><span>tỉ lệ hoàn thành</span></div>
   <div class="kpi"><b>${dur.n ? (dur.med < 90 ? Math.round(dur.med) + ' giây' : Math.round(dur.med / 60) + ' phút') : '–'}</b><span>thời gian làm (trung vị)</span></div>
   <div class="kpi c"><b>${nps ? nps.score : '–'}</b><span>điểm NPS (câu ${Q.find(q => q.k === 'q29').n})</span></div>
   <div class="kpi"><b>${okP}</b><span>đặt hàng thành công</span></div>
   <div class="kpi"><b>${ADM.visits.length ? pct(all.length, ADM.visits.length) + '%' : '–'}</b><span>truy cập → bắt đầu làm</span></div></div>
   <div class="box"><h3>Nhận định nhanh</h3><p class="sub2">Tự động tính từ ${R.length} phiếu theo bộ lọc.</p>${ins.length ? `<ul class="insights">${ins.map(x => `<li>${x}</li>`).join('')}</ul>` : '<p class="small">Chưa đủ dữ liệu.</p>'}</div>
   <div class="box"><h3>Truy cập và trả lời 14 ngày qua</h3><p class="sub2">Cột cam: lượt trả lời mới · số trong ngoặc: thiết bị mới.</p><div class="cols">${byDay.map(([k, c, v]) => `<div title="${k}: ${c} phiếu, ${v} thiết bị"><b>${c}</b><i style="height:${c / maxD * 100}%"></i><span>${k.slice(8)}/${k.slice(5, 7)} (${v})</span></div>`).join('')}</div></div>
   <div class="grid2"><div class="box"><h3>Điểm trung bình các tiêu chí</h3><p class="sub2">Thang 1–5, xếp từ thấp đến cao.</p>${low.length ? bars(low.map(([q, s]) => [`${q.n}. ${q.q.slice(0, 46)}${q.q.length > 46 ? '…' : ''}`, s.avg, fmt(s.avg) + '/5']), 5, 'warm') : '<p class="small">Chưa có dữ liệu.</p>'}</div>
   <div class="box"><h3>Đi tới phần</h3><p class="sub2">Số người đã làm xong từng phần trên tổng số người phải làm phần đó (phần G chỉ tính người bán).</p>${reached.map(([k, c, l, t]) => bars([[k, c, l]], t)).join('')}</div></div>
   <div class="grid2"><div class="box"><h3>Vai trò</h3>${bars(count(R, r => ans(r, 'q1')), R.length) || '<p class="small">–</p>'}</div><div class="box"><h3>Độ tuổi</h3>${bars(count(R, r => ans(r, 'age')), R.length) || '<p class="small">–</p>'}</div></div>
   <div class="box"><h3>Quốc gia</h3><p class="sub2">Câu “Bạn đến từ nước nào?”.</p>${bars(count(R, r => ans(r, 'country') === 'Khác' && ans(r, 'country_d') ? 'Khác: ' + ans(r, 'country_d') : ans(r, 'country')).slice(0, 15), R.length) || '<p class="small">–</p>'}</div>
   <div class="grid2"><div class="box"><h3>Nơi sinh (người Việt Nam)</h3>${bars(count(R, r => ans(r, 'born')).slice(0, 15), R.filter(r => has(r, 'born')).length) || '<p class="small">–</p>'}</div>
   <div class="box"><h3>Ngôn ngữ làm phiếu</h3><p class="sub2">Ngôn ngữ người trả lời chọn trên trang khảo sát.</p>${bars(count(R, r => LNAME[r.lang || 'vi'] || r.lang), R.length) || '<p class="small">–</p>'}</div></div>`;
    }
    function qSummary(q, R) {
        const got = R.filter(r => has(r, q.k)), n = got.length;
        let b = '';
        const extra = R.map(r => ({ t: (q.d ? ans(r, q.k + '_d') : '') || (q.note ? ans(r, q.k + '_note') : ''), role: ans(r, 'q1'), age: ans(r, 'age') })).filter(x => x.t);
        if (q.t === 'single' || q.t === 'multi' || q.t === 'select') {
            const list = q.t === 'select' ? count(got, r => ans(r, q.k)) : q.o.map(o => [o, got.filter(r => [].concat(ans(r, q.k)).includes(o)).length]);
            b = bars(list, n);
            if (list.length && n) {
                const top = [...list].sort((a, b) => b[1] - a[1])[0];
                b = `<p class="small">Phổ biến nhất: <b>${esc(top[0])}</b> (${pct(top[1], n)}%)</p>` + b;
            }
        }
        else if (q.t === 'scale' || q.t === 'nps') {
            const vals = got.map(r => Number(ans(r, q.k))), s = stats(vals), range = q.t === 'nps' ? [...Array(11).keys()] : [1, 2, 3, 4, 5], mx = range[range.length - 1];
            let head = `<p class="small">Trung bình <b>${s.n ? fmt(s.avg) : '–'}</b>/${mx} · trung vị ${s.n ? fmt(s.med) : '–'}`;
            if (q.t === 'scale' && n)
                head += ` · hài lòng (4–5): <b>${pct(vals.filter(v => v >= 4).length, n)}%</b> · chưa hài lòng (1–2): <b>${pct(vals.filter(v => v <= 2).length, n)}%</b>`;
            if (q.t === 'nps' && n) {
                const x = npsOf(got);
                head += ` · NPS <b>${x.score}</b> (ủng hộ ${x.p}, trung lập ${x.passive}, không ủng hộ ${x.d})`;
            }
            b = head + '</p>' + bars(range.map(v => [String(v), vals.filter(x => x === v).length]), n);
        }
        else
            b = texts(got.map(r => ({ t: ans(r, q.k), role: ans(r, 'q1'), age: ans(r, 'age') })));
        if (extra.length && q.t !== 'short' && q.t !== 'long')
            b += `<p class="small" style="margin-top:12px">Mô tả thêm (${extra.length}):</p>` + texts(extra);
        return `<div class="box q-sum" data-k="${q.k}"><h3>${q.n}. ${esc(q.q)}</h3><p class="sub2">Phần ${q.s} · ${n} câu trả lời</p>${b || '<p class="small">Chưa có câu trả lời.</p>'}</div>`;
    }
    const texts = l => l.length ? `<ul class="texts">${l.map(x => `<li><small>${esc([x.role, x.age].filter(Boolean).join(' · '))}</small>${esc(x.t)}</li>`).join('')}</ul>` : '';
    function pQuestions(R) {
        return `<div class="tools" style="margin-top:10px"><input type="search" id="qs" placeholder="Tìm câu hỏi hoặc nội dung trả lời…" value="${esc(ADM.search)}" style="max-width:420px"><select id="qj" style="max-width:260px"><option value="">Đi tới phần…</option>${Object.keys(SECS).map(s => `<option value="${s}">Phần ${s}: ${esc(SECS[s].t)}</option>`).join('')}</select></div>
   ${Object.keys(SECS).map(s => `<h3 id="sec-${s}" style="margin:26px 0 0;color:var(--pri);font-size:22px">Phần ${s}: ${esc(SECS[s].t)}</h3>${Q.filter(q => q.s === s).map(q => qSummary(q, R)).join('')}`).join('')}`;
    }
    function bindSearch() {
        const run = () => { const t = ADM.search.toLowerCase(); document.querySelectorAll('.q-sum').forEach(b => b.hidden = !!t && !b.textContent.toLowerCase().includes(t)); };
        $('qs').oninput = e => { ADM.search = e.target.value; run(); };
        run();
        $('qj').onchange = e => { if (e.target.value)
            $('sec-' + e.target.value).scrollIntoView({ behavior: 'smooth' }); };
    }
    function pCompare(R) {
        const groups = (k, opts) => opts.map(o => [o, R.filter(r => ans(r, k) === o)]).filter(([, g]) => g.length);
        const tbl = (title, k, opts) => {
            const G = groups(k, opts);
            if (!G.length)
                return `<div class="box"><h3>${title}</h3><p class="small">Chưa có dữ liệu.</p></div>`;
            const rows = Q.filter(q => q.t === 'scale' || q.t === 'nps').map(q => `<tr><td>${q.n}. ${esc(q.q.slice(0, 60))}${q.q.length > 60 ? '…' : ''}</td>${G.map(([, g]) => { const s = stats(g.filter(r => has(r, q.k)).map(r => Number(ans(r, q.k)))); return `<td class="n">${s.n ? fmt(s.avg) : '–'}</td>`; }).join('')}<td class="n"><b>${(s => s.n ? fmt(s.avg) : '–')(stats(R.filter(r => has(r, q.k)).map(r => Number(ans(r, q.k)))))}</b></td></tr>`).join('');
            return `<div class="box"><h3>${title}</h3><p class="sub2">Điểm trung bình từng tiêu chí theo nhóm (câu NPS thang 0–10).</p><div class="scroll"><table><thead><tr><th>Tiêu chí</th>${G.map(([o, g]) => `<th class="n">${esc(o)} (${g.length})</th>`).join('')}<th class="n">Chung</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
        };
        const cross = (title, f1, f2) => {
            const a = count(R, f1).map(x => x[0]), b = count(R, f2).map(x => x[0]);
            if (!a.length || !b.length)
                return '';
            return `<div class="box"><h3>${title}</h3><div class="scroll"><table><thead><tr><th></th>${b.map(x => `<th class="n">${esc(x)}</th>`).join('')}</tr></thead><tbody>${a.map(x => `<tr><td>${esc(x)}</td>${b.map(y => `<td class="n">${R.filter(r => f1(r) === x && f2(r) === y).length}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
        };
        const nps = npsOf(R);
        return `<div class="kpis"><div class="kpi"><b>${R.length}</b><span>phiếu theo bộ lọc</span></div><div class="kpi c"><b>${nps ? nps.score : '–'}</b><span>NPS</span></div>
   <div class="kpi"><b>${(s => s.n ? fmt(s.avg) : '–')(stats(R.flatMap(r => Q.filter(q => q.t === 'scale' && has(r, q.k)).map(q => Number(ans(r, q.k))))))}</b><span>điểm hài lòng chung (1–5)</span></div>
   <div class="kpi"><b>${pct(R.filter(r => ans(r, 'q13') === 'Thử nhưng không được').length, R.filter(r => has(r, 'q13')).length)}%</b><span>đặt hàng thất bại</span></div></div>
   ${tbl('So sánh theo vai trò', 'q1', ['Người mua', 'Người bán', 'Cả hai', 'Chỉ xem thử'])}
   ${tbl('So sánh theo độ tuổi', 'age', Q.find(q => q.k === 'age').o)}
   ${cross('Vai trò × Kết quả đặt hàng', r => ans(r, 'q1'), r => ans(r, 'q13'))}${cross('Độ tuổi × Loại thiết bị (đo tự động)', r => ans(r, 'age'), r => { var _a; return (_a = r.device) === null || _a === void 0 ? void 0 : _a.type; })}${cross('Nơi sinh × Vai trò', r => ans(r, 'born'), r => ans(r, 'q1'))}`;
    }
    function pDevices() {
        const V = ADM.visits, R = ADM.resp, n = V.length;
        const geoLab = v => { var _a, _b, _c; return [(_a = v.geo) === null || _a === void 0 ? void 0 : _a.city, (_b = v.geo) === null || _b === void 0 ? void 0 : _b.region, (_c = v.geo) === null || _c === void 0 ? void 0 : _c.country].filter(Boolean).join(', ') || 'Không rõ'; };
        return `<div class="kpis"><div class="kpi"><b>${n}</b><span>thiết bị khác nhau</span></div><div class="kpi"><b>${V.reduce((s, v) => s + (v.count || 1), 0)}</b><span>lượt truy cập</span></div>
   <div class="kpi c"><b>${pct(V.filter(v => { var _a; return ((_a = v.device) === null || _a === void 0 ? void 0 : _a.type) === 'Điện thoại'; }).length, n)}%</b><span>dùng điện thoại</span></div><div class="kpi"><b>${count(V, v => { var _a; return (_a = v.geo) === null || _a === void 0 ? void 0 : _a.country; }).length}</b><span>quốc gia</span></div></div>
   <div class="grid2"><div class="box"><h3>Loại thiết bị</h3>${bars(count(V, v => { var _a; return (_a = v.device) === null || _a === void 0 ? void 0 : _a.type; }), n)}</div><div class="box"><h3>Hệ điều hành</h3>${bars(count(V, v => { var _a; return (_a = v.device) === null || _a === void 0 ? void 0 : _a.os; }), n)}</div>
   <div class="box"><h3>Trình duyệt / ứng dụng</h3>${bars(count(V, v => { var _a; return (_a = v.device) === null || _a === void 0 ? void 0 : _a.browser; }), n)}</div><div class="box"><h3>Khu vực (theo mạng)</h3>${bars(count(V, geoLab).slice(0, 12), n)}</div>
   <div class="box"><h3>Kích thước màn hình</h3>${bars(count(V, v => { var _a; return (_a = v.device) === null || _a === void 0 ? void 0 : _a.screen; }).slice(0, 10), n)}</div><div class="box"><h3>Ngôn ngữ trình duyệt</h3>${bars(count(V, v => { var _a; return (_a = v.device) === null || _a === void 0 ? void 0 : _a.lang; }).slice(0, 10), n)}</div>
   <div class="box"><h3>Mạng</h3>${bars(count(V, v => { var _a; return ((_a = v.device) === null || _a === void 0 ? void 0 : _a.net) || 'Không rõ'; }), n)}</div><div class="box"><h3>Nguồn truy cập</h3>${bars(count(V, v => { try {
            return v.referrer ? new URL(v.referrer).hostname : 'Vào trực tiếp';
        }
        catch (e) {
            return 'Khác';
        } }).slice(0, 10), n)}</div></div>
   <div class="box"><h3>Thiết bị truy cập gần đây</h3><div class="scroll"><table class="stack"><thead><tr><th>Lần đầu</th><th>Lần cuối</th><th class="n">Lượt</th><th>Thiết bị</th><th>Màn hình</th><th>Khu vực</th><th>Đã trả lời</th></tr></thead><tbody>
   ${[...V].sort((a, b) => (b.lastAt || 0) - (a.lastAt || 0)).slice(0, 200).map(v => { var _a, _b, _c, _d; const r = R.find(x => x.vid === v.vid); return `<tr><td>${esc(dstr(v.firstAt))}</td><td>${esc(dstr(v.lastAt))}</td><td class="n">${v.count || 1}</td><td>${esc([(_a = v.device) === null || _a === void 0 ? void 0 : _a.type, (_b = v.device) === null || _b === void 0 ? void 0 : _b.os, (_c = v.device) === null || _c === void 0 ? void 0 : _c.browser].filter(Boolean).join(' · '))}</td><td>${esc(((_d = v.device) === null || _d === void 0 ? void 0 : _d.screen) || '')}</td><td>${esc(geoLab(v))}</td><td>${r ? `<span class="pill${r.status === 'complete' ? '' : ' p'}">${r.status === 'complete' ? 'Hoàn thành' : 'Dở dang'}</span>` : '–'}</td></tr>`; }).join('')}</tbody></table></div></div>`;
    }
    function pList(R) {
        const F = R.filter(r => r._flag);
        return `${F.length ? `<div class="box rvbox"><h3>${F.length} phiếu đáng ngờ chưa kiểm tra (theo bộ lọc)</h3><p class="sub2">Lý do: ${esc(count(F, r => r._sus).map(([k, c]) => k + ' (' + c + ')').join(' · '))}. Nếu đã kiểm tra và biết đây là người thật (ví dụ cả lớp làm chung wifi trường), ghi lý do rồi bấm xác nhận. Dữ liệu gốc (thời gian, mã phiếu, mạng) giữ nguyên; cờ gốc và ghi chú vẫn hiện trong file xuất.</p><div class="tools"><input type="text" id="rvNote" maxlength="300" placeholder="Lý do xác nhận, ví dụ: lớp TINE210 làm chung tại phòng máy, cùng wifi trường" style="flex:1;min-width:240px"><button class="btn sm pri" type="button" id="rvAll">Xác nhận hợp lệ ${F.length} phiếu</button></div><p class="msg" id="rvMsg" role="status"></p></div>` : ''}<p class="small" style="margin-top:12px">${R.length} phiếu theo bộ lọc. Bấm vào một phiếu để xem chi tiết.</p>${R.map(r => {
            const a = r.answers || {}, d = r.device || {}, g = r.geo || {};
            return `<details class="resp"><summary>${r._flag ? `<span class="pill p" title="${esc(r._sus.join(', '))}">⚠ Đáng ngờ: ${esc(r._sus.join(', '))}</span>` : ''}<span class="pill${r.status === 'complete' ? '' : ' p'}">${r.status === 'complete' ? 'Hoàn thành' : 'Dở dang · phần ' + (r.reached || 0)}</span> ${esc(dstr(r.updatedAt))}${filled(a.name) ? ' · <b>' + esc(a.name) + '</b>' : ''} · ${esc(a.q1 || '?')} · ${esc(a.age || '?')} · ${esc(a.born || a.country || '?')}${filled(a.q29) ? ' · NPS ' + esc(a.q29) : ''}${r.edits ? ` · sửa ${r.edits} lần` : ''}</summary>
    <p class="small">Bắt đầu ${esc(dstr(r.startedAt))}${r.durationSec ? ` · làm trong ${r.durationSec < 90 ? r.durationSec + ' giây' : Math.round(r.durationSec / 60) + ' phút'}` : ''} · ${esc([d.type, d.os, d.browser, d.screen].filter(Boolean).join(' · '))} · ${esc([g.city, g.region, g.country].filter(Boolean).join(', ') || 'Không rõ khu vực')}</p>
    <dl>${Q.filter(q => a[q.k] !== undefined).map(q => `<dt>${q.n}. ${esc(q.q)}</dt><dd>${esc(show(q, a))}</dd>`).join('')}</dl>
    ${r.imgCount ? `<div class="imgs" data-r="${esc(r.id)}"><p class="small">Có ${r.imgCount} ảnh chụp màn hình, đang tải…</p></div>` : ''}
    <p class="tools">${r._sus.length ? (r._ok ? `<button class="btn sm" type="button" data-unok="${esc(r.id)}">Bỏ xác nhận hợp lệ</button>` : `<button class="btn sm" type="button" data-ok="${esc(r.id)}">Xác nhận hợp lệ</button>`) : ''}<button class="btn sm" type="button" data-del="${esc(r.id)}">Xoá phiếu này</button></p></details>`;
        }).join('') || '<p>Chưa có phiếu nào.</p>'}`;
    }
    function bindList(R) {
        const review = async (ids, ok, note) => {
            const r = await fetch('/api/results', { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, admH()), body: JSON.stringify({ review: { ids, ok, note } }) }).catch(() => null);
            if (!r || !r.ok)
                return false;
            const at = Date.now();
            ADM.resp.forEach(x => { if (ids.includes(x.id)) {
                if (ok)
                    x.review = { ok: true, note, at };
                else
                    delete x.review;
                x._ok = !!ok;
                x._flag = x._sus.length > 0 && !ok;
            } });
            const y = scrollY;
            panel();
            scrollTo(0, y);
            return true;
        };
        if ($('rvAll'))
            $('rvAll').onclick = async () => {
                const note = $('rvNote').value.trim();
                if (!note) {
                    $('rvMsg').textContent = 'Hãy ghi lý do xác nhận trước.';
                    $('rvNote').focus();
                    return;
                }
                $('rvAll').disabled = true;
                if (!(await review(R.filter(r => r._flag).map(r => r.id), true, note))) {
                    $('rvMsg').textContent = 'Chưa lưu được, thử lại sau.';
                    $('rvAll').disabled = false;
                }
            };
        document.querySelectorAll('[data-ok]').forEach(b => b.onclick = async () => {
            const box = b.closest('details'), inp = box.querySelector('.rvone');
            if (!inp) {
                const i = document.createElement('input');
                i.type = 'text';
                i.className = 'rvone';
                i.maxLength = 300;
                i.placeholder = 'Lý do xác nhận';
                b.before(i);
                i.focus();
                b.textContent = 'Lưu xác nhận';
                return;
            }
            const note = inp.value.trim();
            if (!note) {
                inp.focus();
                return;
            }
            b.disabled = true;
            if (!(await review([b.dataset.ok], true, note))) {
                b.disabled = false;
                b.textContent = 'Chưa lưu được';
            }
        });
        document.querySelectorAll('[data-unok]').forEach(b => b.onclick = async () => { b.disabled = true; if (!(await review([b.dataset.unok], false, ''))) {
            b.disabled = false;
            b.textContent = 'Chưa lưu được';
        } });
        document.querySelectorAll('details.resp').forEach(dt => dt.addEventListener('toggle', async () => {
            const box = dt.querySelector('.imgs');
            if (!dt.open || !box || box.dataset.done)
                return;
            box.dataset.done = '1';
            try {
                const j = await fetch('/api/results?img=' + encodeURIComponent(box.dataset.r), { headers: admH(), cache: 'no-store' }).then(r => { if (!r.ok)
                    throw new Error(r.status); return r.json(); });
                box.innerHTML = '';
                (j.images || []).forEach((s, i) => { if (typeof s === 'string' && /^data:image\/jpeg;base64,/.test(s)) {
                    const im = new Image();
                    im.alt = 'Ảnh chụp màn hình ' + (i + 1);
                    im.src = s;
                    box.appendChild(im);
                } });
            }
            catch (e) {
                box.innerHTML = '<p class="small">Không tải được ảnh. Bấm “Tải lại” ở đầu trang rồi mở lại phiếu.</p>';
                delete box.dataset.done;
            }
        }));
        document.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
            if (b.dataset.sure !== '1') {
                b.dataset.sure = '1';
                b.textContent = 'Bấm lần nữa để xoá vĩnh viễn';
                b.classList.add('clay');
                return;
            }
            b.disabled = true;
            const r = await fetch('/api/results?id=' + encodeURIComponent(b.dataset.del), { method: 'DELETE', headers: admH() }).catch(() => null);
            if (r && r.ok) {
                ADM.resp = ADM.resp.filter(x => x.id !== b.dataset.del);
                panel();
            }
            else {
                b.textContent = 'Xoá không được';
            }
        });
    }
    /* xuất file */
    const day = t => t ? new Date(t) : '';
    const cell = v => { v = Array.isArray(v) ? v.join('; ') : v instanceof Date ? dstr(v) : String(v !== null && v !== void 0 ? v : ''); if (/^[=+\-@\t\r]/.test(v))
        v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
    function tabResp(R) {
        const head = ['Mã phiếu', 'Trạng thái', 'Đồng ý thoả thuận lúc', 'Bắt đầu', 'Cập nhật', 'Thời gian làm (phút)', 'Số lần sửa', 'Đã qua phần'], keys = [];
        for (const q of Q) {
            head.push(`${q.n}. ${q.q}`);
            keys.push(q.k);
            if (q.d) {
                head.push(`${q.n}. (mô tả)`);
                keys.push(q.k + '_d');
            }
            if (q.note) {
                head.push(`${q.n}. (ghi chú)`);
                keys.push(q.k + '_note');
            }
        }
        head.push('Đáng ngờ (cờ tự động)', 'Kiểm tra của quản trị viên', 'Ngôn ngữ phiếu', 'Loại máy', 'Hệ điều hành', 'Trình duyệt', 'Màn hình', 'Ngôn ngữ', 'Múi giờ', 'Mạng', 'Quốc gia', 'Tỉnh/vùng', 'Thành phố', 'Số ảnh');
        const lines = R.map(r => {
            const d = r.device || {}, g = r.geo || {};
            return [r.id, r.status === 'complete' ? 'Hoàn thành' : 'Dở dang', r.consentAt ? dstr(r.consentAt) + ' (v' + (r.consentV || 1) + ')' : '', day(r.startedAt), day(r.updatedAt), r.durationSec ? Math.round(r.durationSec / 6) / 10 : '', r.edits || 0, r.reached || 0]
                .concat(keys.map(k => { var _a, _b; return (_b = (_a = r.answers) === null || _a === void 0 ? void 0 : _a[k]) !== null && _b !== void 0 ? _b : ''; }), [(r._sus || []).join('; '), r._ok ? 'Xác nhận hợp lệ ' + dstr(r.review.at) + ': ' + r.review.note : '', LNAME[r.lang || 'vi'] || r.lang, d.type, d.os, d.browser, d.screen, d.lang, d.tz, d.net, g.country, g.region, g.city, r.imgCount || 0]);
        });
        return { head, rows: lines };
    }
    /* file phân tích gọn: chỉ câu trả lời và thông tin cần cho thống kê, giữ nguyên thời gian thật */
    function tabLite(R) {
        const head = ['STT', 'Trạng thái', 'Bắt đầu', 'Gửi lúc', 'Thời gian làm (phút)', 'Ngôn ngữ phiếu'], keys = [];
        for (const q of Q) {
            head.push(`${q.n}. ${q.q}`);
            keys.push(q.k);
            if (q.d) {
                head.push(`${q.n}. (mô tả)`);
                keys.push(q.k + '_d');
            }
            if (q.note) {
                head.push(`${q.n}. (ghi chú)`);
                keys.push(q.k + '_note');
            }
        }
        const rows = [...R].sort((a, b) => (a.startedAt || 0) - (b.startedAt || 0));
        const lines = rows.map((r, i) => [i + 1, r.status === 'complete' ? 'Hoàn thành' : 'Dở dang', day(r.startedAt), day(r.completedAt || r.updatedAt), r.durationSec ? Math.round(r.durationSec / 6) / 10 : '', LNAME[r.lang || 'vi'] || r.lang].concat(keys.map(k => { var _a, _b; return (_b = (_a = r.answers) === null || _a === void 0 ? void 0 : _a[k]) !== null && _b !== void 0 ? _b : ''; })));
        return { head, rows: lines };
    }
    function tabVisits() {
        const head = ['Mã thiết bị', 'Lần đầu', 'Lần cuối', 'Số lượt', 'Loại máy', 'Hệ điều hành', 'Trình duyệt', 'Màn hình', 'Khung nhìn', 'Tỉ lệ điểm ảnh', 'Ngôn ngữ', 'Múi giờ', 'Mạng', 'Số nhân CPU', 'RAM (GB)', 'Quốc gia', 'Tỉnh/vùng', 'Thành phố', 'Mã băm IP', 'Nguồn', 'User agent'];
        const lines = ADM.visits.map(v => { const d = v.device || {}, g = v.geo || {}; return [v.vid, day(v.firstAt), day(v.lastAt), v.count || 1, d.type, d.os, d.browser, d.screen, d.viewport, d.dpr, d.lang, d.tz, d.net, d.cores, d.mem, g.country, g.region, g.city, g.ipHash, v.referrer, d.ua]; });
        return { head, rows: lines };
    }
    const toCSV = t => '\ufeff' + [t.head].concat(t.rows).map(r => r.map(cell).join(',')).join('\r\n');
    /* thống kê từng câu: mỗi đáp án một dòng, kèm số phiếu và tỉ lệ */
    function tabStats(R) {
        const rows = [];
        for (const q of Q) {
            const got = R.filter(r => has(r, q.k)), n = got.length, add = (a, c, p) => rows.push([q.s, q.n, q.q, a, c, p]);
            if (q.t === 'scale' || q.t === 'nps') {
                const v = got.map(r => Number(ans(r, q.k))), st = stats(v);
                for (let i = q.t === 'nps' ? 0 : 1; i <= (q.t === 'nps' ? 10 : 5); i++) {
                    const c = v.filter(x => x === i).length;
                    add(i, c, n ? { pct: c / n } : '');
                }
                add('Điểm trung bình', st.n ? Math.round(st.avg * 100) / 100 : '', '');
            }
            else if (q.t === 'short' || q.t === 'long' || q.t === 'text')
                add('(tự luận) số phiếu có trả lời', n, '');
            else {
                const m = new Map(count(got, r => ans(r, q.k))), all = q.t === 'select' ? [...m.keys()] : [...new Set([...(q.o || []), ...m.keys()])];
                all.forEach(o => add(o, m.get(o) || 0, n ? { pct: (m.get(o) || 0) / n } : ''));
            }
        }
        return { head: ['Phần', 'Câu số', 'Câu hỏi', 'Đáp án', 'Số phiếu / điểm', 'Tỉ lệ'], rows, widths: [8, 9, 60, 36, 17, 10] };
    }
    function exportXlsx(R) {
        if (!R.length)
            return xnote('Không có phiếu nào khớp bộ lọc. Đổi bộ lọc “Trạng thái” sang “Tất cả” rồi thử lại.');
        const T = tabResp(R);
        dl(`khao-sat-lgbt-${dkey(Date.now())}.xlsx`, makeXlsx([Object.assign({ name: 'Câu trả lời' }, T), Object.assign({ name: 'Thống kê từng câu' }, tabStats(R)), Object.assign({ name: 'Lượt truy cập' }, tabVisits())], { color: '8A1C1C' }));
    }
    function report(R) {
        const lines = [`BÁO CÁO KHẢO SÁT NGƯỜI DÙNG LGBT`, `Xuất lúc: ${dstr(Date.now())}`, `Số phiếu (theo bộ lọc): ${R.length}`, `Thiết bị truy cập: ${ADM.visits.length}`, ''];
        for (const s of Object.keys(SECS)) {
            lines.push(`== Phần ${s}: ${SECS[s].t} ==`);
            for (const q of Q.filter(x => x.s === s)) {
                const got = R.filter(r => has(r, q.k));
                lines.push(`${q.n}. ${q.q} (${got.length} trả lời)`);
                if (q.t === 'scale' || q.t === 'nps') {
                    const st = stats(got.map(r => Number(ans(r, q.k))));
                    lines.push(`   Trung bình: ${st.n ? fmt(st.avg) : '–'} · Trung vị: ${st.n ? fmt(st.med) : '–'}`);
                }
                else if (q.t === 'short' || q.t === 'long')
                    got.slice(0, 50).forEach(r => lines.push(`   - ${String(ans(r, q.k)).replace(/\s+/g, ' ')}`));
                else
                    count(got, r => ans(r, q.k)).forEach(([k, c]) => lines.push(`   ${k}: ${c} (${pct(c, got.length)}%)`));
            }
            lines.push('');
        }
        return '﻿' + lines.join('\r\n');
    }
    function pExport(R) {
        return `<div class="grid2">
   <div class="box"><h3>Kết quả khảo sát (Excel)</h3><p class="sub2">${R.length} phiếu theo bộ lọc. Một file .xlsx gồm 3 trang tính: câu trả lời, thống kê từng câu, lượt truy cập.</p><button class="btn pri" data-x="xlsx" type="button">Tải khao-sat-lgbt.xlsx</button></div>
   <div class="box"><h3>Câu trả lời (CSV)</h3><p class="sub2">${R.length} phiếu theo bộ lọc, mỗi phiếu một dòng, kèm thông tin thiết bị và khu vực. Mở bằng Excel hoặc Google Sheets.</p><button class="btn pri" data-x="resp" type="button">Tải khao-sat-cau-tra-loi.csv</button></div>
   <div class="box"><h3>File phân tích gọn (Excel, CSV)</h3><p class="sub2">${R.length} phiếu theo bộ lọc, chỉ gồm câu trả lời và thời gian làm, xếp theo thứ tự thời gian. Không kèm thông tin thiết bị, mạng hay cột kiểm tra. Dùng để phân tích và đưa vào báo cáo; file đầy đủ ở trên là bản gốc lưu trữ.</p><button class="btn pri" data-x="litex" type="button">Tải Excel</button> <button class="btn" data-x="lite" type="button">Tải CSV</button></div>
   <div class="box"><h3>Lượt truy cập (CSV)</h3><p class="sub2">${ADM.visits.length} thiết bị: loại máy, hệ điều hành, trình duyệt, màn hình, khu vực.</p><button class="btn pri" data-x="visit" type="button">Tải khao-sat-truy-cap.csv</button></div>
   <div class="box"><h3>Báo cáo tóm tắt (TXT)</h3><p class="sub2">Thống kê từng câu dạng văn bản, dán thẳng vào báo cáo.</p><button class="btn" data-x="report" type="button">Tải bao-cao-khao-sat.txt</button></div>
   <div class="box"><h3>Toàn bộ dữ liệu (JSON)</h3><p class="sub2">Sao lưu đầy đủ, gồm cả ảnh chụp màn hình.</p><button class="btn" data-x="json" type="button">Tải khao-sat-day-du.json</button></div></div><p class="good" id="xmsg"></p>`;
    }
    /* Giữ đường dẫn tải tới lần xuất sau: Safari hỏi quyền tải trước khi đọc tệp, thu hồi sớm thì không ra file. */
    let dlUrl = '';
    function xnote(t) { const l = ['xmsg', 'cmsg', 'xtop'].map($).filter(Boolean); l.forEach(e => e.textContent = ''); if (l[0])
        l[0].textContent = t; return l[0]; }
    function dl(name, data, type) {
        if (dlUrl)
            URL.revokeObjectURL(dlUrl);
        dlUrl = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type }));
        const link = () => { const a = document.createElement('a'); a.href = dlUrl; a.download = name; return a; }, a = link();
        document.body.appendChild(a);
        a.click();
        a.remove();
        const m = xnote('Đã tạo ' + name + '. Không thấy file trong mục Tải về? ');
        if (m) {
            const l = link();
            l.textContent = 'Bấm vào đây để tải';
            m.appendChild(l);
        }
    }
    const guard = f => { try {
        f();
    }
    catch (e) {
        console.error(e);
        xnote('Không xuất được file: ' + (e && e.message || e));
    } };
    async function exportJSON(d, b) {
        b.disabled = true;
        let bad = 0;
        const withImg = ADM.resp.filter(r => r.imgCount > 0), out = ADM.resp.map(r => (Object.assign(Object.assign({}, r), { images: [] })));
        for (const [i, r] of withImg.entries()) {
            xnote(`Đang lấy ảnh ${i + 1}/${withImg.length}…`);
            try {
                const j = await fetch('/api/results?img=' + encodeURIComponent(r.id), { headers: admH(), cache: 'no-store' }).then(x => { if (!x.ok)
                    throw new Error(x.status); return x.json(); });
                out.find(x => x.id === r.id).images = j.images || [];
            }
            catch (e) {
                bad++;
            }
        }
        dl(`khao-sat-day-du-${d}.json`, JSON.stringify({ exportedAt: new Date().toISOString(), questions: Q.map(({ k, n, s, t, q, o }) => ({ k, n, s, t, q, o })), responses: out, visits: ADM.visits }, null, 1), 'application/json');
        b.disabled = false;
        if (bad && $('xmsg'))
            $('xmsg').append(` Lưu ý: ${bad} phiếu chưa lấy được ảnh, file này thiếu các ảnh đó.`);
    }
    function bindExport(R) {
        const d = dkey(Date.now());
        document.querySelectorAll('[data-x]').forEach(b => b.onclick = () => guard(() => {
            const x = b.dataset.x;
            if (x === 'xlsx')
                exportXlsx(R);
            if (x === 'litex')
                dl(`khao-sat-phan-tich-${d}.xlsx`, makeXlsx([Object.assign({ name: 'Câu trả lời' }, tabLite(R))], { color: '8A1C1C' }));
            if (x === 'lite')
                dl(`khao-sat-phan-tich-${d}.csv`, toCSV(tabLite(R)), 'text/csv;charset=utf-8');
            if (x === 'resp')
                dl(`khao-sat-cau-tra-loi-${d}.csv`, toCSV(tabResp(R)), 'text/csv;charset=utf-8');
            if (x === 'visit')
                dl(`khao-sat-truy-cap-${d}.csv`, toCSV(tabVisits()), 'text/csv;charset=utf-8');
            if (x === 'report')
                dl(`bao-cao-khao-sat-${d}.txt`, report(R), 'text/plain;charset=utf-8');
            if (x === 'json')
                exportJSON(d, b);
        }));
    }
    /* ===== điều hướng ===== */
    let polBack = '';
    function render() {
        const adm = location.hash === '#quan-tri', pol = { '#dieu-khoan': 'terms', '#bao-mat': 'privacy', '#dieu-khoan-bao-mat': 'security', '#thoa-thuan': 'agree' }[location.hash];
        if (adm)
            view = 'admin';
        else if (pol) {
            if (view !== 'policy')
                polBack = view;
            view = 'policy';
        }
        else if (view === 'admin' || view === 'policy') {
            view = view === 'policy' && polBack === 'agree' ? 'agree' : 'home';
            polBack = '';
        } /* đọc điều khoản từ màn hình thoả thuận thì quay lại đúng màn hình đó */
        if ((view === 'form' || view === 'review') && !agreed())
            view = 'agree';
        if (view === 'form')
            step = Math.max(0, Math.min(step, steps().length - 1));
        if (!adm && !pol && (S.view !== view || S.step !== step)) {
            S.view = view;
            S.step = step;
            save();
        }
        main.classList.toggle('wide', adm);
        $('next').disabled = false;
        $('nav').hidden = !(view === 'form' || view === 'review');
        $('mascot').hidden = adm || view === 'policy' || view === 'agree';
        document.body.classList.toggle('formview', view === 'form' || view === 'review');
        $('foot').hidden = view === 'form' || view === 'review';
        $('progBox').hidden = adm;
        if (view === 'home')
            home();
        else if (view === 'form')
            form();
        else if (view === 'review')
            review();
        else if (view === 'done')
            done();
        else if (view === 'agree')
            agreeView();
        else if (view === 'policy')
            policy(pol);
        else {
            ADM.tok ? loadAdmin() : adminGate();
        }
        if (!adm)
            meter();
        scrollTo(0, 0);
        if (typeof layoutMascot === 'function')
            try {
                layoutMascot();
            }
            catch (e) { }
    }
    addEventListener('hashchange', render);
    /* logo: hiệu ứng xoay rồi về trang chào (câu trả lời vẫn được giữ) */
    $('brand').onclick = e => {
        e.preventDefault();
        const l = $('logo'), w = l.parentNode;
        l.classList.remove('spin');
        w.classList.remove('ping');
        void l.offsetWidth;
        l.classList.add('spin');
        w.classList.add('ping');
        setTimeout(() => { l.classList.remove('spin'); w.classList.remove('ping'); }, 850);
        if (view === 'form' || view === 'review')
            flush();
        if (location.hash && location.hash !== '#') {
            view = 'home';
            history.pushState('', document.title, location.pathname + location.search);
        }
        view = 'home';
        render();
        try {
            scrollTo({ top: 0, behavior: 'smooth' });
        }
        catch (_) {
            scrollTo(0, 0);
        }
    };
    /* ===== linh vật: kéo thả + cổ vũ ===== */
    const M = $('mascot'), MB = $('mbody'), BUB = $('bub'), RM = matchMedia('(prefers-reduced-motion: reduce)');
    let bubT = 0, drag = null;
    function placeBub() {
        const r = M.getBoundingClientRect();
        M.classList.toggle('left', r.left + r.width / 2 < innerWidth / 2);
        M.classList.toggle('below', r.top < 140);
        /* giữ bong bóng nằm trong màn hình, không làm trang trượt ngang */
        const w = BUB.offsetWidth, W = document.documentElement.clientWidth, L = M.classList.contains('left'), x = L ? r.left + 4 : r.right - 4 - w, dx = Math.max(8, Math.min(W - w - 8, x)) - x;
        BUB.style.marginLeft = L ? dx + 'px' : '';
        BUB.style.marginRight = L ? '' : -dx + 'px';
    }
    function say(text, ms) { if (!text)
        return; BUB.textContent = text; placeBub(); BUB.classList.add('show'); clearTimeout(bubT); bubT = setTimeout(() => BUB.classList.remove('show'), ms || (innerWidth < 700 ? 3000 : 4500)); }
    function anim(c) { M.classList.remove('jump', 'shake'); void M.offsetWidth; M.classList.add(c); }
    function cheer(text, big) { anim('jump'); say(text); if (big)
        burst(8); }
    function grumble(text) { anim('shake'); say(text); }
    M.addEventListener('animationend', e => { if (e.animationName === 'jump' || e.animationName === 'shake')
        M.classList.remove('jump', 'shake'); });
    function burst(n = 22) {
        if (RM.matches || M.hidden)
            return;
        const r = MB.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 3, em = ['🎉', '✨', '🏺', '💙', '🧡', '⭐'];
        for (let i = 0; i < n; i++) {
            const e = document.createElement('span');
            e.className = 'spark';
            e.textContent = em[i % em.length];
            const a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 130;
            e.style.left = cx + 'px';
            e.style.top = cy + 'px';
            e.style.setProperty('--dx', Math.cos(a) * d + 'px');
            e.style.setProperty('--dy', Math.sin(a) * d - 60 + 'px');
            e.style.setProperty('--r', (Math.random() * 360 - 180) + 'deg');
            document.body.appendChild(e);
            setTimeout(() => e.remove(), 1200);
        }
    }
    function setPos(x, y) {
        const w = M.offsetWidth, h = M.offsetHeight;
        x = Math.max(4, Math.min(innerWidth - w - 4, x));
        y = Math.max(64, Math.min(innerHeight - h - 4, y));
        M.style.left = x + 'px';
        M.style.top = y + 'px';
        M.style.right = 'auto';
        M.style.bottom = 'auto';
        placeBub();
    }
    const moved = () => { try {
        return !!localStorage.getItem('lgbt-mascot');
    }
    catch (e) {
        return false;
    } };
    function layoutMascot() {
        if (drag || M.hidden)
            return;
        const fv = document.body.classList.contains('formview'), hs = document.querySelector('.hslot');
        const small = innerWidth < 1060 && !moved(), dock = small && fv, hdock = small && !fv && !!hs;
        document.body.classList.toggle('docked', dock);
        document.body.classList.toggle('hdock', hdock);
        M.classList.toggle('dock', dock || hdock);
        M.removeAttribute('style');
        if (dock) {
            const r = $('mslot').getBoundingClientRect();
            M.style.left = r.left + 'px';
            M.style.top = (r.bottom - M.offsetHeight + 2) + 'px';
            M.style.right = 'auto';
            M.style.bottom = 'auto';
        }
        else if (hdock) {
            const r = hs.getBoundingClientRect();
            M.style.position = 'absolute';
            M.style.left = (r.left + scrollX) + 'px';
            M.style.top = (r.bottom + scrollY - M.offsetHeight) + 'px';
            M.style.right = 'auto';
            M.style.bottom = 'auto';
        }
        else if (moved())
            restorePos();
        else
            M.removeAttribute('style');
        placeBub();
    }
    function restorePos() { try {
        const p = JSON.parse(localStorage.getItem('lgbt-mascot') || 'null');
        if (p && isFinite(p.fx) && isFinite(p.fy))
            setPos(p.fx * innerWidth, p.fy * innerHeight);
    }
    catch (e) { } }
    MB.addEventListener('pointerdown', e => { if (e.button > 0)
        return; const r = M.getBoundingClientRect(); drag = { x: e.clientX, y: e.clientY, ox: r.left, oy: r.top, moved: false }; try {
        MB.setPointerCapture(e.pointerId);
    }
    catch (_) { } });
    MB.addEventListener('pointermove', e => {
        if (!drag)
            return;
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) < 6)
            return;
        if (!drag.moved) {
            drag.moved = true;
            M.style.position = '';
            M.classList.add('drag');
            M.classList.remove('dock');
            document.body.classList.remove('hdock');
            BUB.classList.remove('show');
        }
        setPos(drag.ox + dx, drag.oy + dy);
        e.preventDefault();
    });
    MB.addEventListener('pointerup', () => {
        if (!drag)
            return;
        const m = drag.moved;
        drag = null;
        M.classList.remove('drag');
        if (m) {
            const r = M.getBoundingClientRect();
            try {
                localStorage.setItem('lgbt-mascot', JSON.stringify({ fx: r.left / innerWidth, fy: r.top / innerHeight }));
            }
            catch (e) { }
            layoutMascot();
            cheer(pick('drag'));
        }
        else {
            cheer(pick('tap'));
            if (Math.random() < .35)
                burst(10);
        }
    });
    MB.addEventListener('pointercancel', () => { drag = null; M.classList.remove('drag'); });
    MB.addEventListener('click', e => { if (e.detail === 0)
        cheer(pick('tap')); });
    MB.addEventListener('dblclick', () => { try {
        localStorage.removeItem('lgbt-mascot');
    }
    catch (e) { } layoutMascot(); });
    addEventListener('resize', layoutMascot);
    /* ===== đổi ngôn ngữ ===== */
    function applyLang() {
        document.documentElement.lang = LANG === 'zh' ? 'zh-Hans' : LANG;
        document.title = tr('title');
        $('lang').value = LANG;
        $('tTag').textContent = tr('tag');
        $('tSub').textContent = tr('sub');
        $('tProg').textContent = tr('prog');
        $('theme').setAttribute('aria-label', tr('theme'));
        $('tFoot').textContent = tr('foot');
        $('tAdm').textContent = tr('admin');
        $('tPh').textContent = tr('photos');
        $('tTerms').textContent = tr('terms');
        $('brand').setAttribute('aria-label', tr('toHome'));
        $('tSite').textContent = tr('site');
        $('tSec').textContent = tr('secTerms');
        $('tNo') && ($('tNo').textContent = tr('noscript'));
        $('tPriv').textContent = tr('privacyL');
        MB.setAttribute('aria-label', tr('mascot'));
        MB.title = tr('mascot');
    }
    $('lang').onchange = e => { LANG = e.target.value; try {
        localStorage.setItem('lgbt-lang', LANG);
    }
    catch (_) { } applyLang(); const y = scrollY; render(); scrollTo(0, y); };
    applyLang();
    layoutMascot();
    if (S.dirty || S.wantComplete)
        setTimeout(() => flush(), 1500);
    const root = document.documentElement;
    (() => { let t = null; try {
        t = localStorage.getItem('lgbt-theme');
    }
    catch (e) { } root.classList.toggle('dark', t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches); })();
    $('theme').onclick = () => { const on = root.classList.toggle('dark'); try {
        localStorage.setItem('lgbt-theme', on ? 'dark' : 'light');
    }
    catch (e) { } };
    render();
}
