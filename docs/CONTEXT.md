# Vibe Coding 101 - Glossary of Terms

Tài liệu này lưu trữ các thuật ngữ chuẩn và ranh giới định nghĩa được thống nhất cho khóa học **Vibe Coding 101** của CodeGym.

---

## Glossary (Thuật ngữ)

### 1. Vibe Coding (Vibe Code)
Mô hình phát triển phần mềm bằng ngôn ngữ tự nhiên, trong đó con người đóng vai trò là Nhà thiết kế, Người điều phối và Người kiểm duyệt (Orchestrator, Architect, Reviewer), còn các AI Agent (như Cursor, v0, Lovable, Claude, GitHub Copilot) đóng vai trò là Người thực thi (Executor). Con người tập trung vào việc mô tả ý tưởng, thiết lập ngữ cảnh và kiểm soát chất lượng code thay vì viết code thủ công.

### 2. Vòng lặp 5 bước (5-Step Vibe Coding Loop)
Quy trình cốt lõi mà học viên áp dụng ở Buổi 1 khi phát triển sản phẩm với AI:
1.  **Ý tưởng (Idea)**: Xác định rõ tính năng muốn xây dựng.
2.  **Mô tả (Prompt)**: Diễn đạt yêu cầu bằng ngôn ngữ tự nhiên rõ ràng.
3.  **Thực thi (Execute)**: Để AI sinh mã nguồn hoặc chỉnh sửa code.
4.  **Kiểm thử (Test)**: Chạy thử trên trình duyệt để phát hiện lỗi.
5.  **Lặp & Mở rộng (Iterate)**: Sửa lỗi và phát triển thêm tính năng qua nhiều vòng prompt liên tiếp.

### 3. Bộ công cụ AI Agent Squad
Tập hợp các công cụ AI hỗ trợ phát triển phần mềm nhanh chóng:
*   **v0.dev / Lovable.dev**: Sinh nhanh giao diện (Frontend Layout) và ứng dụng web tương tác cực đẹp từ prompt.
*   **Cursor IDE**: Môi trường lập trình tích hợp AI (IDE) chuyên dụng, nơi học viên thực hiện vibe code, quản lý context và sửa lỗi.
*   **Claude / GPT-4o / GitHub Copilot**: Các mô hình ngôn ngữ lớn làm việc trợ lý hỗ trợ hỏi đáp, giải thích và gợi ý code.

### 4. Các tính năng cốt lõi của Cursor IDE
*   **Chat Panel (`Cmd/Ctrl + L`)**: Khung hỏi đáp hỗ trợ tìm hiểu mã nguồn, giải thích lỗi hoặc yêu cầu chỉnh sửa nhỏ.
*   **Agent Mode / Composer (`Cmd/Ctrl + I`)**: Chế độ tác nhân đa file, tự động lập kế hoạch và sửa đổi mã nguồn trên nhiều tệp tin cùng lúc.
*   **Context Tags (`@`)**: Thao tác nạp các file (`@Files`), thư mục (`@Folders`), hoặc trang web tài liệu (`@Web`) làm ngữ cảnh đầu vào cho AI.
*   **Phân biệt Ask vs Agent**: Chế độ Ask chỉ trả lời giải thích bằng chữ, chế độ Agent trực tiếp can thiệp chỉnh sửa mã nguồn.

### 5. Lưu trữ dữ liệu phía trình duyệt (Local Storage & State)
*   **Trọng tâm kỹ thuật**: Để tối giản hóa việc phát triển cho người mới bắt đầu, khóa học tập trung vào việc quản lý trạng thái tại chỗ (Client-side State) và lưu trữ dữ liệu bền vững qua **Local Storage** của trình duyệt (giúp dữ liệu không bị mất đi khi F5 tải lại trang).

### 6. Workflow 4 lớp chuyên nghiệp (4-Layer Workflow)
Quy trình phát triển phần mềm có kỷ luật được học ở Buổi 3:
1.  **PRD/Spec (Lớp 1)**: Viết tài liệu đặc tả sản phẩm ngắn gọn trước khi vibe code.
2.  **Plan (Lớp 2)**: Sử dụng Plan Mode hoặc yêu cầu AI lên kế hoạch thực hiện từng bước trước khi bắt đầu sửa code.
3.  **Context (Lớp 3)**: Sử dụng các tệp cấu hình dài hạn như `CLAUDE.md` hoặc `Cursor Rules` để lưu trữ quy tắc của dự án.
4.  **Review & Iterate (Lớp 4)**: Đọc soát kế hoạch và mã nguồn AI sinh ra trước khi chấp nhận (Accept), sử dụng Git để quản lý phiên bản.

### 7. Đặc tả sản phẩm ngắn (Mini PRD)
Tài liệu viết bằng tiếng Việt mô tả ngắn gọn về mục tiêu, giao diện và logic của ứng dụng. Học viên sử dụng các công cụ AI hỗ trợ viết PRD hoặc kỹ năng cấu trúc của dự án để làm tài liệu định hướng cho AI Agent hiểu rõ bối cảnh dự án.

### 8. User Story (Câu chuyện Người dùng)
Mô tả tính năng từ góc nhìn của người dùng cuối. Cấu trúc chuẩn: *"Là một [vai trò], tôi muốn [hành động] để [lợi ích/giá trị]"*. Ví dụ: *"Là một người dùng, tôi muốn lưu danh sách công việc hàng ngày vào trình duyệt để không bị mất khi tải lại trang."*

### 9. Khôi phục mã nguồn (Git Rollback / Discard Changes)
Phao cứu sinh giúp học viên khôi phục lại trạng thái chạy tốt gần nhất của mã nguồn khi bị rơi vào vòng lặp sửa lỗi của AI (Fix Loop). Trong Cursor, học viên sử dụng tính năng **Discard Changes** trong tab Source Control để rollback nhanh chóng.

### 10. Đánh giá đầu vào (Entrance Placement Test)
Bài đánh giá nhẹ nhàng về khả năng sử dụng máy tính, tư duy logic cơ bản và mức độ quen thuộc với các chatbot AI. Không kiểm tra cú pháp lập trình.
