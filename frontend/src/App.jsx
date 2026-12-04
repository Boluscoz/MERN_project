import React from 'react'
import Hompage from './Pages/Hompage'
import CreatePage from './Pages/CreatePage'
import NoteDetail from './Pages/NoteDetail' 
import { Routes,Route } from "react-router"

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Hompage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/note/:id" element={<NoteDetail/>} />
      </Routes>
    </div>
  )
}

export default App
