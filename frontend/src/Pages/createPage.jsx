import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import { ArrowLeft, Save, X } from 'lucide-react'

const CreatePage = () => {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim() && !content.trim()) return

    setSaving(true)
    try {
      const response = await fetch('http://localhost:5001/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim(), content: content.trim() })
      })
      if (!response.ok) throw new Error('Failed to create note')
      navigate('/')
    } catch (err) {
      alert(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    navigate(-1)
  }

  return (
    <div className="min-h-screen bg-base-200">
      <nav className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <button onClick={handleCancel} className="btn btn-ghost btn-sm gap-1" aria-label="Go back">
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </button>
        </div>
        <div className="flex-none flex items-center gap-2">
          <button onClick={handleCancel} type="button" className="btn btn-ghost btn-sm" disabled={saving}>
            <X className="h-4 w-4" />
            <span className="hidden sm:inline">Cancel</span>
          </button>
          <button onClick={handleSubmit} type="button" className="btn btn-primary btn-sm gap-1" disabled={saving}>
            <Save className="h-4 w-4" />
            <span className="hidden sm:inline">Save</span>
          </button>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="label">
              <span className="label-text text-lg font-semibold">Title</span>
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter note title..."
              className="input input-bordered w-full text-xl bg-base-100 placeholder:text-base-content/40"
              maxLength={100}
              autoFocus
            />
          </div>

          <div>
            <label htmlFor="content" className="label">
              <span className="label-text text-lg font-semibold">Content</span>
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Start writing your note..."
              className="textarea textarea-bordered w-full h-[500px] bg-base-100 placeholder:text-base-content/40 resize-none"
              rows={20}
            />
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-base-300">
            <button type="button" onClick={handleCancel} className="btn btn-ghost gap-1" disabled={saving}>
              <X className="h-4 w-4" />
              Cancel
            </button>
            <button type="submit" className="btn btn-primary gap-1" disabled={saving}>
              {saving ? (
                <>
                  <span className="loading loading-spinner loading-sm" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save Note
                </>
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}

export default CreatePage