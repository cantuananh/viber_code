# HƯỚNG DẪN THU THẬP LEAD & TỰ ĐỘNG HÓA EMAIL CAMPAIGNS — VIBE CREATORS 101

Tài liệu này cung cấp kiến trúc giải pháp, thiết kế cơ sở dữ liệu và kịch bản tự động hóa email (Email Marketing & Operation Automation) nhằm tối ưu hóa tỷ lệ chuyển đổi, show-up và hoàn thành dự án cho khóa học **Vibe Creators 101: Build Your First AI App**.

---

## 📊 PHẦN 1: TƯ DUY & PHÂN NHÓM HỌC VIÊN (LEARNER SEGMENTATION)

Dựa trên dữ liệu thực tế từ các khóa học trước (với quy mô ~350 học viên/cohort), đối tượng học viên có các đặc điểm nhân khẩu học và mức độ sử dụng công nghệ rất đặc thù:

### 1. Phân loại theo nghề nghiệp (Occupational Breakdown)
*   **Nhóm nghiệp vụ & Quản lý (BA, PO, PM - Chiếm ~77%):**
    *   *Đặc điểm:* Hiểu quy trình nghiệp vụ tốt, viết PRD rất logic nhưng thiếu kỹ năng lập trình.
    *   *Nhu cầu:* Muốn tự tay xây dựng MVP để demo ý tưởng hoặc tự động hóa công việc mà không phải phụ thuộc hoàn toàn vào Dev.
*   **Nhóm Kỹ thuật & Kiểm thử (QA, Tester, Developer - Chiếm ~15%):**
    *   *Đặc điểm:* Rất nhạy bén với công nghệ, thích học các khái niệm API, Database, Supabase Auth.
    *   *Nhu cầu:* Muốn làm chủ quy trình phát triển siêu tốc (Vibe Coding) để tăng x5 hiệu suất làm việc.
*   **Nhóm Sinh viên & Khác (Chiếm ~8%):**
    *   *Đặc điểm:* Học hỏi nhanh, thích khám phá các ứng dụng nghệ thuật, AI Storyboard.

### 2. Phân loại theo trình độ sử dụng AI (AI Usage Profile)
*   **Chủ yếu Chat & Copy-paste (Chiếm ~46%):** Chưa biết cách nạp ngữ cảnh (`@`), chưa biết quản lý cấu trúc file hay kiểm soát Agent. Cần hướng dẫn kỹ năng prompt "chịu lực" và quy trình 4 lớp.
*   **Đã áp dụng AI vào công việc (Chiếm ~81%):** Đã hiểu giá trị AI.
*   **Đã viết Skill/Workflow riêng lẻ (Chiếm ~39%):** Đã có tư duy hệ thống.

---

## 🌐 PHẦN 2: KIẾN TRÚC LUỒNG DỮ LIỆU (DATA PIPELINE ARCHITECTURE)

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

### 1. Kênh thu thập Lead (Data Ingest)
*   **Kênh chính:** Landing Page tạo nhanh từ **v0** hoặc **Lovable**, nhúng biểu mẫu đăng ký kết nối trực tiếp với API của Supabase.
*   **Kênh phụ:** Google Forms hoặc Tally Form (đối với lớp học quy mô nhỏ), sử dụng Make.com để đẩy dữ liệu về Supabase.

---

## 💾 PHẦN 3: THIẾT KẾ DATABASE SCHEMA (SUPABASE SQL SCRIPT)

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

---

## 📧 PHẦN 4: KỊCH BẢN EMAIL AUTOMATION CAMPAIGNS

Hệ thống email được chia thành 4 chặng chính nhằm đồng hành sát sao cùng trải nghiệm của học viên.

