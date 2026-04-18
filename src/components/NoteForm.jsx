import { useState } from 'react'

export default function NoteForm({ onAdd }) {
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = () => {
    if (!inputValue.trim()) return
    onAdd(inputValue)
    setInputValue('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="note-form">
      <input
        type="text"
        className="note-input"
        placeholder="Nhập ghi chú mới..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        maxLength={300}
      />
      <button className="add-btn" onClick={handleSubmit}>
        + Thêm
      </button>
    </div>
  )
}
