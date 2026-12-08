import React, { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router'
import { ArrowLeft, Trash2, Edit, Calendar, Clock } from 'lucide-react'

const NoteDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [note, setNote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const fetchNote = useCallback(async () => {
    try {
      const response = await fetch(`http://localhost:5001/api/notes/${id}`)
      if (!response.ok) throw new Error('Failed to fetch note')
      const data = await response.json()
      setNote(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchNote()
  }, [fetchNote])

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this note?')) return

    setDeleting(true)
    try {
      const response = await fetch(`http://localhost:5001/api/notes/${id}`, {
        method: 'DELETE'
      })
      if (!response.ok) throw new Error('Failed to delete note')
      navigate('/')
    } catch (err) {
      alert(err.message)
    } finally {
      setDeleting(false)
    }
  }

  const handleEdit = () => {
    navigate(`/edit/${id}`)
  }

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <div className="alert alert-error max-w-md mx-4">
          <span>Error loading note: {error}</span>
          <div className="mt-4">
            <button onClick={() => navigate('/')} className="btn btn-primary">Go Home</button>
          </div>
        </div>
      </div>
    )
  }

  if (!note) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <div className="alert alert-warning max-w-md mx-4">
          <span>Note not found</span>
          <div className="mt-4">
            <button onClick={() => navigate('/')} className="btn btn-primary">Go Home</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-base-200">
      <nav className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <button onClick={() => navigate(-1)} className="btn btn-ghost btn-sm gap-1" aria-label="Go back">
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </button>
        </div>
        <div className="flex-none flex items-center gap-2">
          <button onClick={handleEdit} className="btn btn-ghost btn-sm gap-1" disabled={deleting}>
            <Edit className="h-4 w-4" />
            <span className="hidden sm:inline">Edit</span>
          </button>
          <button onClick={handleDelete} className="btn btn-ghost btn-sm btn-error gap-1" disabled={deleting}>
            <Trash2 className="h-4 w-4" />
            <span className="hidden sm:inline">Delete</span>
          </button>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <article className="bg-base-100 rounded-box shadow-sm p-6 sm:p-8">
          <header className="mb-6">
            <h1 className="text-3xl sm:text-4xl font-bold text-base-content">{note.title}</h1>
            <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-base-content/60">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>Created: {formatDate(note.createdAt)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>Updated: {formatDate(note.updatedAt)}</span>
              </div>
            </div>
          </header>

          <div className="prose prose-base max-w-none">
            <div className="whitespace-pre-wrap text-base-content/90 leading-relaxed">{note.content}</div>
          </div>
        </article>
      </main>
    </div>
  )
}

export default NoteDetail