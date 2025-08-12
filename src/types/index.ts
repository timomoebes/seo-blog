// Type definitions for the blog application

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'admin' | 'editor' | 'contributor'
  bio?: string
  social_links?: {
    twitter?: string
    linkedin?: string
    website?: string
  }
  created: string
  updated: string
  verified: boolean
  active: boolean
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  color?: string
  parent?: string
  seo_title?: string
  seo_description?: string
  created: string
  updated: string
}

export interface Tag {
  id: string
  name: string
  slug: string
  description?: string
  color?: string
  usage_count: number
  created: string
  updated: string
}

export interface Post {
  id: string
  title: string
  slug: string
  content: string
  excerpt?: string
  featured_image?: string
  status: 'draft' | 'published' | 'scheduled'
  author: string | User
  category: string | Category
  tags?: string[] | Tag[]
  seo_title?: string
  seo_description?: string
  canonical_url?: string
  published_at?: string
  scheduled_for?: string
  view_count: number
  comment_count: number
  reading_time: number
  created: string
  updated: string
}

export interface Comment {
  id: string
  post: string | Post
  parent?: string | Comment
  author_name: string
  author_email: string
  author_website?: string
  author_ip?: string
  content: string
  status: 'pending' | 'approved' | 'spam' | 'rejected'
  moderator?: string | User
  moderated_at?: string
  created: string
  updated: string
}

export interface SiteSetting {
  id: string
  key: string
  value: any
  type: 'string' | 'number' | 'boolean' | 'json'
  description?: string
  category: 'general' | 'seo' | 'social' | 'newsletter'
  updated: string
}

// API Response types
export interface ListResponse<T> {
  page: number
  perPage: number
  totalItems: number
  totalPages: number
  items: T[]
}

export interface ApiError {
  code: number
  message: string
  data: Record<string, any>
}

// Form types
export interface PostForm {
  title: string
  slug: string
  content: string
  excerpt?: string
  featured_image?: File
  status: 'draft' | 'published' | 'scheduled'
  category: string
  tags?: string[]
  seo_title?: string
  seo_description?: string
  canonical_url?: string
  published_at?: string
  scheduled_for?: string
}

export interface CategoryForm {
  name: string
  slug: string
  description?: string
  color?: string
  parent?: string
  seo_title?: string
  seo_description?: string
}

export interface TagForm {
  name: string
  slug: string
  description?: string
  color?: string
}

export interface CommentForm {
  post: string
  parent?: string
  author_name: string
  author_email: string
  author_website?: string
  content: string
}

export interface UserForm {
  name: string
  email: string
  password?: string
  role: 'admin' | 'editor' | 'contributor'
  bio?: string
  social_links?: {
    twitter?: string
    linkedin?: string
    website?: string
  }
  active: boolean
}

// Search and filter types
export interface SearchFilters {
  query?: string
  category?: string
  tags?: string[]
  author?: string
  status?: string
  dateFrom?: string
  dateTo?: string
}

export interface PaginationParams {
  page: number
  perPage: number
  sort?: string
  filter?: string
}

// SEO types
export interface SEOData {
  title: string
  description: string
  canonical?: string
  openGraph?: {
    title?: string
    description?: string
    image?: string
    url?: string
    type?: string
  }
  twitter?: {
    card?: 'summary' | 'summary_large_image'
    title?: string
    description?: string
    image?: string
  }
  jsonLd?: Record<string, any>
}

// Layout types
export interface BreadcrumbItem {
  label: string
  href?: string
}

export interface NavItem {
  label: string
  href: string
  icon?: React.ComponentType
  children?: NavItem[]
}

// Theme types
export interface Theme {
  name: string
  colors: {
    primary: string
    secondary: string
    accent: string
    background: string
    surface: string
    text: string
  }
}

// Analytics types
export interface AnalyticsData {
  pageViews: number
  uniqueVisitors: number
  bounceRate: number
  avgSessionDuration: number
  topPages: Array<{ path: string; views: number }>
  topSources: Array<{ source: string; visitors: number }>
}