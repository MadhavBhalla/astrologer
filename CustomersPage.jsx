import React, { useEffect, useState } from 'react'
import api from '../../lib/api'
import { useForm } from 'react-hook-form'

export default function CustomersPage(){
  const [list, setList] = useState([])
  const { register, handleSubmit, reset } = useForm();
  const [editing, setEditing] = useState(null)

  const load = () => api.get('/customers').then(r=>setList(r.data.items)).catch(()=>{});
  useEffect(()=>{load();},[])

  const onCreate = async (data) => {
    try{
      if (editing) {
        await api.put(`/customers/${editing}`, data);
        setEditing(null);
      } else {
        await api.post('/customers', data);
      }
      reset();
      load();
    }catch(err){ alert(err.response?.data?.message || 'Create failed') }
  }

  const onDelete = async (id) => {
    if (!confirm('Delete customer?')) return;
    try{ await api.delete(`/customers/${id}`); load(); }catch(err){alert('Delete failed')}
  }

  const onEdit = (c) => {
    setEditing(c._id);
    reset({ name: c.name, email: c.email, phone: c.phone, dob: c.dob ? new Date(c.dob).toISOString().slice(0,10) : '', notes: c.notes });
  }

  const onCancelEdit = () => { setEditing(null); reset(); }

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Customers</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-white rounded shadow p-4">
          <table className="w-full">
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th></th></tr></thead>
            <tbody>{list.map(c=> <tr key={c._id}><td>{c.name}</td><td>{c.email}</td><td>{c.phone}</td><td><button onClick={()=>onEdit(c)} className="text-indigo-600">Edit</button> <button onClick={()=>onDelete(c._id)} className="text-red-600 ml-2">Delete</button></td></tr>)}</tbody>
          </table>
        </div>

        <div className="bg-white rounded shadow p-4">
          <h2 className="font-semibold mb-2">Add Customer</h2>
          <form onSubmit={handleSubmit(onCreate)}>
            <label className="block">Name</label>
            <input {...register('name')} className="w-full p-2 border rounded mb-2" />
            <label className="block">Email</label>
            <input {...register('email')} className="w-full p-2 border rounded mb-2" />
            <label className="block">Phone</label>
            <input {...register('phone')} className="w-full p-2 border rounded mb-2" />
            <label className="block">DOB</label>
            <input type="date" {...register('dob')} className="w-full p-2 border rounded mb-2" />
            <label className="block">Notes</label>
            <textarea {...register('notes')} className="w-full p-2 border rounded mb-2" />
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
