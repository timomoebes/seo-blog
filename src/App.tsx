import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { AdminLayout } from './components/layout/AdminLayout'

// Public pages
import { HomePage } from './pages/HomePage'
import { BlogPage } from './pages/BlogPage'
import { PostPage } from './pages/PostPage'
import { CategoryPage } from './pages/CategoryPage'
import { TagPage } from './pages/TagPage'
import { AuthorPage } from './pages/AuthorPage'
import { SearchPage } from './pages/SearchPage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { LoginPage } from './pages/auth/LoginPage'
import { RegisterPage } from './pages/auth/RegisterPage'
import { NotFoundPage } from './pages/NotFoundPage'

// Admin pages
import { AdminDashboard } from './pages/admin/AdminDashboard'
import { AdminPosts } from './pages/admin/AdminPosts'
import { AdminCategories } from './pages/admin/AdminCategories'
import { AdminTags } from './pages/admin/AdminTags'
import { AdminComments } from './pages/admin/AdminComments'
import { AdminUsers } from './pages/admin/AdminUsers'
import { AdminSettings } from './pages/admin/AdminSettings'
import { PostEditor } from './pages/admin/PostEditor'

// Protected route wrapper
import { withAuth } from './lib/auth/AuthProvider'

// Create protected admin components
const ProtectedAdminDashboard = withAuth(AdminDashboard, { requiredRole: 'editor' })
const ProtectedAdminPosts = withAuth(AdminPosts, { requiredRole: 'contributor' })
const ProtectedAdminCategories = withAuth(AdminCategories, { requiredRole: 'editor' })
const ProtectedAdminTags = withAuth(AdminTags, { requiredRole: 'editor' })
const ProtectedAdminComments = withAuth(AdminComments, { requiredRole: 'editor' })
const ProtectedAdminUsers = withAuth(AdminUsers, { requiredRole: 'admin' })
const ProtectedAdminSettings = withAuth(AdminSettings, { requiredRole: 'admin' })
const ProtectedPostEditor = withAuth(PostEditor, { requiredRole: 'contributor' })

const App: React.FC = () => {
  return (
    <div className="App">
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/page/:page" element={<BlogPage />} />
          <Route path="post/:slug" element={<PostPage />} />
          <Route path="category/:slug" element={<CategoryPage />} />
          <Route path="category/:slug/page/:page" element={<CategoryPage />} />
          <Route path="tag/:slug" element={<TagPage />} />
          <Route path="tag/:slug/page/:page" element={<TagPage />} />
          <Route path="author/:id" element={<AuthorPage />} />
          <Route path="author/:id/page/:page" element={<AuthorPage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Admin routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<ProtectedAdminDashboard />} />
          <Route path="posts" element={<ProtectedAdminPosts />} />
          <Route path="posts/new" element={<ProtectedPostEditor />} />
          <Route path="posts/edit/:id" element={<ProtectedPostEditor />} />
          <Route path="categories" element={<ProtectedAdminCategories />} />
          <Route path="tags" element={<ProtectedAdminTags />} />
          <Route path="comments" element={<ProtectedAdminComments />} />
          <Route path="users" element={<ProtectedAdminUsers />} />
          <Route path="settings" element={<ProtectedAdminSettings />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App