import React from 'react'
import { Helmet } from 'react-helmet-async'

export const AuthorPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Author - My Awesome Blog</title>
      </Helmet>
      <div className="container py-12">
        <h1 className="text-3xl font-bold mb-8">Author Page</h1>
        <p className="text-gray-600">Author profile page - to be implemented</p>
      </div>
    </>
  )
}