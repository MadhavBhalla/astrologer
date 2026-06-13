import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import AuthContext from '../../context/AuthContext'

export default function LoginPage() {
  const { register, handleSubmit } = useForm();
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const onSubmit = async (data) => {
    try {
      await login(data.email, data.password);
      nav('/');
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-6 rounded shadow">
        <h2 className="text-2xl mb-4">Login</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label className="block">Email</label>
          <input {...register('email')} className="w-full p-2 border rounded mb-3" />
          <label className="block">Password</label>
          <input type="password" {...register('password')} className="w-full p-2 border rounded mb-3" />
          <button className="w-full bg-indigo-600 text-white p-2 rounded">Login</button>
        </form>
        <p className="mt-3 text-sm">No account? <Link to="/register" className="text-indigo-600">Register</Link></p>
      </div>
    </div>
  )
}
