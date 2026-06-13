import React, { useContext, useState } from 'react'
import AuthContext from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Header(){
  const { user, logout } = useContext(AuthContext);
  const [q, setQ] = useState('')
  const nav = useNavigate();

  const doSearch = (e) => {
    e?.preventDefault();
    if (!q) return;
    nav(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <header className="flex items-center justify-between bg-white p-4 border-b">
      <div className="flex items-center gap-4">
        <div className="text-lg font-semibold">Admin</div>
        <form onSubmit={doSearch} className="flex">
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search customers, notes..." className="border p-2 rounded-l" />
          <button onClick={doSearch} className="bg-indigo-600 text-white px-3 rounded-r">Search</button>
        </form>
      </div>
      <div className="flex items-center gap-4">
        <div>{user?.name}</div>
        <button onClick={logout} className="text-sm text-red-600">Logout</button>
      </div>
    </header>
  )
}