| Chiến dịch | Tên Email | Thời điểm gửi | Mục tiêu chính | Hành động kêu gọi (CTA) |
|---|---|---|---|---|
| **Chặng 1: Đăng ký** | Email #1: Xác nhận giữ slot | Ngay sau khi điền Form | Xác nhận thanh toán & Gửi tài liệu học | Làm Placement Test & Cài Cursor |
| **Chặng 2: Trước học** | Email #2: Hướng dẫn cài đặt | D-3 trước giờ học | Học viên chuẩn bị sẵn môi trường học | Tải và cài đặt Cursor IDE |
| | Email #3: Nhắc nhở buổi học | D-1 và trước 1 giờ | Nhắc lịch, tránh học viên quên | Tham gia Zoom / Đến lớp học |
| **Chặng 3: Sau học** | Email #4: Record & Bài tập | Sau buổi học 2 tiếng | Cung cấp tài liệu ôn tập và bài tập về nhà | Xem lại record & Làm bài Lab |
| **Chặng 4: Tốt nghiệp**| Email #5: Khảo sát & Certificate | Sau khóa học 1 ngày | Thu thập feedback & trao chứng nhận | Điền form đánh giá cuối khóa |

---

## ✍️ PHẦN 5: BẢN THẢO MẪU EMAIL CHI TIẾT (VIETNAMESE EMAIL TEMPLATES)

### EMAIL 1: XÁC NHẬN GIỮ SLOT THÀNH CÔNG (Gửi ngay lập tức)

*   **Tiêu đề:** 🚀 Xác nhận đăng ký thành công: Chào mừng bạn đến với Vibe Creators 101!
*   **Nội dung:**

> Chào **{full_name}**,
>
> Chúc mừng bạn đã đăng ký thành công khóa học **Vibe Creators 101: Build Your First AI App**. Chúng tôi rất vui mừng được đồng hành cùng bạn trên hành trình tự tay kiến tạo các sản phẩm số bằng AI.
>
> Dưới đây là thông tin lớp học của bạn:
> *   **Khóa học:** Vibe Creators 101 (Mã lớp: `{cohort_code}`)
> *   **Hình thức:** Học trực tuyến qua Zoom / Trực tiếp tại phòng Lab.
>
> **BƯỚC TIẾP THEO CẦN LÀM NGAY:**
> Để Giảng viên và Mentor hỗ trợ bạn tốt nhất, vui lòng dành ra **3 phút** hoàn thành bài Khảo sát năng lực đầu vào dưới đây. Bài khảo sát hoàn toàn không yêu cầu kiến thức lập trình!
>
> 👉 **[LÀM KHẢO SÁT ĐẦU VÀO TẠI ĐÂY]({link_placement_test})**
>
> Hẹn gặp bạn ở buổi học đầu tiên!
>
> Trân trọng,
> **Ban tổ chức Vibe Creators 101**

---

### EMAIL 2: HƯỚNG DẪN CÀI ĐẶT CÔNG CỤ (Gửi trước khai giảng 3 ngày - D-3)

*   **Tiêu đề:** 🛠️ Chuẩn bị hành trang trước giờ học: Cài đặt công cụ Vibe Coding
*   **Nội dung:**

