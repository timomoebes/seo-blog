// PocketBase Schema Configuration
// This file contains the collection schemas for the blog application

migrate((db) => {
  // Create categories collection
  const categoriesCollection = new Collection({
    id: "categories",
    name: "categories",
    type: "base",
    system: false,
    schema: [
      {
        id: "name",
        name: "name",
        type: "text",
        system: false,
        required: true,
        unique: true,
        options: {
          min: 1,
          max: 100,
          pattern: ""
        }
      },
      {
        id: "slug",
        name: "slug",
        type: "text",
        system: false,
        required: true,
        unique: true,
        options: {
          min: 1,
          max: 100,
          pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$"
        }
      },
      {
        id: "description",
        name: "description",
        type: "text",
        system: false,
        required: false,
        options: {
          min: 0,
          max: 500
        }
      },
      {
        id: "color",
        name: "color",
        type: "text",
        system: false,
        required: false,
        options: {
          min: 0,
          max: 7,
          pattern: "^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$"
        }
      },
      {
        id: "parent",
        name: "parent",
        type: "relation",
        system: false,
        required: false,
        options: {
          collectionId: "categories",
          cascadeDelete: false,
          minSelect: null,
          maxSelect: 1,
          displayFields: ["name"]
        }
      },
      {
        id: "seo_title",
        name: "seo_title",
        type: "text",
        system: false,
        required: false,
        options: {
          min: 0,
          max: 60
        }
      },
      {
        id: "seo_description",
        name: "seo_description",
        type: "text",
        system: false,
        required: false,
        options: {
          min: 0,
          max: 160
        }
      }
    ],
    indexes: ["CREATE UNIQUE INDEX idx_categories_slug ON categories (slug)"],
    listRule: "",
    viewRule: "",
    createRule: "@request.auth.role = 'admin'",
    updateRule: "@request.auth.role = 'admin'",
    deleteRule: "@request.auth.role = 'admin'"
  });

  // Create tags collection
  const tagsCollection = new Collection({
    id: "tags",
    name: "tags",
    type: "base",
    system: false,
    schema: [
      {
        id: "name",
        name: "name",
        type: "text",
        system: false,
        required: true,
        unique: true,
        options: {
          min: 1,
          max: 50,
          pattern: ""
        }
      },
      {
        id: "slug",
        name: "slug",
        type: "text",
        system: false,
        required: true,
        unique: true,
        options: {
          min: 1,
          max: 50,
          pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$"
        }
      },
      {
        id: "description",
        name: "description",
        type: "text",
        system: false,
        required: false,
        options: {
          min: 0,
          max: 200
        }
      },
      {
        id: "color",
        name: "color",
        type: "text",
        system: false,
        required: false,
        options: {
          min: 0,
          max: 7,
          pattern: "^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$"
        }
      },
      {
        id: "usage_count",
        name: "usage_count",
        type: "number",
        system: false,
        required: false,
        options: {
          min: 0,
          max: null
        }
      }
    ],
    indexes: ["CREATE UNIQUE INDEX idx_tags_slug ON tags (slug)"],
    listRule: "",
    viewRule: "",
    createRule: "@request.auth.role = 'admin' || @request.auth.role = 'editor'",
    updateRule: "@request.auth.role = 'admin'",
    deleteRule: "@request.auth.role = 'admin'"
  });

  // Create posts collection
  const postsCollection = new Collection({
    id: "posts",
    name: "posts",
    type: "base",
    system: false,
    schema: [
      {
        id: "title",
        name: "title",
        type: "text",
        system: false,
        required: true,
        options: {
          min: 1,
          max: 200
        }
      },
      {
        id: "slug",
        name: "slug",
        type: "text",
        system: false,
        required: true,
        unique: true,
        options: {
          min: 1,
          max: 200,
          pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$"
        }
      },
      {
        id: "content",
        name: "content",
        type: "text",
        system: false,
        required: true,
        options: {
          min: 1,
          max: null
        }
      },
      {
        id: "excerpt",
        name: "excerpt",
        type: "text",
        system: false,
        required: false,
        options: {
          min: 0,
          max: 500
        }
      },
      {
        id: "featured_image",
        name: "featured_image",
        type: "file",
        system: false,
        required: false,
        options: {
          maxSelect: 1,
          maxSize: 5242880,
          mimeTypes: ["image/jpeg", "image/png", "image/webp"],
          thumbs: ["320x240", "640x480", "1200x800"]
        }
      },
      {
        id: "status",
        name: "status",
        type: "select",
        system: false,
        required: true,
        options: {
          maxSelect: 1,
          values: ["draft", "published", "scheduled"]
        }
      },
      {
        id: "author",
        name: "author",
        type: "relation",
        system: false,
        required: true,
        options: {
          collectionId: "_pb_users_auth_",
          cascadeDelete: false,
          minSelect: null,
          maxSelect: 1,
          displayFields: ["name", "email"]
        }
      },
      {
        id: "category",
        name: "category",
        type: "relation",
        system: false,
        required: true,
        options: {
          collectionId: "categories",
          cascadeDelete: false,
          minSelect: null,
          maxSelect: 1,
          displayFields: ["name"]
        }
      },
      {
        id: "tags",
        name: "tags",
        type: "relation",
        system: false,
        required: false,
        options: {
          collectionId: "tags",
          cascadeDelete: false,
          minSelect: null,
          maxSelect: null,
          displayFields: ["name"]
        }
      },
      {
        id: "seo_title",
        name: "seo_title",
        type: "text",
        system: false,
        required: false,
        options: {
          min: 0,
          max: 60
        }
      },
      {
        id: "seo_description",
        name: "seo_description",
        type: "text",
        system: false,
        required: false,
        options: {
          min: 0,
          max: 160
        }
      },
      {
        id: "canonical_url",
        name: "canonical_url",
        type: "url",
        system: false,
        required: false,
        options: {
          exceptDomains: null,
          onlyDomains: null
        }
      },
      {
        id: "published_at",
        name: "published_at",
        type: "date",
        system: false,
        required: false,
        options: {
          min: "",
          max: ""
        }
      },
      {
        id: "scheduled_for",
        name: "scheduled_for",
        type: "date",
        system: false,
        required: false,
        options: {
          min: "",
          max: ""
        }
      },
      {
        id: "view_count",
        name: "view_count",
        type: "number",
        system: false,
        required: false,
        options: {
          min: 0,
          max: null
        }
      },
      {
        id: "comment_count",
        name: "comment_count",
        type: "number",
        system: false,
        required: false,
        options: {
          min: 0,
          max: null
        }
      },
      {
        id: "reading_time",
        name: "reading_time",
        type: "number",
        system: false,
        required: false,
        options: {
          min: 1,
          max: null
        }
      }
    ],
    indexes: [
      "CREATE INDEX idx_posts_status ON posts (status)",
      "CREATE INDEX idx_posts_published_at ON posts (published_at)",
      "CREATE INDEX idx_posts_author ON posts (author)",
      "CREATE INDEX idx_posts_category ON posts (category)",
      "CREATE UNIQUE INDEX idx_posts_slug ON posts (slug)"
    ],
    listRule: "status = 'published' || (@request.auth.id != '' && (@request.auth.role = 'admin' || @request.auth.role = 'editor' || author = @request.auth.id))",
    viewRule: "status = 'published' || (@request.auth.id != '' && (@request.auth.role = 'admin' || @request.auth.role = 'editor' || author = @request.auth.id))",
    createRule: "@request.auth.id != '' && (@request.auth.role = 'admin' || @request.auth.role = 'editor' || @request.auth.role = 'contributor')",
    updateRule: "@request.auth.id != '' && (@request.auth.role = 'admin' || @request.auth.role = 'editor' || author = @request.auth.id)",
    deleteRule: "@request.auth.id != '' && (@request.auth.role = 'admin' || author = @request.auth.id)"
  });

  // Create comments collection
  const commentsCollection = new Collection({
    id: "comments",
    name: "comments",
    type: "base",
    system: false,
    schema: [
      {
        id: "post",
        name: "post",
        type: "relation",
        system: false,
        required: true,
        options: {
          collectionId: "posts",
          cascadeDelete: true,
          minSelect: null,
          maxSelect: 1,
          displayFields: ["title"]
        }
      },
      {
        id: "parent",
        name: "parent",
        type: "relation",
        system: false,
        required: false,
        options: {
          collectionId: "comments",
          cascadeDelete: false,
          minSelect: null,
          maxSelect: 1,
          displayFields: ["author_name"]
        }
      },
      {
        id: "author_name",
        name: "author_name",
        type: "text",
        system: false,
        required: true,
        options: {
          min: 1,
          max: 100
        }
      },
      {
        id: "author_email",
        name: "author_email",
        type: "email",
        system: false,
        required: true,
        options: {
          exceptDomains: null,
          onlyDomains: null
        }
      },
      {
        id: "author_website",
        name: "author_website",
        type: "url",
        system: false,
        required: false,
        options: {
          exceptDomains: null,
          onlyDomains: null
        }
      },
      {
        id: "author_ip",
        name: "author_ip",
        type: "text",
        system: false,
        required: false,
        options: {
          min: 0,
          max: 45
        }
      },
      {
        id: "content",
        name: "content",
        type: "text",
        system: false,
        required: true,
        options: {
          min: 1,
          max: 2000
        }
      },
      {
        id: "status",
        name: "status",
        type: "select",
        system: false,
        required: true,
        options: {
          maxSelect: 1,
          values: ["pending", "approved", "spam", "rejected"]
        }
      },
      {
        id: "moderator",
        name: "moderator",
        type: "relation",
        system: false,
        required: false,
        options: {
          collectionId: "_pb_users_auth_",
          cascadeDelete: false,
          minSelect: null,
          maxSelect: 1,
          displayFields: ["name", "email"]
        }
      },
      {
        id: "moderated_at",
        name: "moderated_at",
        type: "date",
        system: false,
        required: false,
        options: {
          min: "",
          max: ""
        }
      }
    ],
    indexes: [
      "CREATE INDEX idx_comments_post ON comments (post)",
      "CREATE INDEX idx_comments_status ON comments (status)",
      "CREATE INDEX idx_comments_created ON comments (created)"
    ],
    listRule: "status = 'approved' || (@request.auth.id != '' && (@request.auth.role = 'admin' || @request.auth.role = 'editor'))",
    viewRule: "status = 'approved' || (@request.auth.id != '' && (@request.auth.role = 'admin' || @request.auth.role = 'editor'))",
    createRule: "",
    updateRule: "@request.auth.id != '' && (@request.auth.role = 'admin' || @request.auth.role = 'editor')",
    deleteRule: "@request.auth.id != '' && (@request.auth.role = 'admin' || @request.auth.role = 'editor')"
  });

  // Create site_settings collection
  const siteSettingsCollection = new Collection({
    id: "site_settings",
    name: "site_settings",
    type: "base",
    system: false,
    schema: [
      {
        id: "key",
        name: "key",
        type: "text",
        system: false,
        required: true,
        unique: true,
        options: {
          min: 1,
          max: 100,
          pattern: "^[a-z0-9_]+$"
        }
      },
      {
        id: "value",
        name: "value",
        type: "json",
        system: false,
        required: true,
        options: {}
      },
      {
        id: "type",
        name: "type",
        type: "select",
        system: false,
        required: true,
        options: {
          maxSelect: 1,
          values: ["string", "number", "boolean", "json"]
        }
      },
      {
        id: "description",
        name: "description",
        type: "text",
        system: false,
        required: false,
        options: {
          min: 0,
          max: 200
        }
      },
      {
        id: "category",
        name: "category",
        type: "select",
        system: false,
        required: true,
        options: {
          maxSelect: 1,
          values: ["general", "seo", "social", "newsletter"]
        }
      }
    ],
    indexes: ["CREATE UNIQUE INDEX idx_site_settings_key ON site_settings (key)"],
    listRule: "",
    viewRule: "",
    createRule: "@request.auth.role = 'admin'",
    updateRule: "@request.auth.role = 'admin'",
    deleteRule: "@request.auth.role = 'admin'"
  });

  // Add collections to database
  dao.saveCollection(categoriesCollection);
  dao.saveCollection(tagsCollection);
  dao.saveCollection(postsCollection);
  dao.saveCollection(commentsCollection);
  dao.saveCollection(siteSettingsCollection);

  // Extend users collection with additional fields
  const usersCollection = dao.findCollectionByNameOrId("_pb_users_auth_");
  
  usersCollection.schema.addField(new SchemaField({
    id: "role",
    name: "role",
    type: "select",
    system: false,
    required: true,
    options: {
      maxSelect: 1,
      values: ["admin", "editor", "contributor"]
    }
  }));

  usersCollection.schema.addField(new SchemaField({
    id: "bio",
    name: "bio",
    type: "text",
    system: false,
    required: false,
    options: {
      min: 0,
      max: 500
    }
  }));

  usersCollection.schema.addField(new SchemaField({
    id: "social_links",
    name: "social_links",
    type: "json",
    system: false,
    required: false,
    options: {}
  }));

  usersCollection.schema.addField(new SchemaField({
    id: "active",
    name: "active",
    type: "bool",
    system: false,
    required: false,
    options: {}
  }));

  dao.saveCollection(usersCollection);
});