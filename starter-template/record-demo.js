import { chromium } from 'playwright';
import { spawn } from 'child_process';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cấu hình
const PORT = 5173;
const APP_URL = `http://localhost:${PORT}`;
const VIDEO_DIR = path.join(__dirname, 'videos');

// Đảm bảo thư mục videos tồn tại
if (!fs.existsSync(VIDEO_DIR)) {
  fs.mkdirSync(VIDEO_DIR, { recursive: true });
}

// Kiểm tra xem port đã chạy chưa
function checkPort(port) {
  return new Promise((resolve) => {
    const client = http.get(`http://localhost:${port}`, (res) => {
      resolve(true);
      res.resume();
    }).on('error', () => {
      resolve(false);
    });
  });
}

// Chờ server sẵn sàng
function waitServerReady(port, timeoutMs = 15000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const interval = setInterval(async () => {
      const isReady = await checkPort(port);
      if (isReady) {
        clearInterval(interval);
        resolve(true);
      } else if (Date.now() - start > timeoutMs) {
        clearInterval(interval);
        reject(new Error('Server did not start in time.'));
      }
    }, 500);
  });
}

async function run() {
  let devServerProcess = null;

  try {
    // 1. Kiểm tra và khởi chạy dev server nếu chưa chạy
    const isAlreadyRunning = await checkPort(PORT);
    if (!isAlreadyRunning) {
      console.log('🚀 Đang khởi chạy Vite dev server...');
      devServerProcess = spawn('npm', ['run', 'dev'], {
        cwd: __dirname,
        stdio: 'inherit',
        shell: true,
      });

      // Tránh để tiến trình mồ côi nếu tắt script nửa chừng
      process.on('exit', () => {
        if (devServerProcess) devServerProcess.kill();
      });
    } else {
      console.log('⚡ Vite dev server đã chạy sẵn.');
    }

    console.log('⏳ Chờ ứng dụng LingoCard sẵn sàng...');
    await waitServerReady(PORT);
    console.log('✅ Ứng dụng đã sẵn sàng. Bắt đầu mở trình duyệt và quay phim...');

    // 2. Khởi chạy Playwright Chromium
    const browser = await chromium.launch({
      headless: false, // Để hiển thị trình duyệt trực quan khi chạy
      args: ['--start-maximized'],
    });

    // Cấu hình ghi video
    const context = await browser.newContext({
      viewport: { width: 1280, height: 720 },
      recordVideo: {
        dir: VIDEO_DIR,
        size: { width: 1280, height: 720 },
      },
    });

    const page = await context.newPage();

    // 3. Thực hiện kịch bản thao tác
    console.log('➡️ Điều hướng tới LingoCard...');
    await page.goto(APP_URL);
    await page.waitForTimeout(2000); // Xem giao diện ban đầu

    // 4. Nhập từ mới
    console.log('✏️ Nhập từ mới: "AI Agent"...');
    await page.fill('#english', 'AI Agent');
    await page.waitForTimeout(1000);
    await page.fill('#vietnamese', 'Tác nhân AI tự động thực hiện nhiệm vụ');
    await page.waitForTimeout(1000);

    // Click thêm thẻ
    console.log('➕ Bấm Thêm vào bộ nhớ...');
    await page.click('button.btn-submit');
    await page.waitForTimeout(2000);

    // 5. Thao tác lật thẻ mới thêm
    console.log('🔄 Click lật thẻ "AI Agent"...');
    // Thẻ mới thêm sẽ nằm ở vị trí đầu tiên trong danh sách (.card-container)
    const firstCard = page.locator('.card-container').first();
    await firstCard.click();
    await page.waitForTimeout(2500);

    console.log('🔄 Click lật lại mặt trước...');
    await firstCard.click();
    await page.waitForTimeout(2000);

    // 6. Đánh dấu đã thuộc
    console.log('⭐ Đánh dấu thẻ là "Đã thuộc"...');
    // Click vào nút trạng thái của thẻ đầu tiên
    const starBtn = firstCard.locator('.btn-star').first();
    await starBtn.click();
    await page.waitForTimeout(2000);

    // 7. Test các bộ lọc trên sidebar
    console.log('🔍 Click lọc "Đã thuộc"...');
    await page.click('button.btn-filter:has-text("Đã thuộc")');
    await page.waitForTimeout(2500);

    console.log('🔍 Click lọc "Chưa thuộc"...');
    await page.click('button.btn-filter:has-text("Chưa thuộc")');
    await page.waitForTimeout(2500);

    console.log('🔍 Click lọc "Tất cả"...');
    await page.click('button.btn-filter:has-text("Tất cả")');
    await page.waitForTimeout(2000);

    // 8. Thao tác thêm thẻ khác để sinh động
    console.log('🔄 Thao tác lật thẻ mặc định "Vibe Coding"...');
    const cards = page.locator('.card-container');
    const count = await cards.count();
    if (count > 1) {
      const secondCard = cards.nth(1); // Thẻ "Vibe Coding"
      await secondCard.scrollIntoViewIfNeeded();
      await secondCard.click();
      await page.waitForTimeout(2500);
      await secondCard.click();
    }
    
    await page.waitForTimeout(3000); // Chờ thêm chút để đủ thời lượng ~30s

    // Đóng trình duyệt
    console.log('💾 Đang lưu video...');
    await context.close();
    await browser.close();

    // Lấy thông tin file video vừa quay
    const videoFile = await page.video()?.path();
    if (videoFile) {
      const destName = `lingocard_demo_${Date.now()}.webm`;
      const destPath = path.join(VIDEO_DIR, destName);
      fs.renameSync(videoFile, destPath);
      console.log(`\n🎉 THÀNH CÔNG! Video demo đã được quay và lưu tại:`);
      console.log(`📂 ${destPath}`);
    } else {
      console.log('⚠️ Không tìm thấy file video được tạo.');
    }

  } catch (error) {
    console.error('❌ Lỗi xảy ra:', error);
  } finally {
    if (devServerProcess) {
      console.log('🛑 Đang đóng Vite dev server...');
      devServerProcess.kill();
    }
    process.exit();
  }
}

run();
