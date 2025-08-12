import React from 'react'
import { Helmet } from 'react-helmet-async'

export const CategoryPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Category - My Awesome Blog</title>
        <meta name="description" content="Posts in category" />
      </Helmet>
      
      <div className="container py-12">
        <h1 className="text-3xl font-bold mb-8">Category Page</h1>
        <p className="text-gray-600">Category posts page - to be implemented</p>
      </div>
    </>
  )
}