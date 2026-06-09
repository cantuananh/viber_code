import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#FAF8F5] text-stone-500 py-16 text-center border-t border-stone-200/50 relative z-10">
      <div className="max-w-[1200px] mx-auto px-6">
        <h3 className="text-stone-900 text-lg font-medium mb-3 font-title">Kiến tạo sản phẩm số cùng AI</h3>
        <p className="text-sm mb-8 text-stone-500">Bắt đầu hành trình Vibe Coding của bạn ngay hôm nay để tự do sáng tạo.</p>
        
        <div className="border-t border-stone-200/30 pt-6 mt-10 text-xs text-stone-400">
          CodeGym © 2026 • Khóa học Vibe Coding 101 • Giáo trình & Dự án thực chiến
        </div>
      </div>
    </footer>
  );
}
