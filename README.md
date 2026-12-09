# Khảo sát người dùng LGBT

Website khảo sát trải nghiệm trên sàn gốm Bát Tràng [lgbt-nine.vercel.app](https://lgbt-nine.vercel.app). Có 30 câu chia thành 8 phần (A–H), làm từng phần một. Phần G chỉ hiện cho Người bán hoặc Cả hai, và câu 28 cho đính kèm ảnh chụp màn hình. Ai có link cũng trả lời được, không cần đăng nhập.

- `index.html`: giao diện khảo sát và trang Quản trị viên (`/#ket-qua`).
- `api/submit.js`: nhận phiếu và lưu vào Upstash Redis. Nếu chưa nối Redis, phiếu được chuyển sang Google Sheet.
- `api/results.js`: trả toàn bộ phiếu cho quản trị viên, có mật khẩu `ADMIN_KEY`.
- `apps-script/Code.gs`: (tuỳ chọn) ghi phiếu vào Google Sheet.

## Cài đặt trên Vercel (khoảng 3 phút)

1. **Import:** chọn Add New → Project → repo `khaosatlgbt`. Framework chọn *Other*, rồi Deploy.
2. **Nơi lưu phiếu:** trong project, mở tab **Storage**, chọn **Create Database → Upstash for Redis** (gói Free). Đặt tên, chọn region Singapore, rồi **Connect** vào project này. Vercel sẽ tự thêm biến `KV_REST_API_URL` và `KV_REST_API_TOKEN`.
3. **Mật khẩu quản trị:** vào Settings → Environment Variables và thêm `ADMIN_KEY`, giá trị là một mật khẩu do bạn tự đặt.
4. Vào **Deployments**, mở bản mới nhất và chọn **Redeploy** để các biến có hiệu lực.

Xem kết quả: mở `https://<tên-project>.vercel.app/#ket-qua` (hoặc bấm "Quản trị viên" ở cuối trang) rồi nhập `ADMIN_KEY`. Trang này có số phiếu, NPS, biểu đồ từng câu, từng phiếu kèm ảnh, và nút tải CSV.

## Tuỳ chọn: lưu vào Google Sheet thay cho Redis

Tạo Google Sheet, mở Tiện ích mở rộng → Apps Script và dán `apps-script/Code.gs`. Triển khai thành Ứng dụng web (truy cập: Bất kỳ ai), rồi đặt URL vào biến `SHEET_WEBHOOK_URL` trên Vercel. Biến này chỉ được dùng khi chưa nối Redis.

Muốn chạy thử trên máy thì dùng `npx vercel dev`.
