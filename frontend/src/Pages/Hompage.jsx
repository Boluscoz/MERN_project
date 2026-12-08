import React from 'react'
import Navbar from '../components/Navbar'
import NoteBoard from '../components/NoteBoard'

const Hompage = () => {
  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-base-content">Your Notes</h1>
          <p className="text-base-content/60 mt-1">Manage and organize your thoughts</p>
        </div>
        <NoteBoard />
      </main>
    </div>
  )
}

export default Hompage