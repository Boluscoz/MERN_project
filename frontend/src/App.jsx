import React from 'react'
import { Routes, Route } from "react-router";
import Hompage from './Pages/Hompage';
import CreatePage from './Pages/createPage';
import NoteDetail from './Pages/noteDetail';


const App = () => {
  return (
    <div data-theme="forest">
      <Routes>
        <Route path="/" element={<Hompage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/note/:id" element={<NoteDetail />} />
      </Routes>
    </div>
  )
}

export default App
