import React, { useEffect, useState } from 'react'
import api from '../../lib/api'
import { useForm } from 'react-hook-form'

export default function AppointmentsPage(){
  const [list, setList] = useState([])
  const [customers, setCustomers] = useState([])
  const { register, handleSubmit, reset } = useForm();
  const [editing, setEditing] = useState(null)

  const load = () => api.get('/appointments').then(r=>setList(r.data.items)).catch(()=>{});
  useEffect(()=>{load(); api.get('/customers').then(r=>setCustomers(r.data.items)).catch(()=>{});},[])

  const onCreate = async (data) => {
    try{
      if (editing) {
        await api.put(`/appointments/${editing}`, data);
        setEditing(null);
      } else {
        await api.post('/appointments', data);
      }
      reset();
      load();
    }
    catch(err){ alert(err.response?.data?.message || 'Create failed') }
  }

  const onEdit = (a) => {
    setEditing(a._id);
    const when = a.scheduledAt ? new Date(a.scheduledAt).toISOString().slice(0,16) : '';
    reset({ customer: a.customer?._id, scheduledAt: when, durationMins: a.durationMins, fee: a.fee, notes: a.notes });
  }

  const onDelete = async (id) => { if (!confirm('Delete appointment?')) return; try{ await api.delete(`/appointments/${id}`); load(); } catch(err){ alert('Delete failed') } }

  const onCancelEdit = () => { setEditing(null); reset(); }

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Appointments</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-white rounded shadow p-4">
          <table className="w-full">
            <thead><tr><th>When</th><th>Customer</th><th>Status</th><th></th></tr></thead>
            <tbody>{list.map(a=> <tr key={a._id}><td>{new Date(a.scheduledAt).toLocaleString()}</td><td>{a.customer?.name}</td><td>{a.status}</td><td><button onClick={()=>onEdit(a)} className="text-indigo-600">Edit</button> <button onClick={()=>onDelete(a._id)} className="text-red-600 ml-2">Delete</button></td></tr>)}</tbody>
          </table>
        </div>

        <div className="bg-white rounded shadow p-4">
          <h2 className="font-semibold mb-2">Schedule Appointment</h2>
          <form onSubmit={handleSubmit(onCreate)}>
            <label className="block">Customer</label>
            <select {...register('customer')} className="w-full p-2 border rounded mb-2">
              <option value="">Select</option>
              {customers.map(c=> <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
            <label className="block">When</label>
            <input type="datetime-local" {...register('scheduledAt')} className="w-full p-2 border rounded mb-2" />
            <label className="block">Duration (mins)</label>
            <input type="number" {...register('durationMins')} defaultValue={60} className="w-full p-2 border rounded mb-2" />
            <div className="flex gap-2">
              <button className="flex-1 bg-indigo-600 text-white p-2 rounded">{editing? 'Update':'Create'}</button>
              {editing && <button type="button" onClick={onCancelEdit} className="flex-1 bg-gray-200 p-2 rounded">Cancel</button>}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
