import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Sidebar(){
  const linkClass = ({isActive})=> isActive? 'block p-3 bg-indigo-600 text-white rounded mb-2' : 'block p-3 text-gray-700 rounded mb-2 hover:bg-indigo-50'
  return (
    <aside className="w-64 bg-white border-r p-4">
      <h2 className="text-xl font-bold mb-4">Astrologer CRM</h2>
      <nav>
        <NavLink to="/" className={linkClass}>Dashboard</NavLink>
        <NavLink to="/customers" className={linkClass}>Customers</NavLink>
        <NavLink to="/appointments" className={linkClass}>Appointments</NavLink>
        <NavLink to="/notes" className={linkClass}>Notes</NavLink>
      </nav>
    </aside>
  )
}
