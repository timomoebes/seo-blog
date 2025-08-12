import React from 'react'
import { Helmet } from 'react-helmet-async'

export const AdminTags: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Tags - Admin - My Awesome Blog</title>
      </Helmet>
      
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Tags</h1>
        <p className="text-gray-600">Tags management - to be implemented</p>
      </div>
    </>
  )
}