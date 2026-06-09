# VẬN HÀNH EMAIL AUTOMATION & KỊCH BẢN PODCAST MASTER (MARKETING & OPERATIONS MASTER GUIDE) — VIBE CODING 101

Tài liệu master này chứa toàn bộ tài nguyên hướng dẫn vận hành, tự động hóa phễu đăng ký email học viên và kịch bản phát thanh quảng bá dành cho khóa học **Vibe Coding 101**.

---

## 📅 MỤC LỤC CHI TIẾT
1. [PHẦN 1: Hướng dẫn thu thập Lead & Tự động hóa Email Campaigns](#phan-1-huong-dan-thu-thap-lead-va-tu-dong-hoa-email-campaigns)
   - [6. Yêu cầu Thống kê & Quản lý Email lỗi (Email Delivery & Bounce Management)](#6-yeu-cau-thong-ke-quan-ly-email-loi-email-delivery-bounce-management)
2. [PHẦN 2: Giải pháp tự động hóa giá rẻ & không chi phí](#phan-2-giai-phap-tu-dong-hoa-gia-re-va-khong-chi-phi)
3. [PHẦN 3: Kịch bản Podcast thảo luận Vibe Coding (Dành cho NotebookLM)](#phan-3-kich-ban-podcast-thao-luan-vibe-coding-danh-cho-notebooklm)

---

## 📊 PHẦN 1: HƯỚNG DẪN THU THẬP LEAD & TỰ ĐỘNG HÓA EMAIL CAMPAIGNS

Tài liệu này cung cấp kiến trúc giải pháp, thiết kế cơ sở dữ liệu và kịch bản tự động hóa email (Email Marketing & Operation Automation) nhằm tối ưu hóa tỷ lệ chuyển đổi, show-up và hoàn thành dự án cho khóa học **Vibe Coding 101: Build Your First AI App**.

### 1. Phân nhóm học viên thực tế (Learner Segmentation)
Dựa trên dữ liệu thực tế từ các khóa học trước (với quy mô ~350 học viên/cohort), đối tượng học viên có các đặc điểm nhân khẩu học và mức độ sử dụng công nghệ rất đặc thù:
*   **Nhóm nghiệp vụ & Quản lý (BA, PO, PM - Chiếm ~77%):** Hiểu quy trình nghiệp vụ tốt, viết PRD rất logic nhưng thiếu kỹ năng lập trình. Muốn tự tay xây dựng MVP để demo ý tưởng hoặc tự động hóa công việc mà không phải phụ thuộc hoàn toàn vào Dev.
*   **Nhóm Kỹ thuật & Kiểm thử (QA, Tester, Developer - Chiếm ~15%):** Rất nhạy bén với công nghệ, thích học các khái niệm API, Database, Supabase Auth. Muốn làm chủ quy trình phát triển siêu tốc (Vibe Coding) để tăng x5 hiệu suất làm việc.
*   **Nhóm Sinh viên & Khác (Chiếm ~8%):** Học hỏi nhanh, thích khám phá các ứng dụng nghệ thuật, AI Storyboard.
*   **Mức độ quen thuộc AI**: ~46% chủ yếu chat & copy-paste (chưa biết dùng tag `@`, chưa biết quản lý cấu trúc file). ~81% đã áp dụng AI vào công việc. ~39% đã tự viết Skill/Workflow riêng lẻ.

### 2. Kiến trúc luồng dữ liệu (Data Pipeline Architecture)
Quy trình tự động thu thập lead, phân loại nhân khẩu học và kích hoạt email tự động được thiết kế theo mô hình **No-Code/Low-Code Trigger** tinh gọn:

```mermaid
graph TD
    A[Landing Page / Form Đăng ký] -->|Submit| B(Supabase Cloud DB)
    B -->|Webhook Trigger| C[Make.com / Zapier / N8N]
    C -->|Kích hoạt kịch bản| D[Email Automation Services]
    D -->|Send API| E((Hộp thư Học viên))
    
    subgraph "Các dịch vụ Email đề xuất"
        D1[Loops.so - Khuyên dùng cho SaaS/AI App]
        D2[Resend - Tối ưu cho Developer]
        D3[Mailerlite / SendGrid - Phổ thông]
    end
```

### 3. Thiết kế Database Schema (Supabase SQL Script)
Sử dụng SQL Script dưới đây chạy trên **Supabase SQL Editor** để khởi tạo cấu trúc bảng quản lý lead và phân loại học viên.

```sql
-- Tạo bảng danh sách đăng ký học viên (Leads)
CREATE TABLE public.student_leads (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    
    -- Trường nhân khẩu học & nghề nghiệp
    occupation TEXT NOT NULL, -- BA, PO, PM, Tester, Developer, Sinh viên, Khác
    company TEXT,
    
    -- Đánh giá mức độ sử dụng AI
    ai_experience TEXT NOT NULL, -- copy_paste, work_applied, skill_written, none
    has_paid_ai BOOLEAN DEFAULT false, -- Đã từng trả phí mua AI chưa
    
    -- Nhu cầu học tập & Đăng ký record
    learning_goal TEXT,
    registered_for_record BOOLEAN DEFAULT false,
    
    -- Trạng thái vận hành
    payment_status TEXT DEFAULT 'pending', -- pending, confirmed, refunded
    cohort_code TEXT -- Mã khóa học (Ví dụ: VC101_K1)
);

-- Tạo chỉ mục tìm kiếm nhanh
CREATE INDEX idx_leads_email ON public.student_leads(email);
CREATE INDEX idx_leads_cohort ON public.student_leads(cohort_code);

-- Thiết lập Row Level Security (RLS) để bảo vệ thông tin
ALTER TABLE public.student_leads ENABLE ROW LEVEL SECURITY;

-- Cho phép chèn dữ liệu công khai từ Landing Page (Chỉ được ghi, không được đọc tùy tiện)
CREATE POLICY "Allow public insert" 
ON public.student_leads 
FOR INSERT 
WITH CHECK (true);

-- Chỉ cho phép Admin/Giảng viên đọc và sửa dữ liệu
CREATE POLICY "Allow admin select and update" 
ON public.student_leads 
FOR ALL 
TO authenticated 
USING (true);
```

### 4. Kịch bản Email Automation Campaigns
Hệ thống email được chia thành 4 chặng chính nhằm đồng hành sát sao cùng trải nghiệm của học viên:

| Chiến dịch | Tên Email | Thời điểm gửi | Mục tiêu chính | Hành động kêu gọi (CTA) |
|---|---|---|---|---|
| **Chặng 1: Đăng ký** | Email #1: Xác nhận giữ slot | Ngay sau khi điền Form | Xác nhận thanh toán & Gửi tài liệu học | Làm Placement Test & Cài Cursor |
| **Chặng 2: Trước học** | Email #2: Hướng dẫn cài đặt | D-3 trước giờ học | Học viên chuẩn bị sẵn môi trường học | Tải và cài đặt Cursor IDE |
| | Email #3: Nhắc nhở buổi học | D-1 và trước 1 giờ | Nhắc lịch, tránh học viên quên | Tham gia Zoom / Đến lớp học |
| **Chặng 3: Sau học** | Email #4: Record & Bài tập | Sau buổi học 2 tiếng | Cung cấp tài liệu ôn tập và bài tập về nhà | Xem lại record & Làm bài Lab |
| **Chặng 4: Tốt nghiệp**| Email #5: Khảo sát & Certificate | Sau khóa học 1 ngày | Thu thập feedback & trao chứng nhận | Điền form đánh giá cuối khóa |

### 5. Bản thảo mẫu Email chi tiết (Vietnamese Email Templates)

#### EMAIL 1: XÁC NHẬN GIỮ SLOT THÀNH CÔNG (Gửi ngay lập tức)
*   **Tiêu đề:** 🚀 Xác nhận đăng ký thành công: Chào mừng bạn đến với Vibe Coding 101!
*   **Nội dung:**
    > Chào **{full_name}**,
    >
    > Chúc mừng bạn đã đăng ký thành công khóa học **Vibe Coding 101: Build Your First AI App**. Chúng tôi rất vui mừng được đồng hành cùng bạn trên hành trình tự tay kiến tạo các sản phẩm số bằng AI.
    >
    > Dưới đây là thông tin lớp học của bạn:
    > *   **Khóa học:** Vibe Coding 101 (Mã lớp: `{cohort_code}`)
    > *   **Hình thức:** Học trực tuyến qua Zoom / Trực tiếp tại phòng Lab.
    >
    > **BƯỚC TIẾP THEO CẦN LÀM NGAY:**
    > Vui lòng dành ra **3 phút** hoàn thành bài Khảo sát năng lực đầu vào dưới đây. Bài khảo sát hoàn toàn không yêu cầu kiến thức lập trình!
    > 👉 **[LÀM KHẢO SÁT ĐẦU VÀO TẠI ĐÂY]({link_placement_test})**
    >
    > Hẹn gặp bạn ở buổi học đầu tiên!
    >
    > Trân trọng,
    > **Ban tổ chức Vibe Coding 101**

#### EMAIL 2: HƯỚNG DẪN CÀI ĐẶT CÔNG CỤ (Gửi trước khai giảng 3 ngày - D-3)
*   **Tiêu đề:** 🛠️ Chuẩn bị hành trang trước giờ học: Cài đặt công cụ Vibe Coding
*   **Nội dung:**
    > Chào **{full_name}**,
    >
    > Chỉ còn 3 ngày nữa, khóa học **Vibe Coding 101** sẽ chính thức bắt đầu. Bạn vui lòng dành ra 10 phút để cài đặt sẵn "vũ khí" cốt lõi của một Vibe Creator:
    > 1.  **Tải và cài đặt Cursor IDE:** Truy cập [cursor.com](https://cursor.com) để tải phiên bản phù hợp với máy tính.
    > 2.  **Đọc trước Cẩm nang nhập môn:** Hãy xem qua tài liệu **[Giáo trình nhập môn Vibe Coding]({link_beginner_lesson})** để làm quen phím tắt cơ bản.
    >
    > *Lưu ý: Nếu gặp khó khăn khi cài đặt, hãy liên hệ Mentor trên nhóm Zalo để được hỗ trợ.*
    >
    > Trân trọng,
    > **Đội ngũ Mentor Vibe Coding 101**

#### EMAIL 3: NHẮC LỊCH HỌC TRƯỚC GIỜ G (Gửi trước 1 ngày & nhắc lại trước 1 giờ)
*   **Tiêu đề:** ⏰ [Nhắc hẹn] Buổi {buoi_so} Vibe Coding 101 sẽ bắt đầu sau {thoi_gian_con_lai}!
*   **Nội dung:**
    > Chào **{full_name}**,
    >
    > Buổi học **Buổi {buoi_so}: {ten_buoi_hoc}** sẽ chính thức diễn ra vào lúc **{gio_hoc}** hôm nay.
    > *   👉 **Đường link Zoom tham gia:** [Tham gia lớp học ngay]({link_zoom})
    > *   **Meeting ID:** `{meeting_id}` | **Passcode:** `{passcode}`
    >
    > Hãy mở sẵn phần mềm **Cursor IDE** trên máy tính để sẵn sàng Vibe Code!
    >
    > Trân trọng,
    > **Ban tổ chức khóa học**

#### EMAIL 4: GỬI RECORD & BÀI TẬP THỰC HÀNH (Gửi sau buổi học 2 tiếng)
*   **Tiêu đề:** 📹 Đã có Record Buổi {buoi_so} + Bài tập Lab thực hành
*   **Nội dung:**
    > Chào **{full_name}**,
    >
    > Dưới đây là toàn bộ tài nguyên ôn tập và thực hành tại nhà của Buổi {buoi_so}:
    > 1.  **Video Record buổi học:** 👉 **[Xem video record Buổi {buoi_so}]({link_record})**
    > 2.  **Slide bài giảng:** [Link tải slide]({link_slide})
    > 3.  **Thử thách thực hành (Lab Assignment):** Xem hướng dẫn chi tiết bài Lab **{ten_bai_lab}** trong **[Cẩm nang học viên]({link_student_handbook})**.
    >
    > *Nếu gặp lỗi crash, hãy nhớ dùng tính năng Discard Changes (Git) để rollback hoặc dán lỗi vào Cursor hỏi AI sửa trước nhé!*
    >
    > Trân trọng,
    > **Đội ngũ giảng dạy Vibe Coding 101**

#### EMAIL 5: ĐĂNG KÝ NHẬN TÀI LIỆU RECORD PHỤ (Dành cho Lead chưa mua khóa học)
*   **Tiêu đề:** 🎁 Tặng bạn tài liệu & Record mẫu khóa học Vibe Coding 101
*   **Nội dung:**
    > Chào **{full_name}**,
    >
    > Cảm ơn bạn đã đăng ký nhận bộ tài nguyên tự học của khóa học **Vibe Coding 101**. Ban tổ chức gửi tặng bạn các tài liệu độc quyền:
    > 1.  **Cẩm nang Vibe Code chi tiết cùng Antigravity (PDF)**
    > 2.  **Mẫu PRD chuẩn hóa** giúp bạn viết yêu cầu gửi AI nhanh chóng.
    > 3.  **Link xem thử Record buổi học giới thiệu:** [Xem ngay tại đây]({link_free_record})
    >
    > Nếu bạn muốn chuyển đổi từ việc chỉ "chat hỏi đáp thông thường" sang "chỉ đạo AI tự động xây dựng sản phẩm", hãy đăng ký sớm tại đây:
    > 👉 **[Xem thông tin khóa học & Đăng ký ưu đãi sớm]({link_course_info})**
    >
    > Trân trọng,
    > **Ban tổ chức Vibe Coding 101**

### 6. Yêu cầu Thống kê & Quản lý Email lỗi (Email Delivery & Bounce Management)

Hệ thống email marketing và automation cần đáp ứng yêu cầu theo dõi trạng thái gửi để cải thiện chất lượng danh sách email (list hygiene), tối ưu hóa danh tiếng của tên miền (sender reputation) và ngăn chặn việc bị đánh dấu spam.

#### 1. Yêu cầu chức năng
*   **Thống kê trạng thái:** Hệ thống phải tự động phân loại và ghi nhận kết quả gửi email thành công (Delivered) hoặc thất bại (Failed/Bounced) cho từng lead đăng ký.
*   **Lưu vết lỗi:** Khi email gửi thất bại, hệ thống phải lưu trữ chi tiết nguyên nhân lỗi (ví dụ: hòm thư đầy, địa chỉ email không tồn tại, sai định dạng).
*   **Loại bỏ email lỗi:** Tự động loại bỏ hoặc gắn cờ ngưng gửi tiếp theo đối với các địa chỉ email thất bại để tránh lãng phí tài nguyên và ảnh hưởng xấu đến uy tín hòm thư gửi đi.

#### 2. Danh sách các email thực tế ghi nhận gửi không thành công (Bounce/Failed List)
Dưới đây là danh sách các email đăng ký thực tế đã được hệ thống ghi nhận gửi thất bại trong chiến dịch vừa qua. Cần tiến hành kiểm tra định dạng hoặc liên hệ lại trực tiếp qua kênh khác (ví dụ: Zalo/Số điện thoại) để đính chính:
*   `dunng...001@gmail.com` (Địa chỉ chứa ký tự rút gọn/không đúng cấu trúc)
*   `layh...utc@gmail.com` (Địa chỉ chứa ký tự rút gọn/không đúng cấu trúc)
*   `hoang...agent@gmail.com` (Địa chỉ chứa ký tự rút gọn/không đúng cấu trúc)
*   `phong.....dan13@gmail.com` (Địa chỉ chứa nhiều dấu chấm liên tiếp không hợp lệ)
*   `lonh...dev@gmail.com` (Địa chỉ chứa ký tự rút gọn/không đúng cấu trúc)

---

## 🛠️ PHẦN 2: GIẢI PHÁP TỰ ĐỘNG HÓA GIÁ RẺ & KHÔNG CHI PHÍ

Để tối ưu chi phí vận hành cho các lớp học quy mô vừa và nhỏ (hoặc dự án thử nghiệm), bạn có thể lựa chọn hai giải pháp thay thế hoàn toàn miễn phí dưới đây:

### PHƯƠNG ÁN A: GOOGLE SHEETS & GOOGLE APPS SCRIPT (Khuyên dùng - 0đ)
Giải pháp này sử dụng **Google Sheet** làm database hiển thị trực quan và **Google Apps Script** làm backend xử lý webhook gửi email qua Gmail cá nhân/doanh nghiệp của bạn.

#### 1. Các bước thiết lập trên Google Sheets:
1. Tạo một trang tính mới đặt tên là `Vibe_Coding_Leads`.
2. Tạo sheet đầu tiên đặt tên là `Leads` với các cột tiêu đề tại hàng 1 để quản lý thông tin đăng ký và theo dõi trạng thái gửi email:
   - `Timestamp` | `Full Name` | `Email` | `Phone` | `Occupation` | `AI Experience` | `Paid AI` | `Goal` | `Status` | `Cohort Code` | `Delivery Status` | `Error Message`
3. Nhấp chọn **Extensions (Tiện ích mở rộng)** -> **Apps Script**, dán đoạn mã dưới đây vào:

```javascript
// ==================== CẤU HÌNH THÔNG TIN CHUNG ====================
const SENDER_NAME = "Vibe Coding 101";
const PLACEMENT_TEST_URL = "https://your-placement-test-url.com";
const BEGINNER_LESSON_URL = "https://your-beginner-lesson-url.com";

/**
 * Endpoint nhận dữ liệu từ Landing Page qua POST Request
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Leads");
    
    // Theo dõi trạng thái gửi email thành công/thất bại
    let deliveryStatus = "Success";
    let errorMessage = "";
    
    try {
      // Gửi Email chào mừng và mời làm khảo sát đầu vào (Email #1)
      sendWelcomeEmail(data.email, data.fullName, data.cohortCode || "VC101_K1");
    } catch (mailError) {
      deliveryStatus = "Failed";
      errorMessage = mailError.toString();
    }
    
    const rowData = [
      new Date(),
      data.fullName || "",
      data.email || "",
      data.phone || "",
      data.occupation || "",
      data.aiExperience || "",
      data.hasPaidAi ? "Yes" : "No",
      data.learningGoal || "",
      "confirmed",
      data.cohortCode || "VC101_K1",
      deliveryStatus,
      errorMessage
    ];
    sheet.appendRow(rowData);
    
    return ContentService.createTextOutput(JSON.stringify({ status: "success", message: "Ghi nhận thành công!", emailStatus: deliveryStatus }))
                         .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
                         .setMimeType(ContentService.MimeType.JSON);
  }
}

function sendWelcomeEmail(toEmail, fullName, cohortCode) {
  const subject = "🚀 Xác nhận đăng ký thành công: Chào mừng bạn đến với Vibe Coding 101!";
  const htmlBody = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
      <h2>Chào ${fullName},</h2>
      <p>Chúc mừng bạn đã đăng ký thành công khóa học <strong>Vibe Coding 101: Build Your First AI App</strong>. Chúng tôi rất hào hứng được đồng hành cùng bạn!</p>
      <p><strong>Thông tin lớp học:</strong></p>
      <ul>
        <li><strong>Khóa học:</strong> Vibe Coding 101 (Mã lớp: ${cohortCode})</li>
        <li><strong>Hình thức:</strong> Học trực tuyến qua Zoom / Trực tiếp tại phòng Lab</li>
      </ul>
      <p>Để Mentor hiểu rõ nhu cầu và hỗ trợ tốt nhất, vui lòng hoàn thành bài Khảo sát đầu vào ngắn dưới đây:</p>
      <p style="text-align: center; margin: 20px 0;">
        <a href="${PLACEMENT_TEST_URL}" style="background-color: #2e7d32; color: #ffffff; padding: 12px 25px; text-decoration: none; font-weight: bold; border-radius: 4px; display: inline-block;">LÀM KHẢO SÁT ĐẦU VÀO TẠI ĐÂY</a>
      </p>
      <p>Thân ái,<br><strong>Ban tổ chức Vibe Coding 101</strong></p>
    </div>
  `;
  GmailApp.sendEmail(toEmail, subject, "", { name: SENDER_NAME, htmlBody: htmlBody });
}

function sendScheduledReminders() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Leads");
  const range = sheet.getDataRange();
  const values = range.getValues();
  
  const classStartDate = new Date("2026-06-10T19:30:00+07:00");
  const today = new Date();
  const timeDiff = classStartDate.getTime() - today.getTime();
  const diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24));
  
  if (diffDays === 3) {
    for (let i = 1; i < values.length; i++) {
      sendD3SetupEmail(values[i][2], values[i][1]);
    }
  } else if (diffDays === 1) {
    for (let i = 1; i < values.length; i++) {
      sendD1ReminderEmail(values[i][2], values[i][1]);
    }
  }
}

function sendD3SetupEmail(toEmail, fullName) {
  const subject = "🛠️ Chuẩn bị hành trang trước giờ học: Cài đặt công cụ Vibe Coding";
  const htmlBody = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h3>Chào ${fullName},</h3>
      <p>Chỉ còn 3 ngày nữa là khóa học sẽ bắt đầu. Hãy chuẩn bị môi trường học:</p>
      <ol>
        <li>Tải và cài đặt <strong>Cursor IDE</strong> tại: <a href="https://cursor.com">cursor.com</a></li>
        <li>Đọc trước tài liệu nhập môn: <a href="${BEGINNER_LESSON_URL}">Xem giáo trình nhập môn tại đây</a></li>
      </ol>
      <p>Thân ái,<br><strong>Ban tổ chức Vibe Coding 101</strong></p>
    </div>
  `;
  GmailApp.sendEmail(toEmail, subject, "", { name: SENDER_NAME, htmlBody: htmlBody });
}

function sendD1ReminderEmail(toEmail, fullName) {
  const subject = "⏰ [Nhắc hẹn] Khóa học Vibe Coding 101 sẽ khai giảng vào ngày mai!";
  const htmlBody = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h3>Chào ${fullName},</h3>
      <p>Lớp học Vibe Coding của chúng ta sẽ khai giảng vào lúc 19:30 ngày mai. Vui lòng kiểm tra lại Zoom link.</p>
    </div>
  `;
  GmailApp.sendEmail(toEmail, subject, "", { name: SENDER_NAME, htmlBody: htmlBody });
}
```

#### 2. Kích hoạt Webhook từ Apps Script:
1. Nhấp chọn **Deploy** (Triển khai) -> **New deployment** (Triển khai mới) -> Chọn **Web app**.
2. Đặt quyền truy cập: **Execute as:** `Me`, **Who has access:** `Anyone`.
3. Lưu và sao chép **Web app URL** làm Endpoint Webhook.

---

### PHƯƠNG ÁN B: TỰ ĐỘNG HÓA VỚI N8N (Open Source Node-based Workflow)
**n8n** là một giải pháp thay thế mã nguồn mở tuyệt vời cho Zapier/Make.com, cho phép tự lưu trữ (self-host trên Docker) hoàn toàn miễn phí.
*   **Luồng thiết kế trong n8n (Workflow Steps):** `[Webhook Node] ➔ [Google Sheets Node] ➔ [Gmail Node / Resend Node]`
*   **Trình nhắc nhở D-3, D-1:** Dùng Node **Cron (Schedule Trigger)** chạy kiểm tra định kỳ lúc 8:00 sáng hàng ngày, dùng Node **Google Sheets (Read Rows)** đọc danh sách học viên, lọc ngày qua Node **Date & Time (Compare)** và gửi email.

---

## 🎧 PHẦN 3: KỊCH BẢN PODCAST THẢO LUẬN VIBE CODING (DÀNH CHO NOTEBOOKLM)
*Kịch bản đối thoại tự nhiên giữa hai người dẫn chương trình (Host A và Host B) để NotebookLM hoặc các công cụ sinh âm thanh/AI Podcast tạo ra file audio thảo luận sinh động nhất.*

*   **Host A (Nam - Người tìm hiểu)**: Đóng vai trò là người đặt câu hỏi, tò mò, đại diện cho những người mới bắt đầu không biết lập trình.
*   **Host B (Nữ - Chuyên gia AI)**: Đóng vai trò giải thích, đưa ra ví dụ thực tế và các nguyên tắc cốt lõi bằng giọng văn thân thiện, thực tế.

---

**[00:00 - GIỚI THIỆU]**

**Host A**: Chào các bạn! Chào mừng đã quay trở lại với series chia sẻ công nghệ. Hôm nay chúng ta có một chủ đề cực kỳ nóng hổi mà mình tin chắc là bất kỳ ai, dù không biết một dòng code nào, cũng sẽ rất phấn khích. Đó chính là: "Vibe Coding". Chào chị B, chị có thể bật mí một chút "Vibe Coding" thực chất là gì không?

**Host B**: Chào A và chào các bạn thính giả! Nghe cái tên "Vibe Coding" rất là nghệ thuật đúng không? Nhiều người nghĩ là cứ ngồi "vibe" phiêu theo nhạc rồi code tự chạy. Nhưng thực tế, đây là một phương pháp làm phần mềm cực kỳ nghiêm túc. Ở đó, con người chúng ta đóng vai trò là Kiến trúc sư và Người kiểm duyệt, còn AI đóng vai trò là Người thực thi viết code. Bạn chỉ cần dùng tiếng Việt tự nhiên để chỉ đạo AI làm việc thôi.

**Host A**: Ồ, nghe như kiểu mình lên chức Sếp, còn AI là nhân viên thực tập của mình vậy?

**Host B**: Chính xác luôn! Bạn giao việc, AI làm. Tuy nhiên, sếp giỏi thì phải biết giao việc đúng cách và duyệt bài kỹ. Đó là lý do chúng ta có khóa học Vibe Coding 101 này.

---

**[01:15 - TÁC ĐỘNG THỰC TẾ & BẢN ĐỒ AI AGENT]**

**Host A**: Mà chị ơi, kỹ năng này liệu có giúp ích gì được cho những người làm ngành khác không? Ví dụ như giáo viên, nhân viên văn phòng, hay các bạn học sinh chẳng hạn?

**Host B**: Có chứ em. Trước đây để làm ra một cái app nhỏ, em phải học HTML/CSS/JS mất 6 tháng đến 1 năm. Bây giờ, với Vibe Coding, em chỉ cần 30 phút là có ngay sản phẩm chạy được trên trình duyệt. Trong thực tế, các doanh nghiệp lớn đang ứng dụng AI Agent vào 15 lĩnh vực công nghiệp khác nhau, từ Y tế chẩn đoán bệnh, Tài chính phát hiện lừa đảo, cho tới Nông nghiệp dự báo thời tiết gieo trồng hay Chuỗi cung ứng quản lý kho bãi.

**Host A**: Tuyệt vời quá! Vậy là những app nhỏ mà học viên thực hành trong khóa học này cũng chính là phiên bản thu nhỏ của các hệ thống công nghiệp đó đúng không chị?

**Host B**: Đúng vậy. Ví dụ app học từ vựng LingoCard là đại diện cho mảng Giáo dục (Education). Hay app đếm ngược Pomodoro chính là đại diện cho mảng Năng suất lao động và Chuỗi cung ứng (Supply Chain). Học quy trình này là học cách làm chủ tương lai đấy.

---

**[02:45 - VÒNG LẶP 5 BƯỚC CỐT LÕI]**

**Host A**: Vậy để bắt tay vào làm một app, quy trình sẽ như thế nào hả chị? Có phải cứ gõ một câu prompt dài là xong không?

**Host B**: Ồ không đâu! Đây chính là sai lầm lớn nhất của người mới - gọi là lỗi "Prompt-and-forget" (Prompt rồi bỏ mặc). AI không hoàn hảo, nó chắc chắn sẽ làm sai ở những bước đầu. Thay vào đó, chúng ta phải đi qua **Vòng lặp 5 bước**:
1. **Ý tưởng & Phác thảo** giao diện thô ra giấy.
2. **Prompt khởi tạo** để lấy bản code đầu tiên.
3. **Trải nghiệm chạy thử** trên trình duyệt để tìm lỗi.
4. **Prompt phản hồi** mô tả lỗi cho AI sửa.
5. **Đánh giá và Tiếp tục lặp lại**.

**Host A**: À, tức là giống như hai người đang đối thoại trực tiếp, AI sửa dần dần theo ý mình chứ không phải một phát ăn ngay đúng không chị?

**Host B**: Đúng thế. App tốt là app được tinh chỉnh qua nhiều vòng prompt liên tiếp.

---

**[04:00 - WORKFLOW 4 LỚP & DÙNG CURSOR CHUYÊN NGHIỆP]**

**Host A**: Thế khi dự án bắt đầu lớn lên, nhiều file phức tạp thì làm sao quản lý được hả chị?

**Host B**: Lúc đó chúng ta sẽ dùng Cursor IDE và áp dụng **Workflow 4 lớp chuyên nghiệp**:
* **Lớp 1: Spec-Driven Development (SDD)**: Viết rõ tài liệu đặc tả PRD (Features, User Flows, Data Structure, Rules) bằng tiếng Việt trước khi code.
* **Lớp 2: Lập kế hoạch (Plan Mode)**: Ép AI phải dừng lại lên kế hoạch sửa file, cấm AI tự ý code ngay khi chưa được duyệt.
* **Lớp 3: Ngữ cảnh (Context)**: Dùng file `CLAUDE.md` làm bộ nhớ dài hạn và tag `@Files` để AI đọc đúng nơi, tránh ảo tưởng.
* **Lớp 4: Kiểm duyệt (Review & Diff)**: Đọc kỹ phần so sánh màu đỏ (bị xóa) và xanh lá (thêm vào) trước khi bấm Chấp nhận (Accept).

**Host A**: Nghe rất chặt chẽ! Nhưng em tò mò, nếu AI lỡ tay viết code làm hỏng cả app của mình thì sao? Có cách nào "cứu hộ" không chị?

**Host B**: Có phao cứu sinh cực kỳ xịn sò luôn! Cursor tích hợp sẵn Git UI trực quan. Khi app bị lỗi, em chỉ cần vào tab Source Control, nhấn nút mũi tên xoay ngược (**Discard Changes**) là toàn bộ code lỗi biến mất, dự án quay về trạng thái chạy tốt gần nhất. Không cần gõ lệnh terminal phức tạp gì cả.

---

**[05:30 - TỔNG KẾT & LỜI KHUYÊN]**

**Host A**: Tiện lợi quá chị ơi! Cuối cùng, chị có lời khuyên nào cốt lõi nhất cho các bạn sắp tham gia khóa học này không?

**Host B**: Chị có **10 Sự thật Vàng**, nhưng quan trọng nhất là:
1. Hãy chấp nhận AI sẽ có lỗi và học cách đối thoại với nó.
2. Luôn duy trì dữ liệu trong bộ nhớ tạm thời (In-memory State) để tập trung học logic UI trước, đừng vội sa đà vào Database phức tạp.
3. Và cuối cùng, tư duy logic của bạn là chìa khóa quyết định, AI chỉ là người thực thi. Bạn làm chủ công nghệ chứ không phụ thuộc vào nó!

**Host A**: Cảm ơn chị B rất nhiều về những chia sẻ cực kỳ trực quan và giá trị. Hy vọng các bạn thính giả đã sẵn sàng để "vibe" cùng Cursor IDE trong khóa học Vibe Coding 101. Xin chào và hẹn gặp lại các bạn!
