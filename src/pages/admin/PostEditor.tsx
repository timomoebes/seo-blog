import React from 'react'
import { Helmet } from 'react-helmet-async'

export const PostEditor: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Post Editor - Admin - My Awesome Blog</title>
      </Helmet>
      
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Post Editor</h1>
        <p className="text-gray-600">Post editor - to be implemented</p>
      </div>
    </>
  )
}