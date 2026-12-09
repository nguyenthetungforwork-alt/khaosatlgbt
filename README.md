# Khảo sát người dùng LGBT

Website khảo sát trải nghiệm trên sàn gốm Bát Tràng [lgbt-nine.vercel.app](https://lgbt-nine.vercel.app). Có 30 câu chia thành 8 phần (A–H), làm từng phần một. Phần G chỉ hiện cho Người bán hoặc Cả hai, và câu 28 cho đính kèm ảnh chụp màn hình.

- `index.html`: toàn bộ giao diện khảo sát, không cần build.
- `api/submit.js`: hàm Vercel nhận phiếu rồi chuyển sang Google Sheet.
- `apps-script/Code.gs`: script ghi phiếu vào Google Sheet và lưu ảnh lỗi vào Google Drive.

## Cài nơi lưu kết quả (Google Sheet)

1. Tạo một Google Sheet mới, vào **Tiện ích mở rộng → Apps Script**.
2. Dán nội dung `apps-script/Code.gs` vào rồi bấm Lưu.
3. Chọn **Triển khai → Tùy chọn triển khai mới → Ứng dụng web**. Thực thi với tư cách *Tôi*, người có quyền truy cập *Bất kỳ ai*.
4. Sao chép URL Web App (`https://script.google.com/macros/s/.../exec`).

## Đưa lên Vercel

1. Trên vercel.com, chọn **Add New → Project** và import repo này. Framework chọn *Other*, không cần build command.
2. Vào **Settings → Environment Variables** và thêm biến `SHEET_WEBHOOK_URL` có giá trị là URL Web App ở trên.
3. Chạy lại Deploy. Mỗi phiếu gửi sẽ thành một dòng trong trang tính "Phản hồi".

Nếu muốn nút "Quản trị viên" mở thẳng bảng kết quả, dán link Google Sheet vào `const SHEET_URL = "";` trong `index.html`.

Muốn chạy thử trên máy thì dùng `npx vercel dev`.
