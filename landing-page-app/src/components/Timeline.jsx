import React from 'react';

export default function Timeline() {
  return (
    <section className="timeline-section" id="roadmap">
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <h2 className="timeline-section-title">Lộ trình <span>3 Buổi Học Thực Chiến</span></h2>
        
        <div className="timeline-bento-grid">
          {/* Buổi 1 */}
          <div className="timeline-bento-card glass-panel buoi-1">
            <div>
              <div className="timeline-card-badge">
                <i className="fa-solid fa-rocket"></i> Buổi 1: Vibe Coding Cấp 1
              </div>
              <h3>Ý tưởng đến Sản phẩm đầu tiên</h3>
              <ul className="timeline-lessons-bento">
                <li><strong>Phá băng & Định vị:</strong> Hiểu rõ Vibe Coding là gì, các hiểu lầm và chống bẫy sửa lỗi (Fix Loop).</li>
                <li><strong>AI Agent Squad:</strong> Khám phá mô hình Designer Agent & Developer Agent phối hợp trong doanh nghiệp.</li>
                <li><strong>Vòng lặp 5 bước:</strong> Thực hiện quy trình từ Ý tưởng ➔ Prompt ➔ Thực thi ➔ Kiểm thử ➔ Lặp.</li>
              </ul>
            </div>
            
            <div>
              <div className="timeline-tech-wrap-bento">
                <span className="timeline-tech-tag-bento">v0.dev</span>
                <span className="timeline-tech-tag-bento">Lovable.dev</span>
                <span className="timeline-tech-tag-bento">Canva Code</span>
              </div>
              <div className="timeline-output-box-bento">
                <i className="fa-solid fa-circle-check"></i>
                <div className="timeline-output-text-bento">
                  <h4>Sản phẩm đầu ra:</h4>
                  <p>01 MVP chạy tương tác thô trên trình duyệt (Pomodoro, LingoCard hoặc Habit Tracker).</p>
                </div>
              </div>
            </div>
          </div>

          {/* Buổi 2 */}
          <div className="timeline-bento-card glass-panel buoi-2">
            <div>
              <div className="timeline-card-badge">
                <i className="fa-solid fa-code"></i> Buổi 2: Vibe Coding Cấp 2
              </div>
              <h3>Môi trường lập trình với IDE</h3>
              <ul className="timeline-lessons-bento">
                <li><strong>Cursor IDE:</strong> Làm chủ Chat panel, Agent mode (Composer), và Context tags (`@Files`, `@Folders`, `@Web`).</li>
                <li><strong>Đọc & Gỡ lỗi:</strong> Hướng dẫn Inspect Chrome, sao chép lỗi Console nạp cho AI tự phân tích và sửa lỗi.</li>
                <li><strong>Local Storage:</strong> Cơ chế lưu trữ dữ liệu bền vững phía trình duyệt để F5 không mất dữ liệu.</li>
              </ul>
            </div>
            
            <div>
              <div className="timeline-tech-wrap-bento">
                <span className="timeline-tech-tag-bento">Cursor IDE</span>
                <span className="timeline-tech-tag-bento">Browser Console</span>
                <span className="timeline-tech-tag-bento">Local Storage</span>
              </div>
              <div className="timeline-output-box-bento">
                <i className="fa-solid fa-circle-check"></i>
                <div className="timeline-output-text-bento">
                  <h4>Sản phẩm đầu ra:</h4>
                  <p>01 Productivity Tool hoạt động mượt mà, lưu trữ dữ liệu lâu dài trên trình duyệt.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Buổi 3 */}
          <div className="timeline-bento-card glass-panel buoi-3">
            <div>
              <div className="timeline-card-badge">
                <i className="fa-solid fa-brain"></i> Buổi 3: Vibe Coding Cấp 3
              </div>
              <h3>Tư duy sản phẩm & Dự án AI</h3>
              <ul className="timeline-lessons-bento">
                <li><strong>Workflow 4 lớp:</strong> Spec-Driven Development (SDD) ➔ Plan ➔ Context ➔ Review & Iterate.</li>
                <li><strong>Kỷ luật SDD & /to-prd:</strong> Viết đặc tả PRD ngắn mô tả tính năng, luồng nghiệp vụ, dữ liệu trước khi sinh code.</li>
                <li><strong>Quản lý Context & Git:</strong> Lập kế hoạch (Plan Mode), cấu hình `CLAUDE.md`, dùng Git Discard Changes để rollback nhanh.</li>
              </ul>
            </div>
            
            <div>
              <div className="timeline-tech-wrap-bento">
                <span className="timeline-tech-tag-bento">Plan Mode</span>
                <span className="timeline-tech-tag-bento">CLAUDE.md</span>
                <span className="timeline-tech-tag-bento">/to-prd skill</span>
                <span className="timeline-tech-tag-bento">Git Version</span>
              </div>
              <div className="timeline-output-box-bento">
                <i className="fa-solid fa-circle-check"></i>
                <div className="timeline-output-text-bento">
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
