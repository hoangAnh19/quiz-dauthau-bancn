# Thử nhu cầu cho gói ôn 30 ngày

- Xem đề 70 câu như cũ. Sau khi nộp, xem điểm và tối đa ba câu đã trả lời sai để ôn lại. Đề và đáp án không bị khóa.
- Giá 79.000đ là giá dự kiến. Nút mở bản nháp trong ứng dụng email. Chỉ email đã gửi tới địa chỉ hỗ trợ công khai mới là một đăng ký thực. Không thu tiền, không gửi thư tự động, không gửi email, đáp án hoặc điểm của người học vào GA4.
- Trong GA4 của QuizDauthau, lọc sự kiện `sprint_result_view` và `sprint_interest_click` trong bảy ngày. Dùng chỉ số Total users thay vì Event count khi so sánh số người. Người chặn phân tích có thể không được đếm. Lượt bấm không tương đương với lượt đăng ký.
- Trong Gmail, tìm `subject:"ONTHIDAUTHAU-30"` trong cùng khoảng ngày, đếm địa chỉ người gửi duy nhất. Không công bố địa chỉ email. Chỉ liên hệ những người chủ động gửi thư nếu gói mở.
- Nếu cần ngừng thử nghiệm, gỡ lời mời và sự kiện ở component StudySprint; có thể giữ phần ôn câu sai miễn phí.
