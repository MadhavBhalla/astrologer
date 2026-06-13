import React, { useEffect, useState } from 'react'
import api from '../lib/api'

export default function DashboardPage(){
  const [summary, setSummary] = useState(null);
  useEffect(()=>{api.get('/dashboard/summary').then(r=>setSummary(r.data)).catch(()=>{});},[])
  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Dashboard</h1>
      {summary ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-white rounded shadow">Customers: {summary.customersCount}</div>
          <div className="p-4 bg-white rounded shadow">Appointments: {summary.totalAppointments}</div>
          <div className="p-4 bg-white rounded shadow">Upcoming: {summary.upcoming.length}</div>
        </div>
      ) : <div>Loading...</div>}
    </div>
  )
}
