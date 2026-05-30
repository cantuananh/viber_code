---
name: vibe-coding
description: Guide AI Agents to perform software development using the Vibe Coding methodology. Use when creating new projects, writing features, refactoring code, or debugging, especially when maintaining project memory or when the user mentions vibe coding, cursor agent, or plan-first workflow.
---

# Vibe Coding Workflow

Quy trình Vibe Coding chuẩn hóa giúp AI Agent cộng tác phát triển phần mềm an toàn, tối ưu ngữ cảnh (context) và kiểm soát rủi ro bằng quy trình 4 lớp chuyên nghiệp.

## Quick Start

1. **Viết Spec**: Nhận yêu cầu và viết PRD ngắn.
2. **Lập Plan**: Tạo kế hoạch chỉnh sửa chi tiết và chờ duyệt.
3. **Nạp Context**: Chỉ nạp các file liên quan (sử dụng `@Files`).
4. **Code & Review**: Chỉnh sửa tối thiểu, chạy thử và kiểm tra diff trước khi accept.

*Xem cấu trúc và quy tắc dự án mẫu trong [CLAUDE.md.template](resources/CLAUDE.md.template) và [.cursorrules.template](resources/.cursorrules.template).*

## Workflows

Quy trình phát triển gồm các bước chi tiết sau:
* **Bước 1: Thiết lập Đặc tả (PRD / Spec)**: Thống nhất mục tiêu tính năng trước khi code.
* **Bước 2: Lập Kế hoạch Thực thi (Plan Mode)**: Viết Implementation Plan chi tiết.
* **Bước 3: Chuẩn bị Ngữ cảnh (Context Setup)**: Nạp đúng file liên quan và đọc các tệp rules.
* **Bước 4: Thực thi & Sửa đổi (Execution)**: Sửa đổi mã nguồn tối thiểu và an toàn.
* **Bước 5: Review & Iterate**: Chạy thử nghiệm, review diff và cập nhật tài liệu dự án.

*Xem quy trình chi tiết và sơ đồ trong [REFERENCE.md](REFERENCE.md#workflow).*

## Advanced Features & Guidance

* **Kiến thức nền tảng**: Xem [REFERENCE.md](REFERENCE.md#kiến-thức-nền-tảng).
* **Ask Mode vs Agent Mode vs Rollback**: Xem cây quyết định trong [REFERENCE.md](REFERENCE.md#decision-tree).
* **Checklist tự đánh giá của Agent**: Xem [REFERENCE.md](REFERENCE.md#self-assessment-checklist).
* **10 Ví dụ thực tế & Edge Cases**: Xem [EXAMPLES.md](EXAMPLES.md).
* **Lộ trình nâng cấp Version 1.0**: Xem [REFERENCE.md](REFERENCE.md#đề-xuất-version-10).
