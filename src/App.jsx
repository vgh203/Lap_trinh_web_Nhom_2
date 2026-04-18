import { useState, useEffect } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import Header from './components/Header'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList'

const STORAGE_KEY = 'ghi-chu-ca-nhan'

function AppContent() {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  }, [notes])

  const handleAddNote = (text) => {
    const newNote = {
      id: Date.now(),
      text: text.trim(),
      createdAt: new Date().toLocaleString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    }
    setNotes(prev => [newNote, ...prev])
  }

  const handleDeleteNote = (id) => {
    setNotes(prev => prev.filter(note => note.id !== id))
  }

  return (
    <div className="app-wrapper">
      <Header noteCount={notes.length} />
      <main className="main-content">
        <NoteForm onAdd={handleAddNote} />
        <NoteList notes={notes} onDelete={handleDeleteNote} />
      </main>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}
