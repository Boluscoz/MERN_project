import React from 'react'
import { Link } from 'react-router'

const NoteCard = ({ note }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  const truncatedContent = note.content.length > 150 
    ? note.content.substring(0, 150) + '...' 
    : note.content

  return (
    <Link to={`/note/${note._id}`} className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="card-body">
        <h2 className="card-title text-lg">{note.title}</h2>
        <p className="text-base-content/70 mt-2">{truncatedContent}</p>
        <div className="card-actions justify-end mt-4">
          <span className="text-xs text-base-content/50">Updated: {formatDate(note.updatedAt)}</span>
        </div>
      </div>
    </Link>
  )
}

export default NoteCard