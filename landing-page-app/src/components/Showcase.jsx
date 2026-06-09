import React, { useState, useEffect } from 'react';

const tabsData = {
  web: {
    title: 'Website cá nhân',
    desc: 'Xây dựng thương hiệu cá nhân và giới thiệu bản thân chuyên nghiệp',
    imgSrc: '/assets/images/showcase_web.jpg',
    alt: 'Website cá nhân'
  },
  app: {
    title: 'App học tập',
    desc: 'Tối ưu hóa học tập hằng ngày – Tiến bộ mỗi ngày',
    imgSrc: '/assets/images/showcase_app.png',
    alt: 'App học tập'
  },
  lp: {
    title: 'Landing page bán hàng',
    desc: 'Tối ưu chuyển đổi – Tăng doanh số – Kinh doanh bứt phá',
    imgSrc: '/assets/images/showcase_lp.jpg',
    alt: 'Landing page bán hàng'
  }
};

export default function Showcase({ activeTab, setActiveTab }) {
  const [opacity, setOpacity] = useState(1);
  const [displayTab, setDisplayTab] = useState(activeTab);

  useEffect(() => {
    // Start fade out
    setOpacity(0);
    const timer = setTimeout(() => {
      setDisplayTab(activeTab);
      // Fade back in
      setOpacity(1);
    }, 250);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const currentData = tabsData[displayTab] || tabsData.web;

  return (
    <section className="bg-slate-50 py-24 border-t border-b border-slate-100 text-center" id="showcase">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-10">
          <h2 className="text-4xl font-extrabold tracking-tight mb-3 text-text-main" id="showcase-project-title">
            {currentData.title}
          </h2>
          <p className="text-base text-text-muted max-w-[600px] mx-auto mb-8" id="showcase-project-desc">
            {currentData.desc}
          </p>
          
          {/* Tabs Navigation */}
          <div className="inline-flex bg-white p-1.5 rounded-full border border-border-accent shadow-sm shadow-slate-100">
            {Object.keys(tabsData).map((tabKey) => (
              <button
                key={tabKey}
                onClick={() => setActiveTab(tabKey)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all duration-200 cursor-pointer ${
                  activeTab === tabKey
                    ? 'bg-text-main text-white'
                    : 'text-text-muted hover:text-text-main bg-transparent'
                }`}
              >
                <i className={`fa-solid ${
                  tabKey === 'web' 
                    ? 'fa-globe' 
                    : tabKey === 'app' 
                    ? 'fa-mobile-screen-button' 
                    : 'fa-rectangle-ad'
                }`}></i>
                {tabKey === 'web' 
                  ? 'Website cá nhân' 
                  : tabKey === 'app' 
                  ? 'App học tập' 
                  : 'Landing page bán hàng'}
              </button>
            ))}
          </div>
        </div>

        {/* Showcase Image Container */}
        <div 
          className="max-w-[1040px] mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50 border border-border-accent bg-white transition-opacity duration-300"
          style={{ opacity: opacity }}
        >
          <img 
            id="showcase-img" 
            src={currentData.imgSrc} 
            alt={currentData.alt} 
            className="w-full h-auto block"
          />
        </div>
      </div>
    </section>
  );
}
