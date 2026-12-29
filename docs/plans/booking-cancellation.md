# Quy tắc từ chối khi hủy lịch

## Mục tiêu và phạm vi

Bản 0.1 đã cho hủy lịch và lịch lặp. Bản 0.2 bổ sung hai điều kiện từ chối tại API: lịch đã bắt đầu và lịch đã hủy. Giữ quy trình xác nhận, lịch lặp và bản ghi SQLite hiện có. Không thay đổi cấu trúc hay xóa dữ liệu.

Thời điểm bắt đầu là ngày và giờ bắt đầu của lịch theo giờ Việt Nam (Asia/Ho_Chi_Minh). Tại đúng giờ bắt đầu cũng từ chối. Với thao tác hủy các buổi còn lại, kiểm tra trạng thái rồi thời điểm bắt đầu của buổi được chọn trước khi cập nhật bất kỳ bản ghi nào.

## Tiêu chí nghiệm thu

1. Hủy lịch tương lai đang đặt. Ví dụ đặt lịch phòng Sen ngày 14/12/2099 lúc 09:00–10:00, vào Lịch của tôi, bấm Hủy lịch và Xác nhận hủy. Thẻ chuyển sang Đã hủy, vẫn còn sau khi tải lại và khung giờ có thể đặt lại.
2. Từ chối lịch đã bắt đầu. Ví dụ với lịch ngày 14/12/2026 lúc 09:00–10:00 và thời điểm hiện tại sau 09:00, xác nhận hủy trả thông báo tiếng Việt rằng lịch đã bắt đầu; trạng thái vẫn Đã đặt sau khi tải lại. Tại đúng 09:00 cũng từ chối.
3. Từ chối hủy lần hai. Ví dụ hủy một lịch tương lai rồi gửi lại yêu cầu hủy cùng lịch. API trả 409 với thông báo đã hủy, bản ghi giữ Đã hủy và danh sách không xuất hiện nút Hủy lịch cho thẻ này.
4. Hủy chuỗi có kiểm tra buổi được chọn. Ví dụ tạo chuỗi ba buổi tương lai, hủy các buổi còn lại từ buổi hai. Buổi một vẫn Đã đặt, buổi hai và ba Đã hủy. Gửi lại yêu cầu hủy các buổi còn lại từ buổi hai phải bị từ chối và không sửa bất kỳ buổi nào.
5. Quay lại tại hộp thoại xác nhận không thay đổi dữ liệu. Ví dụ mở Hủy lịch cho một lịch tương lai, bấm Quay lại và tải lại trang. Thẻ vẫn Đã đặt.

## Kế hoạch TDD

### Task 1 — Từ chối lịch đã bắt đầu

- Đỏ: thêm test API trong tests/booking-cancellation.test.js cho lịch quá giờ bắt đầu và đúng giờ bắt đầu. Dùng thời gian cố định trong môi trường máy chủ test, không phụ thuộc ngày chạy. Kiểm tra HTTP 409, thông báo và trạng thái không đổi. Chạy npm test, lưu kết quả red-1.txt và commit test.
- Xanh: bổ sung kiểm tra thời gian trước khi cập nhật trạng thái ở server; giữ nguyên test. Chạy npm test, kiểm git diff -- tests trống, lưu green-1.txt và commit.
- Kiểm trên trình duyệt với lịch đã bắt đầu, xác nhận thấy thông báo và thẻ giữ Đã đặt. Lịch tương lai vẫn hủy được.

### Task 2 — Từ chối lịch đã hủy

- Đỏ: thêm test trong tests/booking-cancellation.test.js cho yêu cầu hủy lần hai, gồm scope single và following của chuỗi. Kiểm tra HTTP 409, thông báo và các bản ghi không đổi. Chạy npm test, lưu red-2.txt và commit test.
- Xanh: kiểm tra trạng thái trước khi kiểm tra giờ và trước mọi cập nhật, trả lỗi tiếng Việt khi đã hủy. Giữ nguyên test, chạy npm test và kiểm git diff -- tests trống, lưu green-2.txt và commit.
- Kiểm trên trình duyệt việc hủy, quay lại, tải lại và khung giờ mở lại. Thẻ đã hủy không có nút Hủy lịch. Kiểm trường hợp gửi lại yêu cầu khi thẻ cũ vẫn mở để thấy thông báo từ chối.

## Kiểm tra và phát hành

Tạm bỏ một điều kiện từ chối trong code, chạy npm test và ghi test bị trượt, sau đó git restore file code. Chạy lại npm test và npm run build. Ghi bảng kiểm trình duyệt, kết quả dữ liệu 0.1 và cách quay lại tag v0.1 trong docs/evidence/verification.md. Giữ nguyên SQLite đang có khi cập nhật bản phát hành và ghi hướng dẫn triển khai trong docs/deploy.md.

