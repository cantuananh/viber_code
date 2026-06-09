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
    <section className="py-20 text-center relative overflow-hidden bg-white" id="hero">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="inline-flex items-center gap-2 bg-primary-soft text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
          <i className="fa-solid fa-bolt"></i> Khóa học thực chiến • Chỉ 299K
        </div>
        <h1 className="font-sans text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-[900px] mx-auto mb-6 text-text-main">
          Học AI để biến ý tưởng<br />thành <span className="text-primary relative inline-block">sản phẩm<span className="absolute bottom-1.5 left-0 w-full h-1 bg-primary/15 -z-10"></span></span>
        </h1>
        <p className="text-base md:text-lg text-text-muted max-w-[650px] mx-auto mb-10 font-medium">
          Không chỉ học AI. Với chỉ 299K, bạn sẽ được hướng dẫn từng bước để tự tay tạo ra sản phẩm thật, có giá trị thật mà không cần biết viết code.
        </p>

        {/* Hero Visual Wrapper */}
        <div className="max-w-[960px] h-[320px] md:h-[480px] mx-auto rounded-3xl relative bg-[radial-gradient(circle_at_center,rgba(245,243,255,0.4)_0%,rgba(255,255,255,1)_70%)] border border-border-accent shadow-lg shadow-slate-100/50 overflow-hidden flex items-center justify-center">
          
          {/* Grid Background Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(148,163,184,0.08)_1.5px,transparent_1.5px)] bg-[size:24px_24px] pointer-events-none"></div>

          {/* SVG Circuits */}
          <svg className="absolute w-full h-full top-0 left-0 pointer-events-none z-10" viewBox="0 0 960 480" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#272882" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#f15a29" stopOpacity="1" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            
            {/* Static Circuit Lines */}
            <path className="stroke-slate-100 stroke-[2.5px] fill-none" d="M 480 240 L 320 240 L 220 140 L 150 140" />
            <path className="stroke-slate-100 stroke-[2.5px] fill-none" d="M 480 240 L 640 240 L 740 140 L 810 140" />
            <path className="stroke-slate-100 stroke-[2.5px] fill-none" d="M 480 240 L 340 240 L 260 320 L 180 320" />
            <path className="stroke-slate-100 stroke-[2.5px] fill-none" d="M 480 240 L 620 240 L 700 320 L 780 320" />
            
            {/* Flowing Circuit Lines */}
            <path className="stroke-[url(#line-grad)] stroke-[3px] stroke-linecap-round fill-none stroke-dasharray-[12_24] animate-flow-run-rev" d="M 480 240 L 320 240 L 220 140 L 150 140" />
            <path className="stroke-[url(#line-grad)] stroke-[3px] stroke-linecap-round fill-none stroke-dasharray-[12_24] animate-flow-run" d="M 480 240 L 640 240 L 740 140 L 810 140" />
            <path className="stroke-[url(#line-grad)] stroke-[3px] stroke-linecap-round fill-none stroke-dasharray-[12_24] animate-flow-run-rev" d="M 480 240 L 340 240 L 260 320 L 180 320" />
            <path className="stroke-[url(#line-grad)] stroke-[3px] stroke-linecap-round fill-none stroke-dasharray-[12_24] animate-flow-run" d="M 480 240 L 620 240 L 700 320 L 780 320" />
          </svg>

          {/* AI Central Core Hub */}
          <div className="relative w-[100px] h-[100px] md:w-[140px] md:h-[140px] flex items-center justify-center z-20">
            <div className="absolute w-[130px] h-[130px] md:w-[200px] md:h-[200px] rounded-full bg-[radial-gradient(circle,rgba(39,40,130,0.12)_0%,rgba(241,90,41,0.04)_50%,transparent_70%)] animate-pulse-glow"></div>
            <div className="absolute w-[90px] h-[90px] md:w-[124px] md:h-[124px] border-2 border-dashed border-primary/25 rounded-full animate-rotate-cw"></div>
            <div className="absolute w-[75px] h-[75px] md:w-[104px] md:h-[104px] border border-dashed border-secondary/35 rounded-full animate-rotate-ccw"></div>
            <div className="w-[62px] h-[62px] md:w-[84px] md:h-[84px] rounded-[18px] md:rounded-[22px] bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/25 flex flex-col items-center justify-center text-white font-extrabold text-lg md:text-2xl relative overflow-hidden border border-white/15 animate-core-float">
              AI
              <span className="text-[8px] md:text-[10px] uppercase font-bold tracking-wider opacity-85 mt-[-2px]">Core</span>
              <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-tr from-transparent via-white/15 to-transparent rotate-[45deg] animate-sweep"></div>
            </div>
          </div>

          {/* Pillar Nodes */}
          {/* Node 1: Code */}
          <div 
            onClick={() => handleNodeClick('app')}
            className="absolute top-[10%] left-[4%] md:top-[18%] md:left-[12%] bg-white/85 backdrop-blur-sm border border-border-accent hover:border-primary rounded-2xl px-3 py-2 md:px-[18px] md:py-3 shadow-md hover:shadow-lg shadow-slate-100 hover:shadow-primary/10 flex items-center gap-2 md:gap-3 z-30 font-bold text-xs md:text-sm text-text-main cursor-pointer transition-all duration-300 animate-float-node-1 hover:scale-103 hover:-translate-y-1"
          >
            <div className="w-7 h-7 md:w-9 md:h-9 rounded-lg bg-primary text-white flex items-center justify-center text-xs md:text-sm">
              <i className="fa-solid fa-code"></i>
            </div>
            <span>Tự sinh Code</span>
          </div>

          {/* Node 2: Design */}
          <div 
            onClick={() => handleNodeClick('web')}
            className="absolute top-[10%] right-[4%] md:top-[18%] md:right-[12%] bg-white/85 backdrop-blur-sm border border-border-accent hover:border-secondary rounded-2xl px-3 py-2 md:px-[18px] md:py-3 shadow-md hover:shadow-lg shadow-slate-100 hover:shadow-secondary/10 flex items-center gap-2 md:gap-3 z-30 font-bold text-xs md:text-sm text-text-main cursor-pointer transition-all duration-300 animate-float-node-2 hover:scale-103 hover:-translate-y-1"
          >
            <div className="w-7 h-7 md:w-9 md:h-9 rounded-lg bg-secondary text-white flex items-center justify-center text-xs md:text-sm">
              <i className="fa-solid fa-palette"></i>
            </div>
            <span>Thiết kế UX/UI</span>
          </div>

          {/* Node 3: Database */}
          <div 
            onClick={() => handleNodeClick('lp')}
            className="absolute bottom-[15%] left-[6%] md:bottom-[22%] md:left-[15%] bg-white/85 backdrop-blur-sm border border-border-accent hover:border-accent-green rounded-2xl px-3 py-2 md:px-[18px] md:py-3 shadow-md hover:shadow-lg shadow-slate-100 hover:shadow-accent-green/10 flex items-center gap-2 md:gap-3 z-30 font-bold text-xs md:text-sm text-text-main cursor-pointer transition-all duration-300 animate-float-node-3 hover:scale-103 hover:-translate-y-1"
          >
            <div className="w-7 h-7 md:w-9 md:h-9 rounded-lg bg-accent-green text-white flex items-center justify-center text-xs md:text-sm">
              <i className="fa-solid fa-database"></i>
            </div>
            <span>Kết nối Database</span>
          </div>

          {/* Node 4: Launch */}
          <div 
            onClick={() => handleNodeClick('lp')}
            className="absolute bottom-[15%] right-[6%] md:bottom-[22%] md:right-[15%] bg-white/85 backdrop-blur-sm border border-border-accent hover:border-amber-500 rounded-2xl px-3 py-2 md:px-[18px] md:py-3 shadow-md hover:shadow-lg shadow-slate-100 hover:shadow-amber-500/10 flex items-center gap-2 md:gap-3 z-30 font-bold text-xs md:text-sm text-text-main cursor-pointer transition-all duration-300 animate-float-node-4 hover:scale-103 hover:-translate-y-1"
          >
            <div className="w-7 h-7 md:w-9 md:h-9 rounded-lg bg-amber-500 text-white flex items-center justify-center text-xs md:text-sm">
              <i className="fa-solid fa-rocket"></i>
            </div>
            <span>Publish MVP</span>
          </div>

        </div>

        {/* Three Idea Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 max-w-[1200px] mx-auto">
          {/* Card 1 */}
          <div 
            onClick={() => handleNodeClick('web')}
            className="bg-white border border-border-accent rounded-3xl p-8 text-left transition-all duration-300 hover:border-primary/25 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/5 cursor-pointer shadow-sm shadow-slate-100"
          >
            <div className="w-[50px] h-[50px] rounded-xl bg-primary-soft text-primary flex items-center justify-center text-xl mb-6">
              <i className="fa-solid fa-globe"></i>
            </div>
            <h3 className="text-xl font-bold text-text-main mb-2">Website cá nhân</h3>
            <p className="text-sm text-text-muted mb-4 leading-relaxed">Xây dựng website chuyên nghiệp để giới thiệu bản thân hoặc thương hiệu cá nhân trực tuyến.</p>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-primary bg-primary-soft px-3 py-1 rounded-full">
              <i className="fa-solid fa-clock"></i> Hiện diện online 24/7
            </span>
          </div>

          {/* Card 2 */}
          <div 
            onClick={() => handleNodeClick('app')}
            className="bg-white border border-border-accent rounded-3xl p-8 text-left transition-all duration-300 hover:border-accent-green/25 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-accent-green/5 cursor-pointer shadow-sm shadow-slate-100"
          >
            <div className="w-[50px] h-[50px] rounded-xl bg-accent-green-soft text-accent-green flex items-center justify-center text-xl mb-6">
              <i className="fa-solid fa-graduation-cap"></i>
            </div>
            <h3 className="text-xl font-bold text-text-main mb-2">App học tập</h3>
            <p className="text-sm text-text-muted mb-4 leading-relaxed">Tạo ứng dụng hỗ trợ học tập hiệu quả (như thẻ từ vựng LingoCard) cho bạn và cộng đồng.</p>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-accent-green bg-accent-green-soft px-3 py-1 rounded-full">
              <i className="fa-solid fa-brain"></i> Học tập thông minh hơn
            </span>
          </div>

          {/* Card 3 */}
          <div 
            onClick={() => handleNodeClick('lp')}
            className="bg-white border border-border-accent rounded-3xl p-8 text-left transition-all duration-300 hover:border-secondary/25 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-secondary/5 cursor-pointer shadow-sm shadow-slate-100"
          >
            <div className="w-[50px] h-[50px] rounded-xl bg-secondary-soft text-secondary flex items-center justify-center text-xl mb-6">
              <i className="fa-solid fa-chart-line"></i>
            </div>
            <h3 className="text-xl font-bold text-text-main mb-2">Landing page bán hàng</h3>
            <p className="text-sm text-text-muted mb-4 leading-relaxed">Thiết kế landing page thu hút, tối ưu chuyển đổi để giới thiệu sản phẩm và tăng doanh số vượt trội.</p>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-secondary bg-secondary-soft px-3 py-1 rounded-full">
              <i className="fa-solid fa-rocket"></i> Tăng trưởng doanh số
            </span>
          </div>
        </div>

        {/* Trust Badges Footer */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-slate-100 pt-10 mt-10 max-w-[1200px] mx-auto">
          <div className="flex items-center gap-3 text-left">
            <div className="w-11 h-11 rounded-xl bg-primary-soft text-primary flex items-center justify-center text-lg">
              <i className="fa-solid fa-graduation-cap"></i>
            </div>
            <div>
              <h4 className="text-[14px] font-bold text-text-main">Dễ học</h4>
              <p className="text-[11px] text-text-muted">Cho người mới bắt đầu</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-left">
            <div className="w-11 h-11 rounded-xl bg-secondary-soft text-secondary flex items-center justify-center text-lg">
              <i className="fa-solid fa-rocket"></i>
            </div>
            <div>
              <h4 className="text-[14px] font-bold text-text-main">Thực hành</h4>
              <p className="text-[11px] text-text-muted">Dự án thực tế, có sản phẩm</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-left">
            <div className="w-11 h-11 rounded-xl bg-accent-green-soft text-accent-green flex items-center justify-center text-lg">
              <i className="fa-solid fa-circle-check"></i>
            </div>
            <div>
              <h4 className="text-[14px] font-bold text-text-main">Ứng dụng ngay</h4>
              <p className="text-[11px] text-text-muted">Vào công việc & cuộc sống</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-left">
            <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center text-lg">
              <i className="fa-solid fa-rotate"></i>
            </div>
            <div>
              <h4 className="text-[14px] font-bold text-text-main">Cập nhật liên tục</h4>
              <p className="text-[11px] text-text-muted">Theo xu hướng AI mới nhất</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
