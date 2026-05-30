# Vibe Coding Examples

Tài liệu này cung cấp 10 ví dụ thực tế về cách áp dụng Vibe Coding để giải quyết các tác vụ phổ biến, giúp AI Agent hiểu rõ cách thức tương tác và kết quả kỳ vọng.

---

### Ví dụ 1: Khởi tạo dự án mới (Project Bootstrapping)
* **Input**: `"Tôi muốn tạo một dự án React + Vite để làm app quản lý chi tiêu cá nhân."`
* **Expected Output**:
  1. Agent đề xuất chạy lệnh khởi tạo không tương tác: `npm create vite@latest ./ -- --template react-ts`.
  2. Tạo cấu trúc thư mục sạch sẽ.
  3. Tạo file `CLAUDE.md` ghi nhận cấu trúc thư mục vừa tạo và các lệnh build/dev.
* **Edge Cases**: Thư mục hiện tại không rỗng $\rightarrow$ Cảnh báo người dùng trước khi ghi đè hoặc đề xuất tạo thư mục con.

---

### Ví dụ 2: Viết file CLAUDE.md cho dự án có sẵn
* **Input**: `"Hãy tạo CLAUDE.md để các phiên làm việc sau AI hiểu được dự án của tôi."`
* **Expected Output**:
  * Agent quét file `package.json` hoặc cấu trúc file của dự án để tự phát hiện:
    * Lệnh dev, build, test.
    * Quy ước viết code (TypeScript, ESLint, Prettier).
    * Cấu trúc thư mục chính.
  * Sinh ra file `CLAUDE.md` chuẩn hóa.
* **Edge Cases**: Dự án có nhiều sub-projects (monorepo) $\rightarrow$ Định nghĩa rõ các lệnh cho từng folder con trong `CLAUDE.md`.

---

### Ví dụ 3: Thêm tính năng bộ lọc (Filter Component) vào trang danh sách
* **Input**: `"Thêm bộ lọc theo danh mục (category) vào trang sản phẩm. Dữ liệu danh mục lấy từ API `/api/categories`."`
* **Expected Output**:
  * **Plan**: Đề xuất sửa file `ProductList.tsx` và tạo component mới `CategoryFilter.tsx`.
  * **Code**: Chỉ viết thêm component bộ lọc và tích hợp vào component danh sách, không sửa đổi logic fetch sản phẩm có sẵn.
* **Edge Cases**: API trả về dữ liệu rỗng hoặc lỗi $\rightarrow$ Component phải hiển thị trạng thái fallback (không bị crash giao diện).

---

### Ví dụ 4: Sửa lỗi hiển thị hình ảnh tải chậm (LCP Optimization)
* **Input**: `"Banner trang chủ tải rất lâu, hãy tối ưu nó."`
* **Expected Output**:
  * Agent tìm file banner, đề xuất chuyển sang định dạng WebP/AVIF.
  * Thêm thuộc tính `fetchpriority="high"` và `loading="eager"`.
  * Đặt kích thước ảnh cố định để tránh hiện tượng xê dịch bố cục (CLS).
* **Edge Cases**: Trình duyệt cũ không hỗ trợ WebP $\rightarrow$ Dùng thẻ `<picture>` kèm fallback định dạng PNG/JPG.

---

### Ví dụ 5: Refactor Component quá dài thành các Component nhỏ
* **Input**: `"Hãy chia nhỏ file Dashboard.tsx này ra cho dễ đọc."`
* **Expected Output**:
  * **Plan**: Tách các phần như `Sidebar`, `Header`, `StatsCard`, `RecentActivities` ra các file component riêng trong thư mục `components/dashboard/`.
  * **Code**: Thực hiện di chuyển code logic, export/import chính xác mà không làm thay đổi hành vi hoạt động của Dashboard.
* **Edge Cases**: Các component con chia sẻ state chung phức tạp $\rightarrow$ Đề xuất nâng state lên component cha hoặc sử dụng React Context/Zustand thay vì truyền prop quá sâu.

---

