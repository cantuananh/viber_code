import React from 'react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-gray-100 py-5">
      <div className="max-width-[1200px] mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-xl font-extrabold text-primary flex items-center gap-2 tracking-tight">
          <i className="fa-solid fa-graduation-cap"></i>
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Vibe Coding 101
          </span>
        </a>
        <ul className="hidden md:flex gap-8 list-none font-semibold text-sm text-text-muted">
          <li>
            <a href="#hero" className="hover:text-primary transition-colors">Tư Duy AI</a>
          </li>
          <li>
            <a href="#roadmap" className="hover:text-primary transition-colors">Lộ trình</a>
          </li>
          <li>
            <a href="#showcase" className="hover:text-primary transition-colors">Mẫu Sản Phẩm</a>
          </li>
          <li>
            <a href="#audience" className="hover:text-primary transition-colors">Đối tượng</a>
          </li>
          <li>
            <a href="#faq" className="hover:text-primary transition-colors">Hỏi Đáp</a>
          </li>
        </ul>
        <a 
          href="#roadmap" 
          className="bg-primary text-white px-5 py-2.5 rounded-full font-semibold text-sm transition-all hover:bg-[#1b1c61] hover:-translate-y-0.5 shadow-md shadow-primary/15"
        >
          Đăng ký ngay
        </a>
      </div>
    </header>
  );
}
