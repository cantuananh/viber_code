import { useState } from 'react'
import { Sparkles, Terminal, CheckCircle2 } from 'lucide-react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app-container fade-in">
      <div className="glass-card">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ 
            background: 'rgba(99, 102, 241, 0.15)', 
            padding: '0.75rem', 
            borderRadius: '50%',
            color: '#818cf8',
            display: 'inline-flex'
          }}>
            <Sparkles size={32} />
          </div>
        </div>

        <h1>Vibe Coding 101</h1>
        <p className="subtitle">Mẫu dự án React + Vite sẵn sàng đồng hành cùng AI</p>

        <div style={{ margin: '2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.03)', 
            border: '1px solid rgba(255, 255, 255, 0.05)', 
            borderRadius: '16px',
            padding: '1.25rem',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.75rem'
          }}>
            <CheckCircle2 size={20} style={{ color: '#10b981', flexShrink: 0, marginTop: '0.15rem' }} />
            <div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#f1f5f9', marginBottom: '0.25rem' }}>Môi trường Sẵn sàng</h3>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Dự án đã cấu hình đầy đủ CSS Reset, Phông chữ Outfit và hệ thống Glassmorphism.</p>
            </div>
          </div>

          <div style={{ 
            background: 'rgba(255, 255, 255, 0.03)', 
            border: '1px solid rgba(255, 255, 255, 0.05)', 
            borderRadius: '16px',
            padding: '1.25rem',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.75rem'
          }}>
            <Terminal size={20} style={{ color: '#6366f1', flexShrink: 0, marginTop: '0.15rem' }} />
            <div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#f1f5f9', marginBottom: '0.25rem' }}>Cấu hình AI</h3>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>File CLAUDE.md và .cursorrules đã thiết lập sẵn chỉ dẫn để Cursor hoạt động tối ưu.</p>
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '0.75rem' }}>
            Bấm nút bên dưới để kiểm tra tương tác State:
          </p>
          <button onClick={() => setCount(count + 1)}>
            Lượt Click: {count}
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
