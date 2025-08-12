import React from 'react'
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { Newsletter } from '../Newsletter'
import { ScrollToTop } from '../ScrollToTop'

export const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      
      <main className="flex-1">
        <Outlet />
      </main>

      <Newsletter />
      <Footer />
      <ScrollToTop />
    </div>
  )
}