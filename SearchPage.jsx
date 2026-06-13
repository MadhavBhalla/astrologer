import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import api from '../lib/api'

export default function SearchPage(){
  const [params] = useSearchParams();
  const q = params.get('q') || '';
  const [results, setResults] = useState(null);

  useEffect(()=>{
    if (!q) return;
    api.get(`/search?q=${encodeURIComponent(q)}&limit=25`).then(r=>setResults(r.data)).catch(()=>setResults({customers:[],notes:[],appointments:[]}));
  },[q]);

  if (!q) return <div className="p-6">Enter a search query.</div>

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Search results for "{q}"</h1>
      {!results ? <div>Loading...</div> : (
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white rounded shadow p-4">
            <h3 className="font-semibold mb-2">Customers</h3>
            <ul>{results.customers.map(c=> <li key={c._id} className="py-1 border-b">{c.name} — {c.email}</li>)}</ul>
          </div>
          <div className="bg-white rounded shadow p-4">
            <h3 className="font-semibold mb-2">Notes</h3>
            <ul>{results.notes.map(n=> <li key={n._id} className="py-1 border-b">{n.content}</li>)}</ul>
          </div>
          <div className="bg-white rounded shadow p-4">
            <h3 className="font-semibold mb-2">Appointments</h3>
            <ul>{results.appointments.map(a=> <li key={a._id} className="py-1 border-b">{new Date(a.scheduledAt).toLocaleString()} — {a.customer?.name}</li>)}</ul>
          </div>
        </div>
      )}
    </div>
  )
}