> Chào **{full_name}**,
>
> Chỉ còn 3 ngày nữa, khóa học **Vibe Creators 101** sẽ chính thức bắt đầu. Để buổi học thực hành diễn ra trôi chảy nhất, bạn vui lòng dành ra 10 phút để cài đặt sẵn "vũ khí" cốt lõi của một Vibe Creator:
>
> 1.  **Tải và cài đặt Cursor IDE:**
>     *   Truy cập [cursor.com](https://cursor.com) để tải phiên bản phù hợp với hệ điều hành máy tính của bạn (Windows/Mac/Linux).
>     *   Cài đặt theo hướng dẫn mặc định.
> 2.  **Đọc trước Cẩm nang nhập môn:**
>     *   Hãy xem qua tài liệu **[Giáo trình nhập môn Vibe Coding]({link_beginner_lesson})** để làm quen với các khái niệm và phím tắt cơ bản.
>
> *Lưu ý: Nếu gặp bất kỳ khó khăn nào trong quá trình cài đặt, đừng ngần ngại nhắn tin vào nhóm Zalo lớp để được Mentor hỗ trợ 1-1.*
>
> Trân trọng,
> **Đội ngũ Mentor Vibe Creators 101**

---

### EMAIL 3: NHẮC LỊCH HỌC TRƯỚC GIỜ G (Gửi trước 1 ngày & nhắc lại trước 1 giờ)

*   **Tiêu đề:** ⏰ [Nhắc hẹn] Buổi {buoi_so} Vibe Creators 101 sẽ bắt đầu sau {thoi_gian_con_lai}!
*   **Nội dung:**

> Chào **{full_name}**,
>
> Buổi học **Buổi {buoi_so}: {ten_buoi_hoc}** sẽ chính thức diễn ra vào lúc **{gio_hoc}** hôm nay.
>
> **Thông tin phòng học:**
> *   👉 **Đường link Zoom tham gia:** [Tham gia lớp học ngay]({link_zoom})
> *   **Meeting ID:** `{meeting_id}` | **Passcode:** `{passcode}`
>
> **Chuẩn bị trước khi vào lớp:**
> *   Đảm bảo đường truyền Internet ổn định.
> *   Mở sẵn phần mềm **Cursor IDE** trên máy tính.
> *   Chuẩn bị nước uống và tinh thần sẵn sàng Vibe Code!
>
> Lớp học sẽ mở trước 10 phút để mọi người ổn định chỗ ngồi. Hẹn gặp bạn trong lớp!
>
> Trân trọng,
> **Ban tổ chức khóa học**

---

### EMAIL 4: GỬI RECORD & BÀI TẬP THỰC HÀNH (Gửi sau buổi học 2 tiếng)

*   **Tiêu đề:** 📹 Đã có Record Buổi {buoi_so} + Bài tập Lab thực hành
*   **Nội dung:**

> Chào **{full_name}**,
>
> Cảm ơn bạn đã tham gia buổi học rất năng lượng ngày hôm nay. Dưới đây là toàn bộ tài nguyên để bạn xem lại và thực hành tại nhà:
>
> 1.  **Video Record buổi học:**
>     *   👉 **[Xem video record Buổi {buoi_so}]({link_record})**
> 2.  **Slide bài giảng & Tài liệu:**
>     *   Tải slide học tập tại: [Link slide]({link_slide})
> 3.  **Thử thách thực hành (Lab Assignment):**
>     *   Nhiệm vụ của bạn là hoàn thành bài Lab tương ứng: **{ten_bai_lab}**.
>     *   Xem hướng dẫn chi tiết từng bước trong **[Cẩm nang học viên]({link_student_handbook})**.
>     *   Hạn chót nộp bài: Trước buổi học tiếp theo.
>
> Nếu bạn gặp lỗi code khi thực hành, hãy nhớ sử dụng tính năng **Discard Changes (Git)** hoặc hỏi AI sửa lỗi trước, nếu vẫn chưa được hãy post lỗi lên nhóm hỗ trợ nhé!
>
> Chúc bạn tạo ra những dòng code mượt mà!
>
> Trân trọng,
> **Đội ngũ giảng dạy Vibe Creators 101**

---

### EMAIL 5: ĐĂNG KÝ NHẬN TÀI LIỆU RECORD PHỤ (Dành cho Lead chưa mua khóa học)

*   **Tiêu đề:** 🎁 Tặng bạn tài liệu & Record mẫu khóa học Vibe Creators 101
*   **Nội dung:**

> Chào **{full_name}**,
>
> Cảm ơn bạn đã đăng ký nhận bộ tài nguyên tự học của khóa học **Vibe Creators 101**.
>
> Đúng như đã hứa, ban tổ chức gửi tặng bạn các tài liệu độc quyền từ Coachio Academy:
> 1.  **Cẩm nang Vibe Code chi tiết cùng Antigravity (PDF)**
> 2.  **Mẫu PRD chuẩn hóa** giúp bạn viết yêu cầu gửi AI nhanh chóng.
> 3.  **Link xem thử Record buổi học giới thiệu:** [Xem ngay tại đây]({link_free_record})
>
> **Bạn có biết?**
> Hơn 60% học viên tham gia khóa học này là các Business Analyst và Product Owner. Họ không biết code nhưng chỉ sau 3 buổi thực chiến đã tự build được Landing Page kết nối Database Supabase chạy thực tế.
>
> Nếu bạn muốn chuyển đổi từ việc chỉ "chat hỏi đáp thông thường" sang "chỉ đạo AI tự động xây dựng sản phẩm", hãy tham khảo lịch khai giảng khóa tiếp theo của chúng tôi tại đây:
> 👉 **[Xem thông tin khóa học & Đăng ký ưu đãi sớm]({link_course_info})**
>
> Chúc bạn có nhiều trải nghiệm thú vị cùng AI!
>
> Trân trọng,
> **Coachio Academy Team**

---

## 🛠️ PHẦN 6: GIẢI PHÁP TỰ ĐỘNG HÓA GIÁ RẺ & KHÔNG CHI PHÍ

Để tối ưu chi phí vận hành cho các lớp học quy mô vừa và nhỏ (hoặc dự án thử nghiệm), bạn có thể lựa chọn hai giải pháp thay thế hoàn toàn miễn phí dưới đây:

### PHƯƠNG ÁN A: GOOGLE SHEETS & GOOGLE APPS SCRIPT (Khuyên dùng - 0đ)

Giải pháp này sử dụng **Google Sheet** làm database hiển thị trực quan và **Google Apps Script** làm backend xử lý webhook gửi email qua Gmail cá nhân/doanh nghiệp của bạn.

#### 1. Các bước thiết lập trên Google Sheets:
1. Tạo một trang tính mới đặt tên là `Vibe_Creators_Leads`.
2. Tạo sheet đầu tiên đặt tên là `Leads` với các cột tiêu đề tại hàng 1:
   - `Timestamp` | `Full Name` | `Email` | `Phone` | `Occupation` | `AI Experience` | `Paid AI` | `Goal` | `Status` | `Cohort Code`
3. Nhấp chọn **Extensions** (Tiện ích mở rộng) -> **Apps Script**.
4. Xóa hết code mặc định và dán đoạn mã dưới đây vào:

```javascript
// ==================== CẤU HÌNH THÔNG TIN CHUNG ====================
const SENDER_NAME = "Vibe Creators 101 - Coachio Academy";
const PLACEMENT_TEST_URL = "https://your-placement-test-url.com"; // Thay bằng link form khảo sát
const BEGINNER_LESSON_URL = "https://your-beginner-lesson-url.com"; // Thay bằng link tài liệu

/**
 * Endpoint nhận dữ liệu từ Landing Page qua POST Request
 * Bạn deploy Apps Script dưới dạng Web App để lấy URL Webhook
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Leads");
    
    // Ghi thông tin học viên vào hàng tiếp theo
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
      data.cohortCode || "VC101_K1"
    ];
    sheet.appendRow(rowData);
    
    // Tự động gửi Email chào mừng và mời làm khảo sát đầu vào (Email #1)
    sendWelcomeEmail(data.email, data.fullName, data.cohortCode || "VC101_K1");
    
    return ContentService.createTextOutput(JSON.stringify({ status: "success", message: "Ghi nhận thành công!" }))
                         .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
                         .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Hàm gửi Email chào mừng & Khảo sát đầu vào
 */
function sendWelcomeEmail(toEmail, fullName, cohortCode) {
  const subject = "🚀 Xác nhận đăng ký thành công: Chào mừng bạn đến với Vibe Creators 101!";
  
  const htmlBody = `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 25px; border: 1px solid #e0e0e0; border-radius: 8px; background-color: #ffffff;">
      <h2 style="color: #1b5e20; border-bottom: 2px solid #81c784; padding-bottom: 10px; margin-top: 0;">Chào ${fullName},</h2>
      <p>Chúc mừng bạn đã đăng ký thành công khóa học <strong>Vibe Creators 101: Build Your First AI App</strong>. Chúng tôi rất hào hứng được đồng hành cùng bạn để biến các ý tưởng thành ứng dụng thực tế!</p>
      
      <div style="background-color: #f1f8e9; padding: 15px; border-left: 4px solid #81c784; margin: 20px 0; border-radius: 4px;">
        <p style="margin: 0; font-weight: bold; color: #33691e;">Thông tin lớp học:</p>
        <ul style="margin: 5px 0 0 0; padding-left: 20px; color: #558b2f;">
          <li><strong>Khóa học:</strong> Vibe Creators 101 (Mã lớp: ${cohortCode})</li>
          <li><strong>Hình thức:</strong> Học trực tuyến qua Zoom / Trực tiếp tại phòng Lab</li>
        </ul>
      </div>
      
      <p><strong>BƯỚC TIẾP THEO CẦN LÀM NGAY:</strong></p>
      <p>Để Giảng viên và Mentor hiểu rõ nhu cầu và hỗ trợ tốt nhất, vui lòng hoàn thành bài Khảo sát năng lực đầu vào ngắn dưới đây (không yêu cầu kiến thức lập trình):</p>
      
      <p style="text-align: center; margin: 30px 0;">
        <a href="${PLACEMENT_TEST_URL}" style="background-color: #2e7d32; color: #ffffff; padding: 12px 25px; text-decoration: none; font-weight: bold; border-radius: 4px; display: inline-block; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">LÀM KHẢO SÁT ĐẦU VÀO TẠI ĐÂY</a>
      </p>
      
      <p>Hẹn gặp bạn trong buổi học đầu tiên!</p>
      <hr style="border: 0; border-top: 1px solid #e0e0e0; margin: 20px 0;" />
      <p style="font-size: 0.85em; color: #777;">Thân ái,<br><strong>Ban tổ chức Vibe Creators 101 & Coachio Academy</strong></p>
    </div>
  `;
  
  GmailApp.sendEmail(toEmail, subject, "", {
    name: SENDER_NAME,
    htmlBody: htmlBody
  });
}

/**
 * Hàm kiểm tra và gửi email nhắc nhở theo thời gian (Trigger hằng ngày)
 * Dành cho các chiến dịch D-3 (Cài đặt) và D-1 (Nhắc lịch)
 */
function sendScheduledReminders() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Leads");
  const range = sheet.getDataRange();
  const values = range.getValues();
  
  // Giả định ngày bắt đầu khóa học là ngày 10 tháng 6 năm 2026
  const classStartDate = new Date("2026-06-10T19:30:00+07:00");
  const today = new Date();
  
  // Tính số ngày còn lại đến khóa học
  const timeDiff = classStartDate.getTime() - today.getTime();
  const diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24));
  
  if (diffDays === 3) {
    // Gửi Email #2 (Hướng dẫn cài đặt công cụ)
    for (let i = 1; i < values.length; i++) {
      const email = values[i][2];
      const fullName = values[i][1];
      sendD3SetupEmail(email, fullName);
    }
  } else if (diffDays === 1) {
    // Gửi Email #3 (Nhắc lịch học)
    for (let i = 1; i < values.length; i++) {
      const email = values[i][2];
      const fullName = values[i][1];
      sendD1ReminderEmail(email, fullName);
    }
  }
}

function sendD3SetupEmail(toEmail, fullName) {
  const subject = "🛠️ Chuẩn bị hành trang trước giờ học: Cài đặt công cụ Vibe Coding";
  const htmlBody = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h3>Chào ${fullName},</h3>
      <p>Chỉ còn 3 ngày nữa là khóa học sẽ bắt đầu. Hãy chuẩn bị môi trường học bằng cách cài đặt công cụ:</p>
      <ol>
        <li>Tải và cài đặt <strong>Cursor IDE</strong> tại: <a href="https://cursor.com">cursor.com</a></li>
        <li>Đọc trước tài liệu nhập môn: <a href="${BEGINNER_LESSON_URL}">Xem giáo trình nhập môn tại đây</a></li>
      </ol>
      <p>Chúc bạn chuẩn bị thật tốt!</p>
    </div>
  `;
  GmailApp.sendEmail(toEmail, subject, "", { name: SENDER_NAME, htmlBody: htmlBody });
}

