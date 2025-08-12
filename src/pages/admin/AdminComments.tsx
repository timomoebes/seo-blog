import React from 'react'
import { Helmet } from 'react-helmet-async'

export const AdminComments: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Comments - Admin - My Awesome Blog</title>
      </Helmet>
      
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Comments</h1>
        <p className="text-gray-600">Comments management - to be implemented</p>
      </div>
    </>
  )
}