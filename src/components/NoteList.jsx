export default function NoteList({ notes, onDelete }) {
  if (notes.length === 0) {
    return (
      <div className="note-empty">
        <span className="empty-icon">🗒️</span>
        <p>Chưa có ghi chú nào. Hãy thêm ghi chú đầu tiên!</p>
      </div>
    )
  }

  return (
    <ul className="note-list" style={{ listStyle: 'none', padding: 0 }}>
      {notes.map(note => (
        <li key={note.id} className="note-item">
          <div className="note-item-body">
            <p className="note-item-text">{note.text}</p>
            <span className="note-item-time">{note.createdAt}</span>
          </div>
          <button
            className="delete-btn"
            onClick={() => onDelete(note.id)}
            aria-label={`Xóa ghi chú: ${note.text}`}
          >
            Xóa
          </button>
        </li>
      ))}
    </ul>
  )
}
