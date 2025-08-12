import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Search, X, Clock, TrendingUp } from 'lucide-react'
import { useQuery } from 'react-query'
import pb from '../lib/pocketbase'
import type { Post } from '../types'
import { pbHelpers } from '../lib/pocketbase'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('')
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches')
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }
  }, [])

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  // Search posts
  const { data: searchResults, isLoading } = useQuery(
    ['search', query],
    async () => {
      if (query.length < 2) return []
      
      const results = await pb.collection('posts').getList(1, 10, {
        filter: `status = 'published' && (title ~ '${query}' || content ~ '${query}')`,
        expand: 'author,category',
        sort: '-published_at'
      })
      
      return results.items as Post[]
    },
    {
      enabled: query.length >= 2,
      staleTime: 30000, // 30 seconds
    }
  )

  // Get popular posts for empty search
  const { data: popularPosts } = useQuery(
    'popularPosts',
    async () => {
      const results = await pb.collection('posts').getList(1, 5, {
        filter: "status = 'published'",
        expand: 'author,category',
        sort: '-view_count,-published_at'
      })
      
      return results.items as Post[]
    },
    {
      staleTime: 300000, // 5 minutes
    }
  )

  const handleSearch = (searchTerm: string) => {
    if (searchTerm.trim()) {
      // Add to recent searches
      const newRecentSearches = [searchTerm, ...recentSearches.filter(s => s !== searchTerm)].slice(0, 5)
      setRecentSearches(newRecentSearches)
      localStorage.setItem('recentSearches', JSON.stringify(newRecentSearches))
      
      // Navigate to search results
      window.location.href = `/search?q=${encodeURIComponent(searchTerm)}`
      onClose()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch(query)
    } else if (e.key === 'Escape') {
      onClose()
    }
  }

  const clearRecentSearches = () => {
    setRecentSearches([])
    localStorage.removeItem('recentSearches')
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-x-0 top-0 mx-auto max-w-2xl">
        <div className="bg-white mx-4 mt-16 rounded-lg shadow-2xl overflow-hidden">
          {/* Search input */}
          <div className="flex items-center px-6 py-4 border-b border-gray-200">
            <Search className="w-5 h-5 text-gray-400 mr-3" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search posts..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 text-lg border-none outline-none placeholder-gray-400"
            />
            <button
              onClick={onClose}
              className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search results */}
          <div className="max-h-96 overflow-y-auto">
            {query.length >= 2 ? (
              // Show search results
              <div className="p-4">
                {isLoading ? (
                  <div className="text-center py-8">
                    <div className="spinner w-6 h-6 mx-auto"></div>
                    <p className="text-gray-500 mt-2">Searching...</p>
                  </div>
                ) : searchResults && searchResults.length > 0 ? (
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">
                      Search Results ({searchResults.length})
                    </h3>
                    {searchResults.map((post) => (
                      <Link
                        key={post.id}
                        to={`/post/${post.slug}`}
                        onClick={onClose}
                        className="block p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                      >
                        <h4 className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-1">
                          {post.title}
                        </h4>
                        {post.excerpt && (
                          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                            {post.excerpt}
                          </p>
                        )}
                        <div className="flex items-center mt-2 text-xs text-gray-500">
                          <span>{pbHelpers.formatDate(post.published_at || post.created)}</span>
                          <span className="mx-2">•</span>
                          <span>{post.reading_time} min read</span>
                        </div>
                      </Link>
                    ))}
                    <div className="pt-3 border-t border-gray-100">
                      <button
                        onClick={() => handleSearch(query)}
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                      >
                        View all results for "{query}" →
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No results found for "{query}"</p>
                    <p className="text-sm text-gray-400 mt-1">
                      Try different keywords or check your spelling
                    </p>
                  </div>
                )}
              </div>
            ) : (
              // Show recent searches and popular posts
              <div className="p-4">
                {recentSearches.length > 0 && (
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-semibold text-gray-900 flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        Recent Searches
                      </h3>
                      <button
                        onClick={clearRecentSearches}
                        className="text-xs text-gray-500 hover:text-gray-700 transition-colors"
                      >
                        Clear
                      </button>
                    </div>
                    <div className="space-y-1">
                      {recentSearches.map((search, index) => (
                        <button
                          key={index}
                          onClick={() => handleSearch(search)}
                          className="block w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-primary-600 rounded-md transition-colors"
                        >
                          {search}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {popularPosts && popularPosts.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Popular Posts
                    </h3>
                    <div className="space-y-2">
                      {popularPosts.map((post) => (
                        <Link
                          key={post.id}
                          to={`/post/${post.slug}`}
                          onClick={onClose}
                          className="block p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                        >
                          <h4 className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
                            {post.title}
                          </h4>
                          <div className="flex items-center mt-1 text-xs text-gray-500">
                            <span>{post.view_count} views</span>
                            <span className="mx-2">•</span>
                            <span>{post.reading_time} min read</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Search tips */}
          <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              <strong>Tip:</strong> Use keywords from post titles or content. Press Enter to search, Escape to close.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}