import React from 'react'
import { Helmet } from 'react-helmet-async'

export const AdminDashboard: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Dashboard - Admin - My Awesome Blog</title>
      </Helmet>
      
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
        <p className="text-gray-600">Admin dashboard - to be implemented</p>
      </div>
    </>
  )
}