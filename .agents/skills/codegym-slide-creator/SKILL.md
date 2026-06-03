---
name: codegym-slide-creator
description: Guides the creation of highly-aesthetic, light-mode, interactive web presentation slides (HTML files) using Reveal.js for CodeGym curriculum lessons. Use when the user requests generating slide presentations, deck views, or visualize lessons in HTML with CodeGym branding.
---

# CodeGym Slide Creator Skill (Reveal.js Version)

This skill guides the creation of beautiful, interactive, single-page HTML slides based on **Reveal.js** for teaching CodeGym lessons. It ensures a consistent brand identity (light mode, specific primary/accent colors, top header brand gradient, CodeGym logo) while promoting rich interactive widgets like code viewers, live diagram steppers, and interactive mini-quizzes using Reveal.js structure and plugins.

## Core Visual Specifications

When creating slides, follow these design standards:
- **Slide Framework**: Always use **Reveal.js** (loaded from the standard CDN).
- **Theme**: Pure light mode theme with white/slate-gray background (`#f8fafc` to `#eef2f6`).
- **Typography**: Primary font must be `Be Vietnam Pro` (to support Vietnamese diacritics perfectly) and code snippets must use `Fira Code`.
- **Top Brand Line Gradient**: `linear-gradient(90deg, #ff8a00 0, #ff8a00 34%, #6366f1 64%, #6366f1 100%)`.
- **Primary Color**: `#272882` (Deep Blue) - used for headings, active buttons, borders.
- **Accent Color**: `#f15a29` (Orange) - used for icons, warnings, and highlighting.
- **Logo URL**: `https://codegym.vn/wp-content/uploads/2026/03/CodeGym-Logo.webp` (placed in the fixed top header).

## Reusable Asset Template

The base template HTML file is stored in:
`[codegym-slide-template.html](assets/codegym-slide-template.html)`

Always read this template first and use it as the structural foundation.

## Step-by-Step Slide Creation Workflow

### 1. Analyze Source Material
Read the target lesson's files (e.g., `README.md`, PDFs, or slide notes) to gather:
- The presentation title (e.g., "Spring Data JPA" or "Spring MVC Validation").
- Key learning objectives and structural flow.
- Code snippets to showcase.
- Common student misconceptions (great for quiz questions).

### 2. Design the Slide Structure (8-10 slides max)
- **Slide 1: Cover** - Large title, clean subtitle.
- **Slide 2: Đặt Vấn Đề (Problem/Context)** - Comparison cards detailing why this topic is useful.
- **Slide 3-6: Core Concepts** - Visual cards, comparison tables, code containers.
- **Slide 7: Interactive Widget** - Include an interactive tool built with HTML/JS (e.g., an annotation validator, a parameter converter tester, or a flow diagram stepper).
- **Slide 8: Mini-Quiz** - 3 multiple-choice questions with instant scoring, feedback, and explanation.

### 3. Generate Slide Content
Substitute the placeholders in `assets/codegym-slide-template.html`:
- `{{presentation_title}}`: Document title.
- `{{presentation_topic}}`: Curriculums topic name (e.g., "Bài 8: Validation").
- `{{slides_placeholder}}`: Slide HTML blocks using standard Reveal.js `<section>` tags.
- **Additional Scripts**: Inject custom JS scripts for your interactive tools and the quiz logic right above the closing `</script>` tag.

### 4. Inject Speaker Notes (Ghi Chú Giảng Viên)
To support dual-screen Presenter Mode natively in Reveal.js, **every** slide `<section>` should contain an `<aside class="notes">` block at the bottom containing details, talking points, or code copy-paste snippets for the instructor.
Example:
```html
<section id="slide-N">
    <h2>Tiêu đề slide</h2>
    <!-- ... Nội dung chính hiển thị trên slide ... -->
    
    <!-- Ghi chú cho giảng viên đọc khi nhấn phím 's' trên bàn phím -->
    <aside class="notes">
        <h3>📌 Điểm cốt lõi cần giải thích:</h3>
        <ul>
            <li>Giải thích ý 1...</li>
            <li>Nhấn mạnh phần 2...</li>
        </ul>
    </aside>
</section>
```
Reveal.js will automatically open this content in a separate window when the presenter presses the 's' key.

## Slide Component Patterns

### Pattern A: Two-Column Layout with Code Viewer
Use when explaining code:
```html
<section id="slide-X">
    <h2>Tiêu đề slide</h2>
    <div class="split-screen">
        <div class="glass-panel">
            <h3>🔍 Chi tiết</h3>
            <p>Giải thích logic ở đây...</p>
        </div>
        <div class="code-container">
            <div class="code-header">
                <div class="window-dots">
                    <span class="dot red"></span>
                    <span class="dot yellow"></span>
                    <span class="dot green"></span>
                </div>
                <span class="code-lang">Class.java</span>
            </div>
            <pre><code class="language-java" data-trim data-line-numbers>
@Annotation
public class Main {
    // Code ở đây
}
            </code></pre>
        </div>
    </div>
</section>
```

### Pattern B: Interactive Mini-Quiz
Use for slide recap:
```html
<section id="slide-Y">
    <h2>Kiểm tra kiến thức nhanh</h2>
    <div class="quiz-container">
        <p id="quiz-question" style="font-size: 0.8em; font-weight: 700; margin-bottom: 12px; color: var(--color-primary);">
            Câu hỏi...
        </p>
        <div class="quiz-option" onclick="checkAnswer(0, this)">Option A</div>
        <div class="quiz-option" onclick="checkAnswer(1, this)">Option B</div>
        <div class="quiz-feedback" id="quiz-feedback"></div>
    </div>
</section>
```

Always double-check that the generated HTML file works independently offline and the syntax highlighter uses the monokai theme for maximum readability.
