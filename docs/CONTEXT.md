# Vibe Coding 101 - Glossary of Terms

Tài liệu này lưu trữ các thuật ngữ chuẩn và ranh giới định nghĩa được thống nhất cho khóa học **Vibe Coding 101** của CodeGym.

---

## Glossary (Thuật ngữ)

### 1. Vibe Coding (Vibe Code)
Phương pháp phát triển phần mềm trong đó bạn sử dụng AI và các mô hình ngôn ngữ lớn (LLM) để sinh mã nguồn thông qua câu lệnh ngôn ngữ tự nhiên thay vì viết tay thủ công. Ý tưởng cốt lõi là người dùng chỉ cần mô tả những gì ứng dụng cần thực hiện và AI sẽ tự động xây dựng nó. Phương pháp này cực kỳ hiệu quả cho việc tạo mẫu nhanh (fast prototyping), giúp quá trình phát triển nhanh hơn và dễ tiếp cận hơn đối với những người không phải là lập trình viên truyền thống mà không cần thiết phải đọc soát từng dòng code.
Trong mô hình này, con người đóng vai trò là Nhà thiết kế, Người điều phối và Người kiểm duyệt (Orchestrator, Architect, Reviewer), còn các AI Agent đóng vai trò là Người thực thi (Executor).

### 2. Tư duy Vibe Coder (The Vibe Coder Mindset)
Cách tiếp cận tư duy mới khi làm việc với các trợ lý lập trình AI:
*   **AI như một lập trình viên tập sự (Junior Developer)**: AI hoạt động tương tự một lập trình viên tập sự ngồi cạnh bên bạn. Thay vì chỉ hỏi một câu rồi rời đi, bạn cần duy trì đối thoại liên tục với nó: cung cấp ngữ cảnh, kiểm tra kết quả trả về, chỉ ra lỗi sai và kiên trì định hướng cho AI. Khi bạn giải thích ý tưởng rõ ràng, AI sẽ thực thi tốt hơn rất nhiều.
*   **Khác biệt so với lập trình truyền thống**: Thay vì phải thuộc lòng cú pháp chính xác và tự tay viết mọi dòng code, vai trò của bạn dịch chuyển sang thành "người chỉ đạo và điều phối". Bạn thiết lập tầm nhìn, đánh giá sản phẩm đầu ra và dẫn dắt dự án đi đúng hướng. Bạn vẫn cần hiểu nguyên lý lập trình cơ bản nhưng không cần ghi nhớ cú pháp hay tự mình giải quyết từng chi tiết nhỏ.

### 3. Vòng lặp 5 bước (5-Step Vibe Coding Loop)
Quy trình cốt lõi mà học viên áp dụng ở Buổi 1 khi phát triển sản phẩm với AI:
1.  **Ý tưởng (Idea)**: Xác định rõ tính năng muốn xây dựng.
2.  **Mô tả (Prompt)**: Diễn đạt yêu cầu bằng ngôn ngữ tự nhiên rõ ràng.
3.  **Thực thi (Execute)**: Để AI sinh mã nguồn hoặc chỉnh sửa code.
4.  **Kiểm thử (Test)**: Chạy thử trên trình duyệt để phát hiện lỗi.
5.  **Lặp & Mở rộng (Iterate)**: Sửa lỗi và phát triển thêm tính năng qua nhiều vòng prompt liên tiếp.
*   **Nguyên lý đi từng bước nhỏ (Work step by step)**: Phát triển và hoàn thiện từng tính năng một. Yêu cầu AI thực thi, tiến hành kiểm thử ngay để đảm bảo nó hoạt động, sau đó mới chuyển sang tính năng tiếp theo. Nếu bắt AI làm quá nhiều thứ cùng lúc, hệ thống sẽ bị lỗi và rất khó xác định nguyên nhân. Đi từng bước nhỏ giúp việc gỡ lỗi cực kỳ dễ dàng vì phạm vi thay đổi rất hẹp, giúp bạn biết chính xác lỗi bắt nguồn từ đâu.

