# SEO Blog

A modern, SEO-optimized blog built with React, TypeScript, and PocketBase. This project provides a complete content management system with a focus on performance, SEO, and user experience.

## 🎯 Project Status

**Current Phase**: Foundation Complete - Moving to Authentication Implementation

- ✅ **Backend Infrastructure**: Complete (100%)
- ✅ **Frontend Structure**: Complete (100%)  
- 🔄 **Authentication System**: In Progress (20%)
- 📋 **Feature Implementation**: Next Phase

📋 **See [TASKS.md](./TASKS.md) for detailed progress tracking and sprint planning.**

## ✨ Features

### ✅ Implemented Features
- 🚀 **Modern React with TypeScript** - Type-safe development with latest React 18
- 📱 **Responsive Design** - Mobile-first design with Tailwind CSS and custom components
- 🔍 **SEO Foundation** - React Helmet setup with meta tag management and structured data
- 🗄️ **Complete PocketBase Backend** - All database collections with proper relations and security
- 👥 **Multi-Role Architecture** - Admin, Editor, Contributor roles with access control framework
- 🏗️ **Component Library** - Reusable UI components with consistent styling system
- 🎨 **Admin Panel Structure** - Complete admin interface with role-based navigation
- 🔐 **Authentication Framework** - Provider pattern with protected routes and role checks
- 🔍 **Advanced Search Modal** - Real-time search with history, suggestions, and popular posts
- 📧 **Newsletter Component** - Professional signup form ready for email service integration
- 🎨 **Professional UI** - Modern design system with Tailwind CSS and custom utilities
- 📱 **Mobile-First Design** - Fully responsive layout with mobile navigation

### 🔄 Currently In Development
- 🔐 **Authentication Pages** - Login and registration forms with validation
- 📝 **Post Content Management** - Rich text editor implementation
- 🏷️ **Category & Tag System** - CRUD operations for content organization

### 📋 Next Phase Features  
- 💬 **Comment System** - Nested comments with admin moderation tools
- 📊 **Admin Dashboard** - Analytics, metrics, and content management interface
- 🔍 **Full-Text Search** - Advanced search with filtering and faceted navigation
- 📧 **Newsletter Integration** - Email marketing automation with subscriber management
- 🎨 **Site Customization** - Theme management and configurable site settings
- 📈 **Analytics Integration** - Google Analytics, performance monitoring, and SEO tracking

## Tech Stack

### Frontend
- React 18
- TypeScript
- Tailwind CSS
- React Router DOM
- React Query
- React Hook Form
- React Helmet Async
- Lucide React (icons)

### Backend
- PocketBase
- Real-time database
- File storage
- User authentication
- Role-based access control

## Getting Started

### Prerequisites

- Node.js 18+ 
- PocketBase binary

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd seo-blog
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Download and set up PocketBase:
```bash
# Download PocketBase from https://pocketbase.io/docs/
# Place the binary in your project root or system PATH
```

5. Initialize PocketBase:
```bash
# Create pb_data directory
mkdir pb_data

# Start PocketBase (this will create the database)
pocketbase serve --dir=./pb_data --publicDir=./dist
```

6. Import the database schema:
```bash
# Import the schema using the PocketBase admin UI
# Or run the migration scripts in pb_schema.js and pb_seed_data.js
```

7. Start the development server:
```bash
npm run dev
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run pb:serve` - Start PocketBase server
- `npm run pb:migrate` - Run PocketBase migrations

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── layout/         # Layout components
│   └── ...
├── lib/                # Utilities and configurations
│   ├── auth/           # Authentication logic
│   └── pocketbase.ts   # PocketBase client setup
├── pages/              # Page components
│   ├── admin/          # Admin dashboard pages
│   ├── auth/           # Authentication pages
│   └── ...
├── types/              # TypeScript type definitions
└── styles/             # Global styles and Tailwind config
```

## Database Schema

The application uses the following PocketBase collections:

- **users** - User accounts with roles (admin, editor, contributor)
- **posts** - Blog posts with SEO fields
- **categories** - Hierarchical categories
- **tags** - Post tags with usage tracking
- **comments** - Comment system with moderation
- **site_settings** - Configurable site settings

See `database_schema.md` for detailed schema information.

## Deployment

### Frontend Deployment

1. Build the application:
```bash
npm run build
```

2. Deploy the `dist` folder to your hosting provider (Netlify, Vercel, etc.)

### Backend Deployment

1. Deploy PocketBase to your server
2. Copy your `pb_data` directory
3. Set up reverse proxy (nginx, Apache)
4. Configure SSL certificates

## Environment Variables

See `.env.example` for all available configuration options:

- `VITE_PB_URL` - PocketBase server URL
- `VITE_SITE_NAME` - Site name
- `VITE_SITE_URL` - Site URL for SEO
- `VITE_GA_MEASUREMENT_ID` - Google Analytics ID
- Newsletter and social media settings

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For questions or issues, please open a GitHub issue or contact the maintainers.