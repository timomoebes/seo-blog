import React from 'react'
import { Helmet } from 'react-helmet-async'

export const AdminCategories: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Categories - Admin - My Awesome Blog</title>
      </Helmet>
      
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Categories</h1>
        <p className="text-gray-600">Categories management - to be implemented</p>
      </div>
    </>
  )
}