### 4. Bộ công cụ AI Agent Squad
Tập hợp các công cụ AI hỗ trợ phát triển phần mềm nhanh chóng:
*   **Lovable (Lovable.dev)**: Công cụ sinh ứng dụng frontend hoàn chỉnh có thể tương tác từ mô tả văn bản. Đây là một trong những cách nhanh nhất để đi từ ý tưởng đến một sản phẩm chạy thử click được (MVP). Kết quả đầu ra đủ tốt để thử nghiệm sớm với người dùng, nhưng có thể cần tinh chỉnh lại bằng trình biên tập mã nguồn (code editor) trước khi sẵn sàng cho môi trường chạy thực tế (production).
*   **v0 (v0.dev)**: Công cụ sinh giao diện (UI generation tool) của Vercel. Bạn mô tả một component hoặc màn hình bằng ngôn ngữ tự nhiên thông thường và v0 sẽ tạo ra mã nguồn React sạch để đưa trực tiếp vào dự án. Nó phù hợp nhất cho việc tạo các thành phần giao diện riêng lẻ thay vì toàn bộ ứng dụng lớn; sử dụng v0 khi bạn cần một phần tử giao diện cụ thể một cách nhanh chóng mà không cần viết lại từ đầu.
*   **Cursor IDE**: Trình biên tập mã nguồn (code editor) được xây dựng trên nền tảng VS Code với sự hỗ trợ của AI tích hợp xuyên suốt. Công cụ này cực kỳ hữu ích để điều hướng và chỉnh sửa các kho mã nguồn lớn mà bạn không tự viết, giúp làm việc hiệu quả với mã nguồn do AI sinh ra. Người dùng có thể chọn bất kỳ phần nào của mã nguồn và yêu cầu AI giải thích, sửa đổi hoặc viết lại mà không cần phải đọc tất cả các dòng mã xung quanh. Đây là môi trường lập trình tích hợp AI (IDE) chuyên dụng giúp học viên thực hiện vibe code, quản lý context và sửa lỗi.
*   **Claude / GPT-4o / GitHub Copilot**: Các mô hình ngôn ngữ lớn làm việc trợ lý hỗ trợ hỏi đáp, giải thích và gợi ý code.

### 5. Các tính năng cốt lõi của Cursor IDE
*   **Chat Panel (`Cmd/Ctrl + L`)**: Khung hỏi đáp hỗ trợ tìm hiểu mã nguồn, giải thích lỗi hoặc yêu cầu chỉnh sửa nhỏ.
*   **Agent Mode / Composer (`Cmd/Ctrl + I`)**: Chế độ tác nhân đa file, tự động lập kế hoạch và sửa đổi mã nguồn trên nhiều tệp tin cùng lúc.
*   **Context Tags (`@`) & Minh họa bằng ví dụ (Illustrate AI with Examples)**: Thao tác nạp các file (`@Files`), thư mục (`@Folders`), hoặc trang web tài liệu (`@Web`) làm ngữ cảnh đầu vào. Nguyên tắc vàng là luôn cung cấp cho AI những thông tin thực tế trực quan để đối chiếu (nạp các file code hiện có, đính kèm ảnh chụp màn hình giao diện mẫu, hoặc liên kết đến tài liệu tham khảo). Càng cung cấp nhiều tài liệu liên quan, AI càng ít phải tự suy đoán bừa bãi và kết quả sinh code đầu ra sẽ chính xác hơn rất nhiều.
*   **Phân biệt Ask vs Agent**: Chế độ Ask chỉ trả lời giải thích bằng chữ, chế độ Agent trực tiếp can thiệp chỉnh sửa mã nguồn.

### 6. Lưu trữ dữ liệu phía trình duyệt (Local Storage & State)
*   **Trọng tâm kỹ thuật**: Để tối giản hóa việc phát triển cho người mới bắt đầu, khóa học tập trung vào việc quản lý trạng thái tại chỗ (Client-side State) và lưu trữ dữ liệu bền vững qua **Local Storage** của trình duyệt (giúp dữ liệu không bị mất đi khi F5 tải lại trang).

### 7. Workflow 4 lớp chuyên nghiệp (4-Layer Workflow)
Quy trình phát triển phần mềm có kỷ luật được học ở Buổi 3:
1.  **Spec-Driven Development - SDD (Lớp 1)**: Viết tài liệu đặc tả rõ ràng, đầy đủ trước khi bắt đầu vibe code.
2.  **Plan (Lớp 2)**: Sử dụng Plan Mode hoặc yêu cầu AI lên kế hoạch thực hiện từng bước trước khi bắt đầu sửa code.
3.  **Context (Lớp 3)**: Sử dụng các tệp cấu hình dài hạn như `CLAUDE.md` hoặc `Cursor Rules` để lưu trữ quy tắc của dự án.
4.  **Review & Iterate (Lớp 4)**: Đọc soát kế hoạch và mã nguồn AI sinh ra trước khi chấp nhận (Accept), sử dụng Git để quản lý phiên bản.

