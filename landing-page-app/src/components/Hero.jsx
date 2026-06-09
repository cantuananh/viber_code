import React from 'react';

export default function Hero({ onSelectNode }) {
  const handleNodeClick = (tabId) => {
    onSelectNode(tabId);
    const showcaseSection = document.getElementById('showcase');
    if (showcaseSection) {
      showcaseSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 text-center relative overflow-hidden bg-[#FAF8F5] text-stone-900" id="hero">
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <h1 className="font-title text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15] max-w-[950px] mx-auto mb-6 text-stone-950">
          Học AI để biến ý tưởng<br />thành <span className="gradient-text font-title italic font-normal relative inline-block">sản phẩm thật</span>
        </h1>
        <p className="text-base md:text-md text-stone-600 max-w-[650px] mx-auto mb-12 font-normal leading-relaxed">
          Không chỉ là lý thuyết suông. Với chỉ 299K, bạn sẽ làm chủ kỹ năng Vibe Coding để thiết kế, tạo mã nguồn và triển khai ứng dụng thực tế mà không cần tự viết code.
        </p>

        {/* Hero Visual Wrapper */}
        <div className="max-w-[960px] h-[320px] md:h-[480px] mx-auto rounded-2xl relative bg-white border border-stone-200/50 shadow-md shadow-stone-900/5 overflow-hidden flex items-center justify-center mb-20">
          
          {/* Grid Background Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(28,25,23,0.03)_1.5px,transparent_1.5px)] bg-[size:24px_24px] pointer-events-none"></div>

          {/* SVG Circuits & Flowing Particles */}
          <svg className="absolute w-full h-full top-0 left-0 pointer-events-none z-10" viewBox="0 0 960 480" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#272882" stopOpacity="0.1" />
                <stop offset="50%" stopColor="#ff8a00" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#be123c" stopOpacity="0.1" />
              </linearGradient>
              
              {/* Blur Filter for glowing particles */}
              <filter id="particle-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            
            {/* Static Circuit Lines */}
            <path className="stroke-stone-200/60 stroke-[1.5px] fill-none" d="M 480 240 L 320 240 L 220 140 L 150 140" />
            <path className="stroke-stone-200/60 stroke-[1.5px] fill-none" d="M 480 240 L 640 240 L 740 140 L 810 140" />
            <path className="stroke-stone-200/60 stroke-[1.5px] fill-none" d="M 480 240 L 340 240 L 260 320 L 180 320" />
            <path className="stroke-stone-200/60 stroke-[1.5px] fill-none" d="M 480 240 L 620 240 L 700 320 L 780 320" />
            
            {/* Flowing Light Particles (Continuous Loop) */}
            <circle r="3.5" fill="#272882" filter="url(#particle-glow)">
              <animateMotion dur="4s" repeatCount="indefinite" path="M 480 240 L 320 240 L 220 140 L 150 140" />
            </circle>
            <circle r="3.5" fill="#ff8a00" filter="url(#particle-glow)">
              <animateMotion dur="4.5s" repeatCount="indefinite" path="M 480 240 L 640 240 L 740 140 L 810 140" />
            </circle>
            <circle r="3.5" fill="#be123c" filter="url(#particle-glow)">
              <animateMotion dur="3.8s" repeatCount="indefinite" path="M 480 240 L 340 240 L 260 320 L 180 320" />
            </circle>
            <circle r="3.5" fill="#047857" filter="url(#particle-glow)">
              <animateMotion dur="4.2s" repeatCount="indefinite" path="M 480 240 L 620 240 L 700 320 L 780 320" />
            </circle>
          </svg>

          {/* AI Central Core Hub (Editorial Minimal Box) */}
          <div className="relative w-[100px] h-[100px] md:w-[140px] md:h-[140px] flex items-center justify-center z-20">
            <div className="absolute w-[130px] h-[130px] md:w-[200px] md:h-[200px] rounded-full bg-[radial-gradient(circle,rgba(39,40,130,0.04)_0%,rgba(255,138,0,0.01)_50%,transparent_70%)] animate-pulse-glow"></div>
            <div className="absolute w-[90px] h-[90px] md:w-[124px] md:h-[124px] border border-stone-300 rounded-full animate-rotate-cw"></div>
            <div className="absolute w-[75px] h-[75px] md:w-[104px] md:h-[104px] border border-stone-200 rounded-full animate-rotate-ccw"></div>
            <div className="w-[62px] h-[62px] md:w-[84px] md:h-[84px] rounded-xl bg-stone-900 shadow-md flex flex-col items-center justify-center text-white relative overflow-hidden border border-stone-800 animate-core-float">
              <span className="font-title text-lg md:text-xl font-bold tracking-wide text-stone-50">AI</span>
              <span className="text-[8px] md:text-[9px] uppercase font-bold tracking-widest text-stone-400 mt-[-1px]">Core</span>
              <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-tr from-transparent via-white/5 to-transparent rotate-[45deg] animate-sweep pointer-events-none"></div>
            </div>
          </div>

          {/* Pillar Nodes */}
          {/* Node 1: Code */}
          <div 
            onClick={() => handleNodeClick('app')}
            className="absolute top-[10%] left-[4%] md:top-[18%] md:left-[12%] bg-white/95 border border-stone-200 hover:border-primary rounded-xl px-3 py-2 md:px-4 md:py-2.5 shadow-sm hover:shadow-md flex items-center gap-2 md:gap-3 z-30 font-semibold text-xs text-stone-800 cursor-pointer transition-all duration-300 animate-float-node-1 hover:scale-105"
          >
            <div className="w-6 h-6 md:w-8 md:h-8 rounded-lg bg-stone-100 text-stone-800 flex items-center justify-center text-xs md:text-sm">
              <i className="fa-solid fa-code text-primary"></i>
            </div>
            <span className="font-sans font-medium">Tự sinh Code</span>
          </div>

          {/* Node 2: Design */}
          <div 
            onClick={() => handleNodeClick('web')}
            className="absolute top-[10%] right-[4%] md:top-[18%] md:right-[12%] bg-white/95 border border-stone-200 hover:border-secondary rounded-xl px-3 py-2 md:px-4 md:py-2.5 shadow-sm hover:shadow-md flex items-center gap-2 md:gap-3 z-30 font-semibold text-xs text-stone-800 cursor-pointer transition-all duration-300 animate-float-node-2 hover:scale-105"
          >
            <div className="w-6 h-6 md:w-8 md:h-8 rounded-lg bg-stone-100 text-stone-800 flex items-center justify-center text-xs md:text-sm">
              <i className="fa-solid fa-palette text-secondary"></i>
            </div>
            <span className="font-sans font-medium">Thiết kế UX/UI</span>
          </div>

          {/* Node 3: Database */}
          <div 
            onClick={() => handleNodeClick('cms')}
            className="absolute bottom-[15%] left-[6%] md:bottom-[22%] md:left-[15%] bg-white/95 border border-stone-200 hover:border-accent-green rounded-xl px-3 py-2 md:px-4 md:py-2.5 shadow-sm hover:shadow-md flex items-center gap-2 md:gap-3 z-30 font-semibold text-xs text-stone-800 cursor-pointer transition-all duration-300 animate-float-node-3 hover:scale-105"
          >
            <div className="w-6 h-6 md:w-8 md:h-8 rounded-lg bg-stone-100 text-stone-800 flex items-center justify-center text-xs md:text-sm">
              <i className="fa-solid fa-database text-accent-green"></i>
            </div>
            <span className="font-sans font-medium">Kết nối Database</span>
          </div>

          {/* Node 4: Launch */}
          <div 
            onClick={() => handleNodeClick('lp')}
            className="absolute bottom-[15%] right-[6%] md:bottom-[22%] md:right-[15%] bg-white/95 border border-stone-200 hover:border-accent-rose rounded-xl px-3 py-2 md:px-4 md:py-2.5 shadow-sm hover:shadow-md flex items-center gap-2 md:gap-3 z-30 font-semibold text-xs text-stone-800 cursor-pointer transition-all duration-300 animate-float-node-4 hover:scale-105"
          >
            <div className="w-6 h-6 md:w-8 md:h-8 rounded-lg bg-stone-100 text-stone-800 flex items-center justify-center text-xs md:text-sm">
              <i className="fa-solid fa-rocket text-accent-rose"></i>
            </div>
            <span className="font-sans font-medium">Publish MVP</span>
          </div>

        </div>

        {/* Three Idea Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 max-w-[1200px] mx-auto">
          {/* Card 1 */}
          <div 
            onClick={() => handleNodeClick('web')}
            className="glass-panel glass-panel-hover rounded-2xl p-8 text-left transition-all duration-300 hover:border-primary/40 hover:-translate-y-1.5 hover:shadow-md hover:shadow-primary/5 cursor-pointer"
          >
            <div className="w-[48px] h-[48px] rounded-lg bg-stone-100 text-stone-800 flex items-center justify-center text-lg mb-6 border border-stone-200/50">
              <i className="fa-solid fa-globe text-primary"></i>
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-2 font-title">Website cá nhân</h3>
            <p className="text-sm text-stone-500 mb-6 leading-relaxed">Xây dựng website chuyên nghiệp để giới thiệu bản thân hoặc thương hiệu cá nhân trực tuyến.</p>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary-soft border border-primary/10 px-3 py-1 rounded-full">
              <i className="fa-solid fa-clock"></i> Hiện diện online 24/7
            </span>
          </div>

          {/* Card 2 */}
          <div 
            onClick={() => handleNodeClick('app')}
            className="glass-panel glass-panel-hover rounded-2xl p-8 text-left transition-all duration-300 hover:border-secondary/40 hover:-translate-y-1.5 hover:shadow-md hover:shadow-secondary/5 cursor-pointer"
          >
            <div className="w-[48px] h-[48px] rounded-lg bg-stone-100 text-stone-800 flex items-center justify-center text-lg mb-6 border border-stone-200/50">
              <i className="fa-solid fa-graduation-cap text-secondary"></i>
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-2 font-title">App học tập</h3>
            <p className="text-sm text-stone-500 mb-6 leading-relaxed">Tạo ứng dụng hỗ trợ học tập hiệu quả (như thẻ từ vựng LingoCard) cho bạn và cộng đồng.</p>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary bg-secondary-soft border border-secondary/10 px-3 py-1 rounded-full">
              <i className="fa-solid fa-brain"></i> Học tập thông minh hơn
            </span>
          </div>

          {/* Card 3 */}
          <div 
            onClick={() => handleNodeClick('lp')}
            className="glass-panel glass-panel-hover rounded-2xl p-8 text-left transition-all duration-300 hover:border-accent-rose/40 hover:-translate-y-1.5 hover:shadow-md hover:shadow-accent-rose/5 cursor-pointer"
          >
            <div className="w-[48px] h-[48px] rounded-lg bg-stone-100 text-stone-800 flex items-center justify-center text-lg mb-6 border border-stone-200/50">
              <i className="fa-solid fa-chart-line text-accent-rose"></i>
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-2 font-title">Landing page bán hàng</h3>
            <p className="text-sm text-stone-500 mb-6 leading-relaxed">Thiết kế landing page thu hút, tối ưu chuyển đổi để giới thiệu sản phẩm và tăng doanh số vượt trội.</p>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-rose bg-accent-rose-soft border border-accent-rose/10 px-3 py-1 rounded-full">
              <i className="fa-solid fa-rocket"></i> Tăng trưởng doanh số
            </span>
          </div>
        </div>

        {/* Trust Badges Footer */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-stone-200/50 pt-12 mt-16 max-w-[1200px] mx-auto">
          <div className="flex items-center gap-3.5 text-left">
            <div className="w-10 h-10 rounded-lg bg-stone-100 text-stone-800 flex items-center justify-center text-base border border-stone-200/60">
              <i className="fa-solid fa-graduation-cap text-primary"></i>
            </div>
            <div>
              <h4 className="text-sm font-bold text-stone-900">Dễ học</h4>
              <p className="text-xs text-stone-500">Cho người mới bắt đầu</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 text-left">
            <div className="w-10 h-10 rounded-lg bg-stone-100 text-stone-800 flex items-center justify-center text-base border border-stone-200/60">
              <i className="fa-solid fa-rocket text-secondary"></i>
            </div>
            <div>
              <h4 className="text-sm font-bold text-stone-900">Thực hành</h4>
              <p className="text-xs text-stone-500">Dự án thực tế, có sản phẩm</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 text-left">
            <div className="w-10 h-10 rounded-lg bg-stone-100 text-stone-800 flex items-center justify-center text-base border border-stone-200/60">
              <i className="fa-solid fa-circle-check text-accent-green"></i>
            </div>
            <div>
              <h4 className="text-sm font-bold text-stone-900">Ứng dụng ngay</h4>
              <p className="text-xs text-stone-500">Vào công việc & cuộc sống</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 text-left">
            <div className="w-10 h-10 rounded-lg bg-stone-100 text-stone-800 flex items-center justify-center text-base border border-stone-200/60">
              <i className="fa-solid fa-rotate text-secondary"></i>
            </div>
            <div>
              <h4 className="text-sm font-bold text-stone-900">Cập nhật liên tục</h4>
              <p className="text-xs text-stone-500">Theo xu hướng AI mới nhất</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
