import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className="w-58 h-100 bg-gray-200 p-5 flex flex-col ">
        <h2 className="font-bold">Menu</h2>
        <Link to="/" className="mt-3">DashBoard</Link>
        <Link to="/about" className="mt-3">About</Link>
        <Link to="/student" className="mt-3">Students</Link>
        <Link to="/setting" className="mt-3">Settings</Link>
        <Link to="/crash" className="mt-3">Crash Test</Link>
    </div>
  )
}

export default Sidebar