### 8. Phát triển Hướng Đặc tả (Spec-Driven Development - SDD) & PRD
Spec-Driven Development (SDD) nghĩa là viết một tài liệu đặc tả rõ ràng mô tả những gì bạn muốn xây dựng trước khi bắt đầu viết câu lệnh (prompt) cho AI. Thay vì nhảy ngay vào việc yêu cầu AI viết code, bạn sẽ mô tả chi tiết 4 yếu tố cốt lõi:
*   **Features (Tính năng)**: Các chức năng mà ứng dụng cần thực hiện.
*   **User Flows (Luồng người dùng)**: Các bước trải nghiệm và hành động của người dùng trên ứng dụng.
*   **Data Structure (Cấu trúc dữ liệu)**: Cách tổ chức, lưu trữ dữ liệu (ví dụ: Local Storage).
*   **Important Rules (Quy tắc quan trọng)**: Các giới hạn thiết kế, logic nghiệp vụ bắt buộc AI phải tuân theo.
Tài liệu này (thường lưu tại `/docs/PRD.md`) được nạp cho AI ở đầu mỗi phiên làm việc để AI luôn có bức tranh toàn cảnh về dự án và không tự ý suy đoán bừa bãi.
*   **Nguyên lý MVP và phân chia giai đoạn (MVP & Phasing)**: Lập kế hoạch những gì cần phát triển, không cố gắng xây dựng mọi thứ cùng một lúc. Hãy bắt đầu từ MVP, phiên bản đơn giản nhất có thể chạy được (Ví dụ: nếu làm app quản lý công việc - Task Manager, MVP chỉ cần thêm, xem và xóa công việc, không cần thêm gì khác). Sau đó chia nhỏ phần còn lại thành các giai đoạn (Giai đoạn 2: tài khoản người dùng, Giai đoạn 3: thông báo). Cách tiếp cận này giúp bạn luôn có sản phẩm chạy được ở mỗi giai đoạn, và AI sẽ sinh code chất lượng hơn khi nhận các tác vụ nhỏ, tập trung thay vì yêu cầu dựng cả app cùng lúc.

### 9. User Story (Câu chuyện Người dùng)
Mô tả tính năng từ góc nhìn của người dùng cuối. Cấu trúc chuẩn: *"Là một [vai trò], tôi muốn [hành động] để [lợi ích/giá trị]"*. Ví dụ: *"Là một người dùng, tôi muốn lưu danh sách công việc hàng ngày vào trình duyệt để không bị mất khi tải lại trang."*

### 10. Khôi phục mã nguồn (Git Rollback / Discard Changes)
Phao cứu sinh giúp học viên khôi phục lại trạng thái chạy tốt gần nhất của mã nguồn khi bị rơi vào vòng lặp sửa lỗi của AI (Fix Loop). Trong Cursor, học viên sử dụng tính năng **Discard Changes** trong tab Source Control để rollback nhanh chóng.

### 11. Đánh giá đầu vào (Entrance Placement Test)
Bài đánh giá nhẹ nhàng về khả năng sử dụng máy tính, tư duy logic cơ bản và mức độ quen thuộc với các chatbot AI. Không kiểm tra cú pháp lập trình.

### 12. Lựa chọn Tech Stack & Quy tắc viết code (Tech Stack & Coding Preferences)
*   **Lựa chọn Tech Stack phổ biến**: React, Next.js, Python, và Tailwind. Tránh sử dụng các tech stack ngách (niche) vì AI ít dữ liệu huấn luyện hơn, dễ gây ra nhiều lỗi. Việc đi theo xu hướng phổ thông giúp AI sinh mã nguồn chính xác nhất.
*   **Thiết lập Coding Preferences**: Ghi lại các quy chuẩn code của bạn (ví dụ: styling, kiến trúc tệp) và cung cấp cho AI trước khi bắt đầu (thông qua `CLAUDE.md` hoặc `.cursorrules`), tránh để AI tự ý chọn.
*   **Giữ code nhỏ gọn & Modular**: Yêu cầu AI viết các component nhỏ, chia tách tệp tin rõ ràng thay vì dồn tất cả logic vào một file lớn gây quá tải bối cảnh.
*   **Refactoring định kỳ**: Thực hiện dọn dẹp và nhờ AI đánh giá lại codebase thường xuyên để kiểm soát chất lượng, tránh dự án trở nên quá phức tạp.

