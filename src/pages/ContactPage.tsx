import React from 'react'
import { Helmet } from 'react-helmet-async'

export const ContactPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Contact - My Awesome Blog</title>
      </Helmet>
      <div className="container py-12">
        <h1 className="text-3xl font-bold mb-8">Contact Us</h1>
        <p className="text-gray-600">Contact page - to be implemented</p>
      </div>
    </>
  )
}