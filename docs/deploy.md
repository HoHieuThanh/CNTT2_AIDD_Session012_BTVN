# Triển khai

## Chạy bản phát hành

1. Dùng Node.js 22.13 trở lên, lấy đúng commit phát hành từ repo.
2. Chạy `npm ci`, `npm test` và `npm run build`.
3. Đặt `PORT` theo môi trường và `DB_PATH` trỏ tới tệp SQLite trên ổ lưu trữ bền vững. Thư mục chứa tệp phải tồn tại và cho phép ứng dụng ghi.
4. Chạy `npm start`. Máy chủ phục vụ cả giao diện đã build và API trên cùng cổng.
5. Kiểm tra `/api/health`, mở giao diện và xác nhận dữ liệu cũ còn nguyên. Cập nhật địa chỉ chạy thật ở đầu README sau khi triển khai thành công.

## Lưu dữ liệu và quay lại

Trước khi nâng cấp, dừng ứng dụng và sao lưu tệp SQLite. Khi nâng cấp, tiếp tục dùng đúng `DB_PATH` để giữ lịch cũ. Chỉ chạy một tiến trình trên mỗi tệp dữ liệu. Nếu cần quay lại, dừng ứng dụng, lấy mã tại tag `v0.1`, cài và build lại rồi chạy với cùng `DB_PATH`. Giữ bản sao lưu để phục hồi nếu cần.

`BOOKING_NOW` chỉ dùng khi chạy test với đồng hồ cố định. Không đặt biến này khi triển khai.