function sendD1ReminderEmail(toEmail, fullName) {
  const subject = "⏰ [Nhắc hẹn] Khóa học Vibe Creators 101 sẽ khai giảng vào ngày mai!";
  const htmlBody = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h3>Chào ${fullName},</h3>
      <p>Lớp học của chúng ta sẽ khai giảng vào lúc 19:30 ngày mai. Mọi thông tin Zoom link đã được cập nhật.</p>
      <p>Hãy sẵn sàng máy tính đã cài đặt Cursor nhé.</p>
    </div>
  `;
  GmailApp.sendEmail(toEmail, subject, "", { name: SENDER_NAME, htmlBody: htmlBody });
}
```

#### 2. Kích hoạt Webhook từ Apps Script:
1. Nhấp chọn **Deploy** (Triển khai) -> **New deployment** (Triển khai mới).
2. Chọn loại cấu hình là **Web app** (Ứng dụng web).
3. Đặt quyền truy cập:
   - **Execute as:** `Me (email của bạn)`
   - **Who has access:** `Anyone` (để cho phép form đăng ký gửi HTTP POST ẩn danh từ ngoài internet vào).
4. Lưu và sao chép **Web app URL**. Đây chính là đường dẫn Endpoint để nhận dữ liệu từ Landing Page của bạn.

---

### PHƯƠNG ÁN B: TỰ ĐỘNG HÓA VỚI N8N (Open Source Node-based Workflow)

**n8n** là một giải pháp thay thế mã nguồn mở tuyệt vời cho Zapier/Make.com, cho phép bạn tự lưu trữ (self-host trên Docker) hoàn toàn miễn phí mà không lo giới hạn số lượng tác vụ (executions).

#### 1. Luồng thiết kế trong n8n (Workflow Steps):
```
[Webhook Node] ➔ [Google Sheets Node] ➔ [Gmail Node / Resend Node]
```
- **Node 1: Webhook (HTTP Trigger):** Nhận POST Request chứa Payload dạng JSON từ Landing Page.
- **Node 2: Google Sheets (Append Row):** Liên kết với tài khoản Google Drive để tự động ghi đè dữ liệu nhân khẩu học vừa nhận được vào Google Sheet.
- **Node 3: Conditional (Phân loại):** Kiểm tra xem học viên thuộc lớp nào và lựa chọn template phù hợp.
- **Node 4: Gmail/Resend Node (Send Email):** Gửi email tức thì thông qua tích hợp OAuth2 của Google hoặc API Resend miễn phí (3,000 email/tháng).

#### 2. Cách thiết lập Trình nhắc nhở D-3, D-1 trong n8n:
- Bạn chỉ cần thêm một nhánh workflow bắt đầu bằng Node **Cron (Schedule Trigger)** để chạy kiểm tra định kỳ mỗi ngày lúc 8:00 sáng.
- Node **Google Sheets (Read Rows)** đọc danh sách học viên hiện tại.
- Node **Date & Time (Compare)** so sánh khoảng cách ngày để lọc ra những học viên cần gửi và thực thi hành động gửi email qua Gmail.

