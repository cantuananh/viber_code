import React from 'react';

export default function Timeline() {
  return (
    <section className="timeline-section" id="roadmap">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="timeline-section-title">Lộ trình <span>3 Buổi Học Thực Chiến</span></h2>
        <div className="timeline-container">
          {/* Vertical Line */}
          <div className="timeline-line"></div>

          {/* Buổi 1 */}
          <div className="timeline-item buoi-1">
            <div className="timeline-icon">
              <i className="fa-solid fa-1"></i>
            </div>
            <div className="timeline-content">
              <span className="timeline-content-badge">
                <i className="fa-solid fa-rocket"></i> Buổi 1: Vibe Coding Cấp 1
              </span>
              <h3>Ý tưởng đến Sản phẩm đầu tiên</h3>
              <ul className="timeline-lessons">
                <li><strong>Phá băng & Định vị:</strong> Hiểu rõ Vibe Coding là gì, không phải là gì; các hiểu lầm và chống bẫy sửa lỗi (Fix Loop).</li>
                <li><strong>AI Agent Squad:</strong> Khám phá mô hình Designer Agent & Developer Agent phối hợp trong doanh nghiệp.</li>
                <li><strong>Vòng lặp 5 bước:</strong> Thực hiện quy trình từ Ý tưởng ➔ Prompt ➔ Thực thi ➔ Kiểm thử ➔ Lặp.</li>
              </ul>
              <div className="timeline-tech-wrap">
                <span className="timeline-tech-tag">v0.dev</span>
                <span className="timeline-tech-tag">Lovable.dev</span>
                <span className="timeline-tech-tag">Canva Code</span>
              </div>
              <div className="timeline-output-box">
                <i className="fa-solid fa-circle-check"></i>
                <div className="timeline-output-text">
                  <h4>Sản phẩm đầu ra:</h4>
                  <p>01 MVP chạy tương tác thô trên trình duyệt (Pomodoro, LingoCard hoặc Habit Tracker).</p>
                </div>
              </div>
            </div>
          </div>

          {/* Buổi 2 */}
          <div className="timeline-item buoi-2">
            <div className="timeline-icon">
              <i className="fa-solid fa-2"></i>
            </div>
            <div className="timeline-content">
              <span className="timeline-content-badge">
                <i className="fa-solid fa-code"></i> Buổi 2: Vibe Coding Cấp 2
              </span>
              <h3>Môi trường lập trình với IDE</h3>
              <ul className="timeline-lessons">
                <li><strong>Cursor IDE:</strong> Làm chủ Chat panel, Agent mode (Composer), và Context tags (`@Files`, `@Folders`, `@Web`).</li>
                <li><strong>Đọc & Gỡ lỗi:</strong> Hướng dẫn Inspect Chrome, sao chép lỗi Console nạp cho AI tự phân tích và sửa lỗi.</li>
                <li><strong>Local Storage:</strong> Cơ chế lưu trữ dữ liệu bền vững phía trình duyệt để F5 không mất dữ liệu.</li>
              </ul>
              <div className="timeline-tech-wrap">
                <span className="timeline-tech-tag">Cursor IDE</span>
                <span className="timeline-tech-tag">Browser Console</span>
                <span className="timeline-tech-tag">Local Storage</span>
              </div>
              <div className="timeline-output-box">
                <i className="fa-solid fa-circle-check"></i>
                <div className="timeline-output-text">
                  <h4>Sản phẩm đầu ra:</h4>
                  <p>01 Productivity Tool hoạt động mượt mà, lưu trữ dữ liệu lâu dài trên trình duyệt.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Buổi 3 */}
          <div className="timeline-item buoi-3">
            <div className="timeline-icon">
              <i className="fa-solid fa-3"></i>
            </div>
            <div className="timeline-content">
              <span className="timeline-content-badge">
                <i className="fa-solid fa-brain"></i> Buổi 3: Vibe Coding Cấp 3
              </span>
              <h3>Tư duy sản phẩm & Dự án AI</h3>
              <ul className="timeline-lessons">
                <li><strong>Workflow 4 lớp:</strong> Spec-Driven Development (SDD) ➔ Plan ➔ Context ➔ Review & Iterate.</li>
                <li><strong>Kỷ luật SDD & /to-prd:</strong> Viết đặc tả PRD ngắn mô tả tính năng, luồng nghiệp vụ, dữ liệu trước khi sinh code.</li>
                <li><strong>Quản lý Context & Git:</strong> Lập kế hoạch (Plan Mode), cấu hình `CLAUDE.md`, dùng Git Discard Changes để rollback nhanh.</li>
              </ul>
              <div className="timeline-tech-wrap">
                <span className="timeline-tech-tag">Plan Mode</span>
                <span className="timeline-tech-tag">CLAUDE.md</span>
                <span className="timeline-tech-tag">/to-prd skill</span>
                <span className="timeline-tech-tag">Git Version</span>
              </div>
              <div className="timeline-output-box">
                <i className="fa-solid fa-circle-check"></i>
                <div className="timeline-output-text">
                  <h4>Sản phẩm đầu ra:</h4>
                  <p>01 Project Portfolio hoàn chỉnh gồm đặc tả PRD.md, file CLAUDE.md và lịch sử Git sạch sẽ.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
