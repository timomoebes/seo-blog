import React from 'react'
import { Helmet } from 'react-helmet-async'

export const AdminUsers: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Users - Admin - My Awesome Blog</title>
      </Helmet>
      
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Users</h1>
        <p className="text-gray-600">User management - to be implemented</p>
      </div>
    </>
  )
}