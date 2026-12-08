import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <nav className="navbar bg-base-100 shadow-sm">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl font-bold">NOTEAPP</a>
      </div>
      <div className="flex-none">
        <Link to="/create" className="btn btn-primary">New Note</Link>
      </div>
    </nav>
  )
}

export default Navbar