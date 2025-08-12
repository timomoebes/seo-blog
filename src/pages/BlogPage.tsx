import React from 'react'
import { Helmet } from 'react-helmet-async'

export const BlogPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Blog - My Awesome Blog</title>
        <meta name="description" content="Browse all blog posts" />
      </Helmet>
      
      <div className="container py-12">
        <h1 className="text-3xl font-bold mb-8">Blog Posts</h1>
        <p className="text-gray-600">Blog listing page - to be implemented</p>
      </div>
    </>
  )
}