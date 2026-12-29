# Bảng kiểm bản 0.2

- Bản chạy trực tuyến chưa có. Địa chỉ chạy tại máy là http://localhost:5191.
- Commit phát hành được xác định bằng `git rev-parse v0.2` sau khi gắn tag.

## Đỏ rồi xanh

| Task | Test trượt lúc đỏ | Kết quả xanh | Diff tests khi xanh |
|---|---|---|---|
| 1 | Lịch đã bắt đầu và đúng giờ bắt đầu trả 200 thay vì 409 | 10/10 qua, xem green-1.txt | Trống |
| 2 | Hủy lại lịch và hủy tiếp từ buổi đã hủy trả 200 thay vì 409 | 12/12 qua, xem green-2.txt | Trống |

## Thử bỏ quy tắc

| Quy tắc tạm bỏ | Test trượt | Khôi phục |
|---|---|---|
| Từ chối lịch đã hủy | Hai test hủy lại, xem mutation.txt | Đã git restore; chạy lại 12/12 qua |

## Thử trên trình duyệt

| Tiêu chí | Tại máy | Trên mạng |
|---|---|---|
| Hủy lịch tương lai và mở lại khung giờ | Chưa xác minh bằng thao tác UI | Chưa triển khai |
| Từ chối lịch đã bắt đầu | Chưa xác minh bằng thao tác UI | Chưa triển khai |
| Từ chối hủy lần hai | API đã kiểm tra, UI chưa xác minh | Chưa triển khai |
| Hủy chuỗi và từ chối yêu cầu lặp | API đã kiểm tra, UI chưa xác minh | Chưa triển khai |
| Quay lại hộp thoại, tải lại | Chưa xác minh bằng thao tác UI | Chưa triển khai |

Máy chủ đã chạy tại cổng 5191 và build thành công. Trình duyệt trong ứng dụng không kết nối được localhost. Công cụ điều khiển Cốc Cốc dừng vì chưa hỗ trợ áp dụng chính sách URL trên trình duyệt Windows này. Cần thực hiện các thao tác UI trên máy người dùng để hoàn tất bảng kiểm.

## Dữ liệu 0.1

`node scripts/verify-persistence.js` xác nhận bản ghi có sẵn trong SQLite vẫn đọc được sau khi đóng và mở lại cơ sở dữ liệu. Schema và mã khởi tạo cơ sở dữ liệu giữ nguyên so với v0.1. Xem persistence.txt.

## Quay lại bản 0.1

Dừng ứng dụng, sao lưu SQLite, lấy tag `v0.1`, chạy `npm ci`, `npm run build` và `npm start` với cùng `DB_PATH`. Xem docs/deploy.md.

## Phát hành

`npm test` qua 12/12 và `npm run build` thành công. Kết quả nằm trong release-test.txt và release-build.txt.
