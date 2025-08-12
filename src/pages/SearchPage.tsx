import React from 'react'
import { Helmet } from 'react-helmet-async'

export const SearchPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Search - My Awesome Blog</title>
      </Helmet>
      <div className="container py-12">
        <h1 className="text-3xl font-bold mb-8">Search Results</h1>
        <p className="text-gray-600">Search results page - to be implemented</p>
      </div>
    </>
  )
}