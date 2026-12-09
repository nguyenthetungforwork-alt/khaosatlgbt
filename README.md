# Khảo sát người dùng LGBT

Website khảo sát trải nghiệm trên sàn gốm Bát Tràng [lgbt-nine.vercel.app](https://lgbt-nine.vercel.app). Ai có link cũng trả lời được, không cần đăng nhập.

## Tính năng

- **32 câu, 8 phần (A–H).** Có câu độ tuổi và nơi sinh (34 tỉnh, thành phố). Phần G chỉ hiện cho Người bán hoặc Cả hai.
- **Bắt buộc trả lời hết** mới được sang phần tiếp theo. Câu nào còn thiếu sẽ có viền đỏ.
- **Xem lại và sửa** trước khi gửi. Sau khi gửi vẫn sửa được, bản sửa cập nhật đúng phiếu cũ.
- **Lưu theo từng lượt:** mỗi lần bấm "Tiếp tục" phiếu được lưu lại, nên đo được người bỏ dở ở phần nào.
- **Ghi nhận mọi lượt truy cập:** loại máy, hệ điều hành, trình duyệt, màn hình, ngôn ngữ, mạng, khu vực gần đúng (theo Vercel). Không lưu IP gốc, chỉ lưu mã băm.
- **Quản trị** (`/#quan-tri`, mật khẩu mặc định `xoisankhoaimon`) gồm các tab: Tổng quan và nhận định tự động, Phân tích từng câu, Phân tích chung (so sánh theo vai trò, độ tuổi, bảng chéo), Thiết bị & truy cập, Danh sách phiếu (xem ảnh, xoá phiếu) và Xuất file (CSV câu trả lời, CSV truy cập, báo cáo TXT, JSON đầy đủ).

## Cấu trúc

- `index.html`: giao diện khảo sát và trang quản trị.
- `api/track.js`: ghi nhận lượt truy cập.
- `api/submit.js`: lưu phiếu, cả bản dở dang lẫn bản hoàn thành.
- `api/results.js`: dữ liệu cho quản trị viên, có kiểm tra mật khẩu.
- `api/_lib.js`: kết nối Upstash Redis.

## Cài đặt trên Vercel

1. Import repo vào Vercel, Framework chọn *Other*, rồi Deploy.
2. Mở tab **Storage**, chọn **Create Database → Upstash for Redis** (gói Free) rồi **Connect** vào project. Bước này tự thêm `KV_REST_API_URL` và `KV_REST_API_TOKEN`.
3. Bấm Redeploy.
4. (Nên làm) Repo đang để công khai nên ai cũng đọc được mật khẩu mặc định trong code. Hãy đặt biến môi trường `ADMIN_KEY` với mật khẩu mới để thay nó.
