import React from 'react'
import { useForm } from 'react-hook-form'
import api from '../../lib/api'
import { useNavigate } from 'react-router-dom'

export default function RegisterPage() {
  const { register, handleSubmit } = useForm();
  const nav = useNavigate();

  const onSubmit = async (data) => {
    try {
      await api.post('/auth/register', data);
      nav('/login');
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-6 rounded shadow">
        <h2 className="text-2xl mb-4">Register</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label className="block">Name</label>
          <input {...register('name')} className="w-full p-2 border rounded mb-3" />
          <label className="block">Email</label>
          <input {...register('email')} className="w-full p-2 border rounded mb-3" />
          <label className="block">Password</label>
          <input type="password" {...register('password')} className="w-full p-2 border rounded mb-3" />
          <button className="w-full bg-indigo-600 text-white p-2 rounded">Create account</button>
        </form>
      </div>
    </div>
  )
}
