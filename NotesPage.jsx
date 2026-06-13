import React, { useEffect, useState } from 'react'
import api from '../../lib/api'
import { useForm } from 'react-hook-form'

export default function NotesPage(){
  const [list, setList] = useState([])
  const [customers, setCustomers] = useState([])
  const { register, handleSubmit, reset } = useForm();
  const [editing, setEditing] = useState(null)

  const load = () => api.get('/notes').then(r=>setList(r.data.items)).catch(()=>{});
  useEffect(()=>{load(); api.get('/customers').then(r=>setCustomers(r.data.items)).catch(()=>{});},[])

  const onCreate = async (data) => {
    try{
      if (editing) {
        await api.put(`/notes/${editing}`, data);
        setEditing(null);
      } else {
        await api.post('/notes', data);
      }
      reset();
      load();
    }
    catch(err){ alert(err.response?.data?.message || 'Create failed') }
  }

  const onEdit = (n) => {
    setEditing(n._id);
    reset({ customer: n.customer?._id, content: n.content });
  }

  const onDelete = async (id) => { if (!confirm('Delete note?')) return; try{ await api.delete(`/notes/${id}`); load(); } catch(err){ alert('Delete failed') } }

  const onCancelEdit = () => { setEditing(null); reset(); }

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Consultation Notes</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-white rounded shadow p-4">
          <ul>{list.map(n=> <li key={n._id} className="border-b py-2">{n.content} <div className="text-sm"><button onClick={()=>onEdit(n)} className="text-indigo-600">Edit</button> <button onClick={()=>onDelete(n._id)} className="text-red-600 ml-2">Delete</button></div></li>)}</ul>
        </div>
        <div className="bg-white rounded shadow p-4">
          <h2 className="font-semibold mb-2">Add Note</h2>
          <form onSubmit={handleSubmit(onCreate)}>
            <label className="block">Customer</label>
            <select {...register('customer')} className="w-full p-2 border rounded mb-2">
              <option value="">Select</option>
              {customers.map(c=> <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
            <label className="block">Content</label>
            <textarea {...register('content')} className="w-full p-2 border rounded mb-2" />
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
