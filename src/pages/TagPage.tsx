import React from 'react'
import { Helmet } from 'react-helmet-async'

export const TagPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Tag - My Awesome Blog</title>
      </Helmet>
      <div className="container py-12">
        <h1 className="text-3xl font-bold mb-8">Tag Page</h1>
        <p className="text-gray-600">Tag posts page - to be implemented</p>
      </div>
    </>
  )
}