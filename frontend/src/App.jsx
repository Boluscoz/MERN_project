import React from 'react'
import Hompage from './Pages/Hompage'
import { Routes,Route } from "react-router"

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Hompage />} />
        <Route path="/create" element={<createPage />} />
        <Route path="/" element={<noteDetailpage />} />
      </Routes>
    </div>
  )
}

export default App
