// PocketBase Seed Data
// This file contains initial data for the blog application

migrate((db) => {
  // Seed site_settings with default values
  const siteSettings = [
    // General Settings
    {
      key: "site_title",
      value: "My Awesome Blog",
      type: "string",
      category: "general",
      description: "The main title of the website"
    },
    {
      key: "site_description",
      value: "A blog about technology, web development, and digital innovation",
      type: "string",
      category: "general",
      description: "Site description used in meta tags and homepage"
    },
    {
      key: "site_logo",
      value: "",
      type: "string",
      category: "general",
      description: "URL to site logo image"
    },
    {
      key: "posts_per_page",
      value: 10,
      type: "number",
      category: "general",
      description: "Number of posts to display per page"
    },
    {
      key: "comments_enabled",
      value: true,
      type: "boolean",
      category: "general",
      description: "Enable/disable comments on posts"
    },
    {
      key: "comment_moderation",
      value: true,
      type: "boolean",
      category: "general",
      description: "Require moderation for comments"
    },

    // SEO Settings
    {
      key: "default_meta_description",
      value: "A blog about technology, web development, and digital innovation. Stay updated with the latest trends and tutorials.",
      type: "string",
      category: "seo",
      description: "Default meta description for pages without custom descriptions"
    },
    {
      key: "google_analytics_id",
      value: "",
      type: "string",
      category: "seo",
      description: "Google Analytics Measurement ID"
    },
    {
      key: "google_search_console",
      value: "",
      type: "string",
      category: "seo",
      description: "Google Search Console verification code"
    },
    {
      key: "robots_txt",
      value: "User-agent: *\nAllow: /\n\nSitemap: /sitemap.xml",
      type: "string",
      category: "seo",
      description: "Content for robots.txt file"
    },

    // Social Media Settings
    {
      key: "twitter_handle",
      value: "",
      type: "string",
      category: "social",
      description: "Twitter handle (without @)"
    },
    {
      key: "facebook_page",
      value: "",
      type: "string",
      category: "social",
      description: "Facebook page URL"
    },
    {
      key: "linkedin_profile",
      value: "",
      type: "string",
      category: "social",
      description: "LinkedIn profile URL"
    },
    {
      key: "github_profile",
      value: "",
      type: "string",
      category: "social",
      description: "GitHub profile URL"
    },
    {
      key: "social_sharing_enabled",
      value: true,
      type: "boolean",
      category: "social",
      description: "Enable social sharing buttons on posts"
    },

    // Newsletter Settings
    {
      key: "newsletter_enabled",
      value: false,
      type: "boolean",
      category: "newsletter",
      description: "Enable newsletter subscription"
    },
    {
      key: "newsletter_provider",
      value: "mailchimp",
      type: "string",
      category: "newsletter",
      description: "Newsletter service provider (mailchimp, convertkit, etc.)"
    },
    {
      key: "newsletter_api_key",
      value: "",
      type: "string",
      category: "newsletter",
      description: "API key for newsletter service"
    },
    {
      key: "newsletter_list_id",
      value: "",
      type: "string",
      category: "newsletter",
      description: "Newsletter list/audience ID"
    },
    {
      key: "newsletter_popup_enabled",
      value: false,
      type: "boolean",
      category: "newsletter",
      description: "Show newsletter signup popup"
    },
    {
      key: "newsletter_popup_delay",
      value: 30,
      type: "number",
      category: "newsletter",
      description: "Delay before showing popup (seconds)"
    }
  ];

  // Insert settings
  for (const setting of siteSettings) {
    const record = new Record(dao.findCollectionByNameOrId("site_settings"));
    record.load({
      key: setting.key,
      value: setting.value,
      type: setting.type,
      category: setting.category,
      description: setting.description
    });
    dao.saveRecord(record);
  }

  // Create default categories
  const defaultCategories = [
    {
      name: "Technology",
      slug: "technology",
      description: "Posts about technology trends and innovations",
      color: "#3B82F6",
      seo_title: "Technology Articles",
      seo_description: "Latest technology trends, innovations, and insights"
    },
    {
      name: "Web Development",
      slug: "web-development",
      description: "Web development tutorials and best practices",
      color: "#10B981",
      seo_title: "Web Development Tutorials",
      seo_description: "Learn web development with tutorials and best practices"
    },
    {
      name: "Programming",
      slug: "programming",
      description: "Programming languages, frameworks, and coding tips",
      color: "#8B5CF6",
      seo_title: "Programming Guides",
      seo_description: "Programming tutorials, tips, and coding best practices"
    },
    {
      name: "Design",
      slug: "design",
      description: "UI/UX design principles and trends",
      color: "#F59E0B",
      seo_title: "Design Articles",
      seo_description: "UI/UX design principles, trends, and creative inspiration"
    }
  ];

  for (const category of defaultCategories) {
    const record = new Record(dao.findCollectionByNameOrId("categories"));
    record.load(category);
    dao.saveRecord(record);
  }

  // Create default tags
  const defaultTags = [
    { name: "JavaScript", slug: "javascript", description: "JavaScript programming language", color: "#F7DF1E" },
    { name: "React", slug: "react", description: "React framework", color: "#61DAFB" },
    { name: "Vue.js", slug: "vuejs", description: "Vue.js framework", color: "#4FC08D" },
    { name: "Node.js", slug: "nodejs", description: "Node.js runtime", color: "#339933" },
    { name: "CSS", slug: "css", description: "Cascading Style Sheets", color: "#1572B6" },
    { name: "HTML", slug: "html", description: "HyperText Markup Language", color: "#E34F26" },
    { name: "TypeScript", slug: "typescript", description: "TypeScript programming language", color: "#3178C6" },
    { name: "Python", slug: "python", description: "Python programming language", color: "#3776AB" },
    { name: "Tutorial", slug: "tutorial", description: "Step-by-step guides", color: "#6366F1" },
    { name: "Tips", slug: "tips", description: "Helpful tips and tricks", color: "#EC4899" }
  ];

  for (const tag of defaultTags) {
    const record = new Record(dao.findCollectionByNameOrId("tags"));
    record.load({
      ...tag,
      usage_count: 0
    });
    dao.saveRecord(record);
  }
});