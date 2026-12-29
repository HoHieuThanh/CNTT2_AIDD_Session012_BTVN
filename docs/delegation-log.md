# Nhật ký giao việc

| Task | Lời giao tóm tắt | Agent làm gì | Cách kiểm | Xử lý | Commit |
|---|---|---|---|---|---|
| Plan | Lập tiêu chí và hai task TDD | Viết plan và ví dụ | Đọc phạm vi, thời điểm và thứ tự kiểm tra | Làm rõ ưu tiên kiểm trạng thái trước thời gian | `48288c5` |
| Đỏ 1 | Chỉ viết test lịch đã bắt đầu | Thêm test quá giờ và đúng giờ | Xem 200 thay vì 409 trong red-1 | Giữ nguyên test khi viết mã | `a36e8d2` |
| Xanh 1 | Thực hiện quy tắc thời gian | Phiên làm việc bổ sung kiểm tra giờ | Chạy toàn bộ test, xem diff tests trống | Sửa cách ghép ngày giờ trước khi ghi green-1 | `d9e8740` |
| Đỏ 2 | Chỉ viết test hủy lại | Thêm test single và following | Xem 200 thay vì 409 trong red-2 | Giữ nguyên test khi viết mã | `2e5d0a5` |
| Xanh 2 | Thực hiện quy tắc đã hủy | Phiên làm việc bổ sung kiểm tra trạng thái | Chạy toàn bộ test, xem diff tests trống | Kiểm tra trạng thái trước thời gian | `f163ada` |
| Thử bỏ quy tắc | Bỏ tạm kiểm tra đã hủy | Agent bỏ dòng kiểm tra, chạy test rồi git restore | Hai test hủy lại trượt, sau khôi phục 12 test qua | Không commit mã tạm | Xem mutation.txt |
