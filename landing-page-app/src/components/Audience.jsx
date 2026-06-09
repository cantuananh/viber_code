import React from 'react';

export default function Audience() {
  return (
    <section className="audience-section" id="audience">
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-normal tracking-tight text-stone-900 font-title">
          Ai nên tham gia khóa học này?
        </h2>
        <p className="text-stone-500 text-base mt-4 max-w-[600px] mx-auto font-normal leading-relaxed">
          Không yêu cầu nền tảng lập trình sâu sắc. Chỉ cần bạn có máy tính cá nhân kết nối Internet và biết sử dụng máy tính cơ bản.
        </p>
        
        <div className="audience-grid">
          {/* Card 1 */}
          <div className="audience-card">
            <div className="audience-card-icon">
              <i className="fa-solid fa-user-graduate"></i>
            </div>
            <h4 className="text-[17px] font-medium text-stone-900 mb-2 font-title">Sinh viên các ngành</h4>
            <p className="text-sm text-stone-500 leading-relaxed">
              Sinh viên CNTT muốn học nhanh workflow AI thực chiến hoặc sinh viên các khối ngành khác muốn tự xây dựng sản phẩm cá nhân.
            </p>
          </div>

          {/* Card 2 */}
          <div className="audience-card">
            <div className="audience-card-icon">
              <i className="fa-solid fa-briefcase"></i>
            </div>
            <h4 className="text-[17px] font-medium text-stone-900 mb-2 font-title">Nhân viên văn phòng</h4>
            <p className="text-sm text-stone-500 leading-relaxed">
              Những người làm marketing, sale, hành chính nhân sự muốn tự động hóa công việc hoặc tự tạo trang landing page bán hàng.
            </p>
          </div>

          {/* Card 3 */}
          <div className="audience-card">
            <div className="audience-card-icon">
              <i className="fa-solid fa-user-gear"></i>
            </div>
            <h4 className="text-[17px] font-medium text-stone-900 mb-2 font-title">Quản lý & Trưởng nhóm</h4>
            <p className="text-sm text-stone-500 leading-relaxed">
              Muốn hiểu rõ workflow làm việc của AI Agent để quản lý dự án hiệu quả, thúc đẩy năng suất của đội ngũ nhờ công nghệ mới.
            </p>
          </div>

          {/* Card 4 */}
          <div className="audience-card">
            <div className="audience-card-icon">
              <i className="fa-solid fa-compass"></i>
            </div>
            <h4 className="text-[17px] font-medium text-stone-900 mb-2 font-title">Học sinh cấp 2 - 3</h4>
            <p className="text-sm text-stone-500 leading-relaxed">
              Các bạn trẻ yêu thích công nghệ, muốn trải nghiệm sớm quy trình kiến tạo phần mềm bằng AI để phục vụ học tập và sáng tạo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
