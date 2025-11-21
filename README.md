# Next.js Blog Application

A fully functional, production-ready blog application built with Next.js 14+, featuring a password-protected admin panel, rich text editing, and comprehensive SEO optimization.

## Features

### Public-Facing Blog
- **Homepage**: Featured and recent posts with responsive card layout
- **Blog Post Pages**: Full post view with rich text content, categories, tags, and comments
- **Categories & Tags**: Browse posts by category or tag
- **Search**: Real-time client-side search functionality
- **Comments**: Public comment submission with admin moderation
- **SEO Optimized**: Dynamic sitemap, robots.txt, and meta tags

### Admin Panel
- **Authentication**: Password-protected access using NextAuth.js
- **Dashboard**: Overview statistics (total posts, published, drafts, pending comments)
- **Post Management**: Create, edit, and delete blog posts
- **Rich Text Editor**: TipTap editor with formatting, images, and links
- **Category & Tag Management**: Create and organize content taxonomy
- **Comment Moderation**: Approve or reject user comments
- **Image Upload**: Cloudinary integration for featured images

## Technology Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 with custom dark theme
- **Database**: PostgreSQL with Prisma ORM (v5.22.0)
- **Authentication**: NextAuth.js (Credentials Provider)
- **Image Storage**: Cloudinary
- **Rich Text Editor**: TipTap
- **Icons**: React Icons
- **Utilities**: date-fns, bcryptjs, clsx, tailwind-merge
- **Notifications**: react-hot-toast

## Getting Started

### Prerequisites

-Node.js 18+ and npm
- PostgreSQL database
- Cloudinary account (for image uploads)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd harshit-blog
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   
   Create a `.env` file in the root directory with the following variables:
   
   ```env
   # Database
   DATABASE_URL="postgresql://user:password@localhost:5432/blog_db"
   
   # NextAuth
   NEXTAUTH_SECRET="your-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"
   
   # Admin Password (bcrypt hash)
   # Generate with: npx bcryptjs-cli hash "your-password" 10
   ADMIN_PASSWORD_HASH="$2a$10$..."
   
   # Cloudinary
   CLOUDINARY_CLOUD_NAME="your-cloud-name"
   CLOUDINARY_API_KEY="your-api-key"
   CLOUDINARY_API_SECRET="your-api-secret"
   ```

4. **Generate Admin Password Hash**
   ```bash
   npx bcryptjs-cli hash "your-password" 10
   ```

5. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Access the application**
   - Public site: `http://localhost:3000`
   - Admin panel: `http://localhost:3000/admin/login`

## Database Schema

The application uses the following Prisma models:

- **Post**: Blog posts with rich content, categories, tags, and SEO fields
- **Category**: Organize posts into categories
- **Tag**: Tag posts for better discoverability
- **Comment**: User comments with approval workflow
- **Admin**: Admin user authentication

## Project Structure

```
harshit-blog/
├── app/                      # Next.js App Router
│   ├── admin/               # Admin panel pages
│   ├── api/                 # API routes
│   ├── blog/                # Blog post pages
│   ├── category/            # Category pages
│   ├── tag/                 # Tag pages
│   ├── search/              # Search page
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   ├── sitemap.ts           # Dynamic sitemap
│   └── robots.ts            # Robots.txt
├── components/              # React components
│   ├── admin/               # Admin-specific components
│   ├── blog/                # Blog components
│   ├── layout/              # Layout components
│   └── providers/           # Context providers
├── lib/                     # Utility functions
│   ├── prisma.ts           # Prisma client
│   ├── cloudinary.ts       # Cloudinary config
│   └── utils.ts            # Helper functions
├── prisma/                  # Prisma schema
│   └── schema.prisma       # Database schema
├── public/                  # Static assets
└── package.json            # Dependencies
```

## Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Import your GitHub repository in Vercel
   - Add environment variables
   - Deploy

3. **Set up Database**
   - Use a PostgreSQL provider (e.g., Vercel Postgres, Supabase, Railway)
   - Update `DATABASE_URL` in Vercel environment variables
   - Run migrations: `npx prisma db push`

## Key Configuration

### Dark Theme Color Palette

- Background: `#282c33`
- Primary Text: `#ABB2BF`
- Headings: `#C778DD`
- Accent/Links: `#61DAFB`

### Important Notes

- All database-dependent pages use `export const dynamic = 'force-dynamic'` to prevent static generation at build time
- Prisma 5.22.0 is used for compatibility (Prisma 7 had breaking changes)
- The search page uses React Suspense for `useSearchParams()` compliance

## Next Steps

1. **Add Content**: Create your first blog post via the admin panel
2. **Customize**: Update colors, fonts, and layout to match your brand
3. **Add Features**: Implement reading time, view counter, related posts, RSS feed
4. **Analytics**: Integrate Google Analytics or similar
5. **Performance**: Add image optimization and lazy loading
6. **Testing**: Add unit and integration tests

## License

MIT

## Support

For issues and questions, please open a GitHub issue.
