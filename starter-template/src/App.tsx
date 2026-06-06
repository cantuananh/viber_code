import { useState } from 'react';

// Định nghĩa kiểu dữ liệu cho mỗi Thẻ Flashcard
interface Flashcard {
  id: string;
  english: string;
  vietnamese: string;
  learned: boolean;
  flipped: boolean; // Trạng thái lật mặt trước/mặt sau
}

// Danh sách từ vựng mặc định ban đầu
const DEFAULT_CARDS: Flashcard[] = [
  {
    id: '1',
    english: 'Vibe Coding',
    vietnamese: 'Lập trình bằng AI (Con người điều phối, AI viết code)',
    learned: false,
    flipped: false,
  },
  {
    id: '2',
    english: 'Orchestrator',
    vietnamese: 'Kiến trúc sư / Người điều phối dự án',
    learned: false,
    flipped: false,
  },
  {
    id: '3',
    english: 'In-memory state',
    vietnamese: 'Trạng thái lưu trữ trong bộ nhớ tạm thời (mất khi reload)',
    learned: false,
    flipped: false,
  },
  {
    id: '4',
    english: 'Rollback',
    vietnamese: 'Khôi phục mã nguồn về phiên bản ổn định gần nhất',
    learned: false,
    flipped: false,
  },
  {
    id: '5',
    english: 'Context Tag',
    vietnamese: 'Thẻ ngữ cảnh (@) giúp nạp file/folder chính xác cho AI',
    learned: false,
    flipped: false,
  },
];

