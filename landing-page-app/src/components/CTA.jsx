import React from 'react';

export default function CTA() {
  return (
    <section className="glass-cta-section">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="glass-cta-container">
          <div className="glass-cta-content">
            <span className="glass-cta-badge">
              <i className="fa-solid fa-tags"></i> Ưu đãi đặc biệt hôm nay
            </span>
            <h2 className="glass-cta-title">Kiến tạo sản phẩm số cùng AI chỉ với <span>299.000đ</span></h2>
            <p className="glass-cta-desc">
              Cam kết tự build được 2-3 ứng dụng cá nhân thực tế chạy trên trình duyệt sau 3 buổi học trực tuyến cùng Mentor CodeGym.
            </p>
            <a 
              href="https://forms.gle/7jSF7KNLDeKdpj4r5" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="glass-cta-btn animate-btn-pulse"
            >
              <i className="fa-solid fa-pen-to-square"></i> Đăng ký khóa học ngay
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
