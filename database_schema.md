# PocketBase Database Schema

## Collections

### 1. users (Built-in PocketBase collection - extended)
```javascript
{
  id: "string", // Auto-generated
  email: "string", // Required, unique
  password: "string", // Hashed
  name: "string", // Display name
  avatar: "file", // Profile picture
  role: "string", // "admin" | "editor" | "contributor"
  bio: "text", // Author bio
  social_links: "json", // {twitter: "", linkedin: "", website: ""}
  created: "datetime", // Auto
  updated: "datetime", // Auto
  verified: "boolean", // Email verification
  active: "boolean" // Account status
}
```

### 2. categories
```javascript
{
  id: "string", // Auto-generated
  name: "string", // Required, unique
  slug: "string", // URL-friendly, unique
  description: "text", // Optional description
  color: "string", // Hex color for UI
  parent: "relation(categories)", // For hierarchical categories
  seo_title: "string", // Custom SEO title
  seo_description: "text", // Meta description
  created: "datetime", // Auto
  updated: "datetime" // Auto
}
```

### 3. tags
```javascript
{
  id: "string", // Auto-generated
  name: "string", // Required, unique
  slug: "string", // URL-friendly, unique
  description: "text", // Optional
  color: "string", // Hex color for UI
  usage_count: "number", // Cached count of posts using this tag
  created: "datetime", // Auto
  updated: "datetime" // Auto
}
```

### 4. posts
```javascript
{
  id: "string", // Auto-generated
  title: "string", // Required
  slug: "string", // URL-friendly, unique
  content: "text", // Markdown content
  excerpt: "text", // Manual or auto-generated
  featured_image: "file", // Hero image
  status: "string", // "draft" | "published" | "scheduled"
  author: "relation(users)", // Post author
  category: "relation(categories)", // Primary category
  tags: "relation(tags)", // Many-to-many
  
  // SEO fields
  seo_title: "string", // Custom title tag
  seo_description: "text", // Meta description
  canonical_url: "url", // Custom canonical URL
  
  // Scheduling
  published_at: "datetime", // Publication date
  scheduled_for: "datetime", // Future publication
  
  // Stats (cached)
  view_count: "number", // Page views
  comment_count: "number", // Number of comments
  reading_time: "number", // Estimated minutes
  
  // Timestamps
  created: "datetime", // Auto
  updated: "datetime" // Auto
}
```

### 5. comments
```javascript
{
  id: "string", // Auto-generated
  post: "relation(posts)", // Parent post
  parent: "relation(comments)", // For nested replies
  
  // Author info (for non-registered users)
  author_name: "string", // Required
  author_email: "email", // Required
  author_website: "url", // Optional
  author_ip: "string", // For moderation
  
  // Content
  content: "text", // Comment text
  status: "string", // "pending" | "approved" | "spam" | "rejected"
  
  // Moderation
  moderator: "relation(users)", // Who approved/rejected
  moderated_at: "datetime", // When moderated
  
  // Timestamps
  created: "datetime", // Auto
  updated: "datetime" // Auto
}
```

### 6. site_settings
```javascript
{
  id: "string", // Auto-generated
  key: "string", // Setting key, unique
  value: "json", // Setting value (flexible type)
  type: "string", // "string" | "number" | "boolean" | "json"
  description: "text", // Admin description
  category: "string", // "general" | "seo" | "social" | "newsletter"
  updated: "datetime" // Auto
}
```

## Example Site Settings Records

```javascript
// General Settings
{key: "site_title", value: "My Awesome Blog", type: "string", category: "general"}
{key: "site_description", value: "A blog about...", type: "string", category: "general"}
{key: "posts_per_page", value: 10, type: "number", category: "general"}

// SEO Settings
{key: "default_meta_description", value: "Default description", type: "string", category: "seo"}
{key: "google_analytics_id", value: "GA_MEASUREMENT_ID", type: "string", category: "seo"}

// Social Media
{key: "twitter_handle", value: "@myblog", type: "string", category: "social"}
{key: "facebook_page", value: "https://facebook.com/...", type: "string", category: "social"}

// Newsletter
{key: "convertkit_form_id", value: "1234567", type: "string", category: "newsletter"}
{key: "newsletter_popup_enabled", value: true, type: "boolean", category: "newsletter"}
```

## Relations Summary

- **posts** → **users** (author): Many-to-One
- **posts** → **categories** (category): Many-to-One  
- **posts** → **tags**: Many-to-Many
- **comments** → **posts**: Many-to-One
- **comments** → **comments** (parent): One-to-Many (self-referencing)
- **categories** → **categories** (parent): One-to-Many (self-referencing)

## Indexes for Performance

```sql
-- Posts table indexes
CREATE INDEX idx_posts_status ON posts(status);
CREATE INDEX idx_posts_published_at ON posts(published_at);
CREATE INDEX idx_posts_author ON posts(author);
CREATE INDEX idx_posts_category ON posts(category);
CREATE INDEX idx_posts_slug ON posts(slug);

-- Comments table indexes  
CREATE INDEX idx_comments_post ON comments(post);
CREATE INDEX idx_comments_status ON comments(status);
CREATE INDEX idx_comments_created ON comments(created);

-- Categories and tags
CREATE INDEX idx_categories_slug ON categories(slug);
CREATE INDEX idx_tags_slug ON tags(slug);
```
