# Khảo sát người dùng LGBT

Website khảo sát trải nghiệm trên sàn gốm Bát Tràng [lgbt-nine.vercel.app](https://lgbt-nine.vercel.app). Ai có link cũng trả lời được, không cần đăng nhập.

## Tính năng

- **32 câu, 8 phần (A–H).** Có câu độ tuổi và nơi sinh (34 tỉnh, thành phố). Phần G chỉ hiện cho Người bán hoặc Cả hai.
- **Bắt buộc trả lời hết** mới được sang phần tiếp theo. Câu nào còn thiếu sẽ có viền đỏ.
- **Xem lại và sửa** trước khi gửi. Sau khi gửi vẫn sửa được, bản sửa cập nhật đúng phiếu cũ.
- **Lưu theo từng lượt:** mỗi lần bấm "Tiếp tục" phiếu được lưu lại, nên đo được người bỏ dở ở phần nào.
- **Ghi nhận mọi lượt truy cập:** loại máy, hệ điều hành, trình duyệt, màn hình, ngôn ngữ, mạng, khu vực gần đúng (theo Vercel). Không lưu IP gốc, chỉ lưu mã băm.
- **Quản trị** (`/#quan-tri`, cần mật khẩu quản trị) gồm các tab: Tổng quan và nhận định tự động, Phân tích từng câu, Phân tích chung (so sánh theo vai trò, độ tuổi, bảng chéo), Thiết bị & truy cập, Danh sách phiếu (xem ảnh, xoá phiếu) và Xuất file (Excel .xlsx gồm câu trả lời, thống kê từng câu và lượt truy cập; CSV câu trả lời, CSV truy cập, báo cáo TXT, JSON đầy đủ).

## Cấu trúc

- `index.html`: giao diện khảo sát và trang quản trị.
- `xlsx.js`: tạo tệp Excel ngay trên trình duyệt, không cần thư viện ngoài.
- `api/track.js`: ghi nhận lượt truy cập.
- `api/submit.js`: lưu phiếu, cả bản dở dang lẫn bản hoàn thành.
- `api/results.js`: dữ liệu cho quản trị viên, có kiểm tra mật khẩu.
- `api/_lib.js`: kết nối Upstash Redis.

## Cài đặt trên Vercel

1. Import repo vào Vercel, Framework chọn *Other*, rồi Deploy.
2. Mở tab **Storage**, chọn **Create Database → Upstash for Redis** (gói Free) rồi **Connect** vào project. Bước này tự thêm `KV_REST_API_URL` và `KV_REST_API_TOKEN`.
3. Bấm Redeploy.
4. (Nên làm) Mã nguồn chỉ giữ mã băm scrypt của mật khẩu, nhưng lịch sử commit cũ vẫn còn mật khẩu gốc. Hãy đặt biến môi trường `ADMIN_KEY` với mật khẩu mới, hoặc chuyển repo sang riêng tư.

## Bảo mật

- Trang khảo sát công khai, ai cũng trả lời được, không cần đăng nhập.
- Dữ liệu chỉ đọc được qua `/api/results` với mật khẩu quản trị. Sai quá 10 lần trong 15 phút thì mạng đó bị khoá tạm 15 phút.
- Giới hạn chống gửi ồ ạt: 1.500 lượt lưu phiếu và 300 lượt ghi truy cập mỗi 10 phút trên một mạng; tối đa 15.000 phiếu và 50.000 thiết bị để không làm đầy kho miễn phí.
- Mọi nội dung người dùng nhập đều được mã hoá khi hiển thị; ô CSV bắt đầu bằng `= + - @` được thêm dấu `'` để Excel không chạy công thức.
- Ảnh chỉ nhận JPEG base64 dưới 160 KB, tối đa 2 ảnh mỗi phiếu; danh sách tổng không kèm ảnh, ảnh tải riêng khi mở phiếu.
- Header bảo mật trong `vercel.json`: CSP (không cho chạy mã nhúng lạ), chặn nhúng trang vào iframe, nosniff, Referrer-Policy, Permissions-Policy.
- Không lưu IP gốc, chỉ lưu mã băm.

## Sửa mã

- Sửa `src/app.js` (mã gốc), rồi chạy `node tools/build.js` để sinh `app.js` (bản dịch ES2017 cho trình duyệt đời cũ) và `api/_schema.js` (danh sách đáp án hợp lệ cho máy chủ). Commit cả ba tệp.
- Câu không bắt buộc: các câu tự luận 12, 27, 30, 32 (`opt:1`) và ghi chú của câu 17, 29 (`note.opt`). Mọi câu chọn đáp án, thang điểm, tuổi, nơi sinh và phần mô tả khi chọn “Có/Khác” là bắt buộc.
- Phiếu tự lưu lên máy chủ 2,5 giây sau mỗi thay đổi, khi bấm Tiếp tục và khi rời trang; mất mạng thì giữ trên máy và tự gửi lại.
- Máy chủ và kho dữ liệu đặt tại vùng iad1 (Hoa Kỳ).