export default function App() {
  // Quản lý danh sách các flashcards
  const [cards, setCards] = useState<Flashcard[]>(DEFAULT_CARDS);
  
  // Quản lý bộ lọc: 'all' (Tất cả), 'unlearned' (Chưa thuộc), 'learned' (Đã thuộc)
  const [filter, setFilter] = useState<'all' | 'unlearned' | 'learned'>('all');

  // Quản lý form nhập từ mới
  const [newEnglish, setNewEnglish] = useState('');
  const [newVietnamese, setNewVietnamese] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Hàm lật thẻ (thay đổi trạng thái flipped của thẻ có id tương ứng)
  const handleFlipCard = (id: string) => {
    setCards(prevCards =>
      prevCards.map(card =>
        card.id === id ? { ...card, flipped: !card.flipped } : card
      )
    );
  };

  // Hàm thêm thẻ từ vựng mới
  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();

    // Kiểm tra tính hợp lệ của dữ liệu nhập vào (Validation)
    if (!newEnglish.trim() || !newVietnamese.trim()) {
      setErrorMsg('Vui lòng điền đầy đủ cả Từ tiếng Anh và Nghĩa tiếng Việt!');
      return;
    }

    const newCard: Flashcard = {
      id: Date.now().toString(), // Tạo ID ngẫu nhiên bằng timestamp
      english: newEnglish.trim(),
      vietnamese: newVietnamese.trim(),
      learned: false,
      flipped: false,
    };

    setCards(prevCards => [newCard, ...prevCards]);
    setNewEnglish('');
    setNewVietnamese('');
    setErrorMsg('');
  };

  // Hàm xóa một thẻ
  const handleDeleteCard = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Ngăn sự kiện click lan ra ngoài làm lật thẻ
    setCards(prevCards => prevCards.filter(card => card.id !== id));
  };

  // Hàm chuyển đổi trạng thái đã thuộc / chưa thuộc
  const handleToggleLearned = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Ngăn sự kiện click làm lật thẻ
    setCards(prevCards =>
      prevCards.map(card =>
        card.id === id ? { ...card, learned: !card.learned } : card
      )
    );
  };

  // Hàm thiết lập lại danh sách về mặc định ban đầu
  const handleResetDefault = () => {
    if (window.confirm('Bạn có chắc muốn khôi phục danh sách từ vựng về mặc định ban đầu?')) {
      setCards(DEFAULT_CARDS);
      setFilter('all');
      setErrorMsg('');
    }
  };

  // Lọc danh sách thẻ dựa trên bộ lọc đã chọn
  const filteredCards = cards.filter(card => {
    if (filter === 'learned') return card.learned;
    if (filter === 'unlearned') return !card.learned;
    return true;
  });

  return (
    <div className="app-container">
      {/* Khung tiêu đề */}
      <header className="app-header">
        <div className="logo-section">
          <span className="logo-badge">📚</span>
          <h1>LingoCard</h1>
          <span className="ai-badge">⚡ AI Co-Pilot</span>
        </div>
        <p className="app-subtitle">Cẩm nang học từ vựng Vibe Coding của riêng bạn</p>
        <button className="btn-reset" onClick={handleResetDefault}>
          🔄 Khôi phục mặc định
        </button>
      </header>

      <div className="main-content">
        {/* Cột trái: Form thêm từ mới & Bộ lọc */}
        <aside className="control-panel glass-card">
          <section className="form-section">
            <h2>Thêm từ vựng mới</h2>
            <form onSubmit={handleAddCard} className="card-form">
              <div className="input-group">
                <label htmlFor="english">Từ tiếng Anh</label>
                <input
                  type="text"
                  id="english"
                  placeholder="Ví dụ: Prompting"
                  value={newEnglish}
                  onChange={e => setNewEnglish(e.target.value)}
                />
              </div>

              <div className="input-group">
                <label htmlFor="vietnamese">Nghĩa tiếng Việt</label>
                <input
                  type="text"
                  id="vietnamese"
                  placeholder="Ví dụ: Kỹ thuật viết câu lệnh"
                  value={newVietnamese}
                  onChange={e => setNewVietnamese(e.target.value)}
                />
              </div>

              {errorMsg && <p className="error-message">⚠️ {errorMsg}</p>}

              <button type="submit" className="btn-submit">
                ➕ Thêm vào bộ nhớ
              </button>
            </form>
          </section>

          <hr className="divider" />

          <section className="filter-section">
            <h2>Bộ lọc từ vựng</h2>
            <div className="filter-buttons">
              <button
                className={`btn-filter ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                Tất cả ({cards.length})
              </button>
              <button
                className={`btn-filter ${filter === 'unlearned' ? 'active' : ''}`}
                onClick={() => setFilter('unlearned')}
              >
                Chưa thuộc ({cards.filter(c => !c.learned).length})
              </button>
              <button
                className={`btn-filter ${filter === 'learned' ? 'active' : ''}`}
                onClick={() => setFilter('learned')}
              >
                Đã thuộc ({cards.filter(c => c.learned).length})
              </button>
            </div>
          </section>

          <div className="persistence-notice">
            💡 *Dữ liệu hiện tại được lưu trong bộ nhớ tạm (React State) và sẽ quay về mặc định khi tải lại trang.*
          </div>
        </aside>

        {/* Cột phải: Grid các thẻ flashcards */}
        <main className="flashcard-grid-container">
          {filteredCards.length === 0 ? (
            <div className="empty-state glass-card">
              <span className="empty-icon">📭</span>
              <h3>Không tìm thấy từ vựng nào!</h3>
              <p>Hãy thêm từ mới ở cột bên trái hoặc chọn bộ lọc khác.</p>
            </div>
          ) : (
            <div className="flashcard-grid">
              {filteredCards.map(card => (
                <div
                  key={card.id}
                  className={`card-container ${card.flipped ? 'flipped' : ''}`}
                  onClick={() => handleFlipCard(card.id)}
                >
                  <div className="card-inner">
                    {/* Mặt trước: Tiếng Anh */}
                    <div className="card-face card-front glass-card">
                      <div className="card-header">
                        <span className="lang-badge">ENG</span>
                        <button
                          className={`btn-star ${card.learned ? 'active' : ''}`}
                          onClick={(e) => handleToggleLearned(card.id, e)}
                          title={card.learned ? "Đánh dấu chưa thuộc" : "Đánh dấu đã thuộc"}
                        >
                          {card.learned ? '✅ Đã thuộc' : '⭐ Chưa thuộc'}
                        </button>
                      </div>
                      <div className="card-body">
                        <h3 className="card-word">{card.english}</h3>
                      </div>
                      <div className="card-footer">
                        <span className="click-hint">👉 Nhấp để xem nghĩa</span>
                        <button
                          className="btn-delete"
                          onClick={(e) => handleDeleteCard(card.id, e)}
                          title="Xóa thẻ"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>

                    {/* Mặt sau: Tiếng Việt */}
                    <div className="card-face card-back glass-card">
                      <div className="card-header">
                        <span className="lang-badge back-badge">VIE</span>
                        <button
                          className={`btn-star ${card.learned ? 'active' : ''}`}
                          onClick={(e) => handleToggleLearned(card.id, e)}
                        >
                          {card.learned ? '✅ Đã thuộc' : '⭐ Chưa thuộc'}
                        </button>
                      </div>
                      <div className="card-body">
                        <p className="card-translation">{card.vietnamese}</p>
                      </div>
                      <div className="card-footer">
                        <span className="click-hint">👉 Nhấp để xem từ gốc</span>
                        <button
                          className="btn-delete"
                          onClick={(e) => handleDeleteCard(card.id, e)}
                          title="Xóa thẻ"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
