import React from 'react'
import Sidebar from './Sidebar'
import Header from './Header'

export default function Layout({ children }){
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1">
        <Header />
        <main className="p-4">{children}</main>
      </div>
    </div>
  )
}
