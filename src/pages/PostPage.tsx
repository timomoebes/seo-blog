import React from 'react'
import { Helmet } from 'react-helmet-async'

export const PostPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Post - My Awesome Blog</title>
        <meta name="description" content="Individual blog post" />
      </Helmet>
      
      <div className="container py-12">
        <h1 className="text-3xl font-bold mb-8">Post Page</h1>
        <p className="text-gray-600">Individual post page - to be implemented</p>
      </div>
    </>
  )
}