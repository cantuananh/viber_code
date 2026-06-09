import React from 'react';

const faqList = [
  {
    q: 'Tôi không biết gì về lập trình có học được không?',
    a: 'Hoàn toàn được! Khóa học thiết kế từ con số 0, tập trung vào tư duy đặc tả ý tưởng (SDD) và sử dụng AI Agent để tự sinh mã nguồn. Bạn không cần tự viết cú pháp code thủ công.'
  },
  {
    q: 'Khóa học Vibe Coding có dạy tôi viết code trực tiếp không?',
    a: 'Không. Khóa học tập trung vào việc hướng dẫn bạn một quy trình bài bản để làm việc với AI (dùng AI để tạo code), chứ không phải dạy bạn gõ từng dòng code như lập trình viên truyền thống.'
  },
  {
    q: 'Tôi có phải trả tiền mua các công cụ như ChatGPT Plus hay Cursor Pro không?',
    a: 'Bạn hoàn toàn không cần lo lắng về điều này. Khóa học hướng dẫn sử dụng các tài khoản miễn phí của các công cụ AI, không yêu cầu học viên phải mua tài khoản trả phí.'
  },
  {
    q: 'Tôi sẽ tự mình làm ra những sản phẩm nào?',
    a: 'Bạn sẽ tự làm 3 dự án chính chạy thực tế: Website cá nhân giới thiệu bản thân, Ứng dụng học tập thông minh (có lưu Local Storage) và Landing page bán hàng (kết nối Supabase Database).'
  },
  {
    q: 'Tôi có thể cấu hình tên miền riêng sau khi làm xong không?',
    a: 'Có, khóa học có hướng dẫn chi tiết cách publish sản phẩm miễn phí và cấu hình tên miền cá nhân (custom domain) trực tiếp trên nền tảng v0 hoặc Lovable.'
  }
];

export default function FAQ() {
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-24 relative z-10" id="faq">
      <h2 className="text-center text-3xl md:text-4xl font-normal tracking-tight mb-14 text-stone-900 font-title">
        Câu hỏi thường gặp (FAQ)
      </h2>
      <div className="max-w-[800px] mx-auto flex flex-col gap-6">
        {faqList.map((item, index) => (
          <div 
            key={index}
            className="border-b border-stone-200/50 pb-5 last:border-0"
          >
            <h4 className="text-[17px] font-semibold mb-2 text-primary font-title">
              {item.q}
            </h4>
            <p className="text-sm text-stone-500 leading-relaxed">
              {item.a}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
