import React, { useState, useEffect } from 'react';

const tabsData = {
  web: {
    title: 'Website cá nhân',
    desc: 'Xây dựng thương hiệu cá nhân và giới thiệu bản thân trực tuyến chuyên nghiệp.',
    imgSrc: '/assets/images/showcase_web.jpg',
    alt: 'Website cá nhân',
    icon: 'fa-globe'
  },
  app: {
    title: 'App học tập (LingoCard)',
    desc: 'Tối ưu hóa học tập từ vựng hằng ngày bằng Local Storage trình duyệt bền vững.',
    imgSrc: '/assets/images/showcase_app.png',
    alt: 'App học tập',
    icon: 'fa-mobile-screen-button'
  },
  lp: {
    title: 'Landing page bán hàng',
    desc: 'Thiết kế tối ưu chuyển đổi, tăng trưởng doanh số và kinh doanh bứt phá.',
    imgSrc: '/assets/images/showcase_lp.jpg',
    alt: 'Landing page bán hàng',
    icon: 'fa-rectangle-ad'
  },
  comic: {
    title: 'AI Comic & Storyboard',
    desc: 'Sáng tạo truyện tranh nghệ thuật và phác thảo kịch bản phân cảnh hình ảnh bằng Nano Banana.',
    imgSrc: '/assets/images/human_ai_connection.png',
    alt: 'AI Comic & Storyboard',
    icon: 'fa-images'
  },
  cms: {
    title: 'CMS & Supabase Database',
    desc: 'Hệ quản trị nội dung Mini CMS đồng bộ dữ liệu thời gian thực qua Supabase đám mây.',
    imgSrc: '/assets/images/memory_vs_database.png',
    alt: 'CMS & Supabase Database',
    icon: 'fa-database'
  }
};

const keys = ['web', 'app', 'lp', 'comic', 'cms'];

export default function Showcase({ activeTab, setActiveTab }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [opacity, setOpacity] = useState(1);

  // Sync index when activeTab prop changes (e.g. from Hero node clicks)
  useEffect(() => {
    if (activeTab && keys.includes(activeTab)) {
      const idx = keys.indexOf(activeTab);
      if (idx !== activeIndex) {
        setOpacity(0);
        const timer = setTimeout(() => {
          setActiveIndex(idx);
          setOpacity(1);
        }, 200);
        return () => clearTimeout(timer);
      }
    }
  }, [activeTab]);

  // Slideshow auto-play loop
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(interval);
  }, [activeIndex, isPaused]);

  const changeSlide = (index) => {
    setOpacity(0);
    const timer = setTimeout(() => {
      setActiveIndex(index);
      setActiveTab(keys[index]);
      setOpacity(1);
    }, 200);
  };

  const handlePrev = () => {
    const prevIndex = (activeIndex - 1 + keys.length) % keys.length;
    changeSlide(prevIndex);
  };

  const handleNext = () => {
    const nextIndex = (activeIndex + 1) % keys.length;
    changeSlide(nextIndex);
  };

  const currentKey = keys[activeIndex];
  const currentData = tabsData[currentKey];

  return (
    <section 
      className="bg-[#FAF8F5] py-28 border-t border-b border-stone-200/40 text-center" 
      id="showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Title and Description */}
        <div className="mb-14 max-w-[750px] mx-auto">
          <span className="font-title text-base italic text-primary block mb-3">Sản phẩm thực tế của học viên</span>
          <h2 className="text-3xl md:text-4xl font-normal text-stone-900 font-title mb-4" id="showcase-project-title">
            {currentData.title}
          </h2>
          <p className="text-sm text-stone-500 font-normal leading-relaxed" id="showcase-project-desc">
            {currentData.desc}
          </p>
        </div>

        {/* Tab Buttons Row */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {keys.map((key, idx) => {
            const data = tabsData[key];
            const isActive = idx === activeIndex;
            return (
              <button
                key={key}
                onClick={() => changeSlide(idx)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-300 border cursor-pointer ${
                  isActive
                    ? 'gradient-btn border-transparent text-white shadow-md'
                    : 'bg-white border-stone-200 text-stone-600 hover:text-stone-900 hover:border-stone-300'
                }`}
              >
                <i className={`fa-solid ${data.icon} text-[11px]`}></i>
                {data.title.split(' ')[0] + ' ' + (data.title.split(' ')[1] || '')}
              </button>
            );
          })}
        </div>

        {/* Carousel Frame Wrapper */}
        <div className="relative max-w-[1040px] mx-auto flex items-center justify-between">
          
          {/* Left Arrow */}
          <button 
            onClick={handlePrev}
            className="slideshow-arrow absolute left-[-22px] z-30 hidden md:flex"
            aria-label="Previous Slide"
          >
            <i className="fa-solid fa-chevron-left text-sm"></i>
          </button>

          {/* Image Containment */}
          <div 
            className="w-full rounded-2xl overflow-hidden shadow-sm border border-stone-200/50 bg-white p-2 transition-opacity duration-300 ease-in-out"
            style={{ opacity: opacity }}
          >
            <img 
              id="showcase-img" 
              src={currentData.imgSrc} 
              alt={currentData.alt} 
              className="w-full h-auto block rounded-xl border border-stone-100"
            />
          </div>

          {/* Right Arrow */}
          <button 
            onClick={handleNext}
            className="slideshow-arrow absolute right-[-22px] z-30 hidden md:flex"
            aria-label="Next Slide"
          >
            <i className="fa-solid fa-chevron-right text-sm"></i>
          </button>
        </div>

        {/* Slideshow Progress Bar / Dots */}
        <div className="flex justify-center gap-2.5 mt-8">
          {keys.map((key, idx) => (
            <button
              key={key}
              onClick={() => changeSlide(idx)}
              className={`slideshow-dot ${idx === activeIndex ? 'active w-12' : 'w-2.5'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
