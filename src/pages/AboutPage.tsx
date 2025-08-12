import React from 'react'
import { Helmet } from 'react-helmet-async'

export const AboutPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>About - My Awesome Blog</title>
      </Helmet>
      <div className="container py-12">
        <h1 className="text-3xl font-bold mb-8">About Us</h1>
        <p className="text-gray-600">About page - to be implemented</p>
      </div>
    </>
  )
}