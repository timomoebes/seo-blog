import React from 'react'
import { Helmet } from 'react-helmet-async'

export const RegisterPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Register - My Awesome Blog</title>
      </Helmet>
      <div className="container py-12">
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold mb-8 text-center">Sign Up</h1>
          <p className="text-gray-600 text-center">Registration page - to be implemented</p>
        </div>
      </div>
    </>
  )
}