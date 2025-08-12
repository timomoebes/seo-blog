import PocketBase from 'pocketbase'

// PocketBase client configuration
const pb = new PocketBase(import.meta.env.VITE_PB_URL || 'http://127.0.0.1:8090')

// Enable auto cancellation for duplicate requests
pb.autoCancellation(false)

// Optional: Add request interceptors for debugging
if (import.meta.env.DEV) {
  pb.beforeSend = function (url, options) {
    console.log('PB Request:', url, options)
    return { url, options }
  }

  pb.afterSend = function (response, data) {
    console.log('PB Response:', response, data)
    return Object.assign(response, data)
  }
}

export default pb

// Collection names (for type safety)
export const COLLECTIONS = {
  USERS: 'users',
  POSTS: 'posts',
  CATEGORIES: 'categories',
  TAGS: 'tags',
  COMMENTS: 'comments',
  SITE_SETTINGS: 'site_settings',
} as const

// Helper functions for common operations
export const pbHelpers = {
  // File URL helper
  getFileUrl: (record: any, filename: string, thumb?: string) => {
    if (!record || !filename) return ''
    return pb.getFileUrl(record, filename, thumb)
  },

  // Avatar URL helper
  getAvatarUrl: (user: any, thumb?: string) => {
    if (!user?.avatar) return ''
    return pb.getFileUrl(user, user.avatar, thumb)
  },

  // Featured image URL helper
  getFeaturedImageUrl: (post: any, thumb?: string) => {
    if (!post?.featured_image) return ''
    return pb.getFileUrl(post, post.featured_image, thumb)
  },

  // Generate slug from title
  generateSlug: (title: string): string => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '') // Remove special characters
      .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
      .replace(/^-+|-+$/g, '') // Remove leading/trailing hyphens
  },

  // Calculate reading time
  calculateReadingTime: (content: string): number => {
    const wordsPerMinute = 200
    const words = content.trim().split(/\s+/).length
    return Math.ceil(words / wordsPerMinute)
  },

  // Format date
  formatDate: (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  },

  // Format relative date
  formatRelativeDate: (dateString: string): string => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

    if (diffInSeconds < 60) return 'just now'
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)} days ago`
    if (diffInSeconds < 31536000) return `${Math.floor(diffInSeconds / 2592000)} months ago`
    return `${Math.floor(diffInSeconds / 31536000)} years ago`
  },

  // Extract excerpt from content
  extractExcerpt: (content: string, maxLength = 160): string => {
    // Remove markdown formatting
    const plainText = content
      .replace(/[#*`_~\[\]]/g, '') // Remove markdown characters
      .replace(/\n/g, ' ') // Replace newlines with spaces
      .trim()

    if (plainText.length <= maxLength) return plainText

    // Find the last complete word within the limit
    const truncated = plainText.substring(0, maxLength)
    const lastSpaceIndex = truncated.lastIndexOf(' ')
    
    return lastSpaceIndex > 0 
      ? truncated.substring(0, lastSpaceIndex) + '...'
      : truncated + '...'
  },

  // Validate email
  isValidEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  },

  // Validate URL
  isValidUrl: (url: string): boolean => {
    try {
      new URL(url)
      return true
    } catch {
      return false
    }
  },

  // Color utilities
  hexToRgb: (hex: string): { r: number; g: number; b: number } | null => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null
  },

  // Get contrasting text color for background
  getContrastColor: (backgroundColor: string): string => {
    const rgb = pbHelpers.hexToRgb(backgroundColor)
    if (!rgb) return '#000000'

    const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255
    return luminance > 0.5 ? '#000000' : '#ffffff'
  },
}