### Ví dụ 6: Sửa lỗi logic tính toán tiền tệ (API / Logic Bug)
* **Input**: `"Tổng tiền hiển thị ở giỏ hàng bị lệch vài đồng so với thực tế khi áp mã giảm giá."`
* **Expected Output**:
  * Agent tìm hàm tính toán, phát hiện lỗi làm tròn số thập phân (lỗi `0.1 + 0.2 !== 0.3` trong JS).
  * Sửa lỗi bằng cách nhân lên 100 để tính toán số nguyên rồi chia lại cho 100, hoặc dùng thư viện chuyên dụng như `big.js`.
* **Edge Cases**: Số lượng sản phẩm quá lớn dẫn đến tràn số $\rightarrow$ Kiểm tra giới hạn `Number.MAX_SAFE_INTEGER`.

---

### Ví dụ 7: Tích hợp thư viện vẽ biểu đồ an toàn
* **Input**: `"Tôi muốn thêm biểu đồ cột hiển thị chi tiêu hàng tháng vào trang thống kê."`
* **Expected Output**:
  * Agent đề xuất cài đặt thư viện nhẹ và phổ biến như `recharts` hoặc `chart.js` thông qua npm.
  * Viết một file wrapper component riêng để chứa logic biểu đồ, sau đó mới import vào trang thống kê.
* **Edge Cases**: Thư viện mới bị xung đột phiên bản React $\rightarrow$ Đề xuất giải pháp cài đặt phù hợp (ví dụ dùng flag `--legacy-peer-deps`) hoặc chọn thư viện thay thế.

---

### Ví dụ 8: Viết Unit Test cho một hàm Telex Utility
* **Input**: `"Viết các bản test cho hàm convertTelex trong file src/utils/telex.ts."`
* **Expected Output**:
  * Agent tạo file `telex.test.ts` sử dụng Vitest hoặc Jest.
  * Viết đầy đủ test cases cho: Nguyên âm đơn, nguyên âm ghép, dấu thanh, ký tự đặc biệt, và chuỗi trống.
* **Edge Cases**: Người dùng gõ Telex sai cấu trúc $\rightarrow$ Hàm tiện ích phải xử lý êm đẹp và test case cần bao phủ trường hợp này.

---

### Ví dụ 9: Xử lý khi AI đi vào vòng lặp sửa lỗi (Fix Loop Recovery)
* **Input**: `"Nó vẫn lỗi cũ, hãy sửa lại xem nào!"`
* **Expected Output**:
  * Agent nhận ra vòng lặp lỗi.
  * Đề xuất dừng lại: `"Tôi nhận thấy chúng ta đang gặp vòng lặp lỗi. Hãy để tôi rollback các file đã sửa về trạng thái gần nhất bằng Git, sau đó chúng ta sẽ phân tích lại nguyên nhân gốc rễ bằng Ask Mode."`
  * Thực hiện rollback và trình bày phân tích lỗi rõ ràng.
* **Edge Cases**: Người dùng chưa commit code trước đó $\rightarrow$ Agent đề xuất lưu tạm các thay đổi vào stash (`git stash`) để tránh mất code của người dùng.

---

### Ví dụ 10: Thêm tính năng lưu dữ liệu tạm thời bằng State (Không dùng LocalStorage)
* **Input**: `"Tôi muốn lưu lại các bộ lọc đã chọn để khi chuyển qua lại giữa các tab không bị mất."`
* **Expected Output**:
  * Theo nguyên tắc của khóa học Vibe Coding 101, không tự ý dùng `LocalStorage` trừ khi được cam kết. Agent đề xuất sử dụng React Context hoặc nâng State lên component cha để giữ dữ liệu trong bộ nhớ (In-memory State).
  * Code triển khai React Context sạch sẽ và gọn gàng.
* **Edge Cases**: Ứng dụng bị reload trang hoàn toàn $\rightarrow$ Cảnh báo trước cho người dùng rằng dữ liệu trong bộ nhớ sẽ bị reset khi reload trang, và giải thích vì sao chọn cách này thay vì LocalStorage để tránh làm phức tạp hóa bài học.
