import React from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowRight, Calendar, User, Clock } from 'lucide-react'
import { useQuery } from 'react-query'
import pb, { pbHelpers } from '../lib/pocketbase'
import type { Post } from '../types'

export const HomePage: React.FC = () => {
  // Fetch latest posts
  const { data: latestPosts, isLoading } = useQuery(
    'latestPosts',
    async () => {
      const results = await pb.collection('posts').getList(1, 6, {
        filter: "status = 'published'",
        expand: 'author,category',
        sort: '-published_at'
      })
      
      return results.items as Post[]
    },
    {
      staleTime: 300000, // 5 minutes
    }
  )

  // Fetch featured posts (posts with high view count)
  const { data: featuredPosts } = useQuery(
    'featuredPosts',
    async () => {
      const results = await pb.collection('posts').getList(1, 3, {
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

  return (
    <>
      <Helmet>
        <title>My Awesome Blog - Technology, Web Development & Innovation</title>
        <meta 
          name="description" 
          content="A blog about technology, web development, and digital innovation. Stay updated with the latest trends and tutorials." 
        />
        <meta property="og:title" content="My Awesome Blog" />
        <meta property="og:description" content="A blog about technology, web development, and digital innovation" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            "name": "My Awesome Blog",
            "description": "A blog about technology, web development, and digital innovation",
            "url": window.location.origin,
            "author": {
              "@type": "Person",
              "name": "Blog Author"
            }
          })}
        </script>
      </Helmet>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-purple-700 text-white py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to My Awesome Blog
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Discover the latest in technology, web development, and digital innovation. 
              Join our community of passionate developers and tech enthusiasts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/blog"
                className="inline-flex items-center px-6 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
              >
                Explore Posts
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary-600 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      {featuredPosts && featuredPosts.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Featured Posts
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our most popular and engaging content, handpicked for you
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPosts.map((post, index) => (
                <article 
                  key={post.id} 
                  className={`card hover:shadow-lg transition-shadow ${
                    index === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  {post.featured_image && (
                    <div className="aspect-w-16 aspect-h-9 mb-4">
                      <img
                        src={pbHelpers.getFeaturedImageUrl(post, '640x480')}
                        alt={post.title}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                    </div>
                  )}
                  
                  <div className="card-body">
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {pbHelpers.formatDate(post.published_at || post.created)}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {post.reading_time} min read
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-primary-600 transition-colors">
                      <Link to={`/post/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>
                    
                    {post.excerpt && (
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <Link
                        to={`/post/${post.slug}`}
                        className="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center"
                      >
                        Read More
                        <ArrowRight className="ml-1 w-4 h-4" />
                      </Link>
                      
                      <span className="text-sm text-gray-500">
                        {post.view_count} views
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Posts Section */}
      <section className="py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Latest Posts
              </h2>
              <p className="text-gray-600">
                Fresh content and insights from our authors
              </p>
            </div>
            <Link
              to="/blog"
              className="btn-outline hidden sm:inline-flex"
            >
              View All Posts
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className="card-body">
                    <div className="h-4 bg-gray-200 rounded mb-3"></div>
                    <div className="h-6 bg-gray-200 rounded mb-3"></div>
                    <div className="space-y-2 mb-4">
                      <div className="h-3 bg-gray-200 rounded"></div>
                      <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                    </div>
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : latestPosts && latestPosts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {latestPosts.map((post) => (
                  <article key={post.id} className="card hover:shadow-lg transition-shadow">
                    {post.featured_image && (
                      <div className="aspect-w-16 aspect-h-9 mb-4">
                        <img
                          src={pbHelpers.getFeaturedImageUrl(post, '640x480')}
                          alt={post.title}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                      </div>
                    )}
                    
                    <div className="card-body">
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {pbHelpers.formatDate(post.published_at || post.created)}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {post.reading_time} min read
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-primary-600 transition-colors">
                        <Link to={`/post/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h3>
                      
                      {post.excerpt && (
                        <p className="text-gray-600 mb-4 line-clamp-3">
                          {post.excerpt}
                        </p>
                      )}
                      
                      <Link
                        to={`/post/${post.slug}`}
                        className="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center"
                      >
                        Read More
                        <ArrowRight className="ml-1 w-4 h-4" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
              
              <div className="text-center mt-12 sm:hidden">
                <Link
                  to="/blog"
                  className="btn-outline"
                >
                  View All Posts
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">No posts found.</p>
              <Link to="/admin/posts/new" className="btn-primary">
                Create Your First Post
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-purple-600 text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
            Join our community of developers and stay updated with the latest trends in technology and web development.
          </p>
          <Link
            to="/register"
            className="btn bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3"
          >
            Get Started Today
          </Link>
        </div>
      </section>
    </>
  )
}