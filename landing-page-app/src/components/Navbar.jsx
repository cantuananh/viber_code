import React from 'react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200/40 py-4.5">
      <div className="max-w-[1200px] mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-lg font-bold text-stone-950 flex items-center gap-2 tracking-tight">
          <i className="fa-solid fa-graduation-cap text-primary"></i>
          <span className="font-title font-bold text-stone-900 tracking-tight text-xl">
            Vibe Coding 101
          </span>
        </a>
        <ul className="hidden md:flex gap-8 list-none font-medium text-sm text-stone-600">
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
          href="https://forms.gle/7jSF7KNLDeKdpj4r5"
          target="_blank"
          rel="noopener noreferrer"
          className="gradient-btn px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all hover:scale-[1.02] shadow-sm"
        >
          Đăng ký ngay
        </a>
      </div>
    </header>
  );
}
