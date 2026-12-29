# Đặt phòng họp

**Bản chạy:** Chưa triển khai trực tuyến. Chạy trên máy theo hướng dẫn bên dưới.

Ứng dụng đặt phòng với React, Node.js và SQLite. Bản 0.2 từ chối hủy lịch đã bắt đầu hoặc đã hủy.

## Chạy trên máy

Yêu cầu Node.js 22.13 trở lên.

```sh
npm ci
npm test
npm run build
npm start
```

Mở http://localhost:5191. Dữ liệu mặc định nằm ở `server/data.db` và được giữ khi khởi động lại. Có thể đặt `PORT` và `DB_PATH` để chọn cổng và tệp SQLite khác.

## Tài liệu

- [Plan](docs/plans/booking-cancellation.md)
- [Nhật ký giao việc](docs/delegation-log.md)
- [Bảng kiểm](docs/evidence/verification.md)
- [Ảnh kiểm thử giao diện](docs/evidence/screenshots/README.md)
- [Hướng dẫn triển khai](docs/deploy.md)
- [Lịch sử phát hành](CHANGELOG.md)
