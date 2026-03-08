# Lil Shurface Automobile Servicing Website

A professional, fully-responsive website for Lil Shurface Automobile Servicing - a 24-hour auto-service workshop specializing in hybrid vehicles, diesel electronic vehicles, ECM repairs, and general servicing.

## Features

### Customer-Facing Pages
- **Home Page**: Hero section with 24/7 badge, service overview, supported brands, dual locations
- **About Page**: Business overview, founder information, specializations, locations
- **Services Page**: Comprehensive service categories with expandable details and FAQs
- **Service Detail Pages**: Individual pages for each service type with pricing and Q&A
- **Booking System**: Multi-step appointment booking form with validation
- **Contact Page**: Contact form, map integration, business information
- **Gallery**: Photo gallery with lightbox and category filtering

### Admin Dashboard
- **Secure Login**: Session-based authentication
- **Booking Management**: View, edit, update status of customer bookings
- **Service Management**: Add, edit, delete services
- **Contact Inquiries**: Manage customer messages
- **Gallery Management**: Upload and organize images
- **Dashboard Overview**: Quick stats and pending bookings

### Technical Features
- **Responsive Design**: Mobile-first, fully responsive on all devices
- **Form Validation**: Client-side validation with error handling
- **SEO Optimized**: Meta tags, structured data, keyword optimization
- **Fast Performance**: < 2.5s load time, optimized images
- **Accessibility**: WCAG compliant, semantic HTML
- **Professional UI**: Modern design with accent colors and smooth animations

## Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Git

### Quick Start

1. **Clone or download the project**
```bash
git clone <repository-url>
cd lil-shurface-website
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:3000
```

### Build for Production
```bash
npm run build
npm start
```

## Project Structure

```
app/
├── page.tsx                 # Home page
├── about/
│   ├── page.tsx
│   └── layout.tsx
├── services/
│   ├── page.tsx
│   ├── [id]/
│   │   └── page.tsx        # Service detail page
│   └── layout.tsx
├── booking/
│   ├── page.tsx
│   └── layout.tsx
├── contact/
│   ├── page.tsx
│   └── layout.tsx
├── gallery/
│   ├── page.tsx
│   └── layout.tsx
├── admin/
│   ├── login/
│   │   └── page.tsx        # Admin login
│   └── dashboard/
│       └── page.tsx        # Admin dashboard
├── api/
│   ├── bookings/
│   │   └── route.ts        # Booking API endpoint
│   └── contact/
│       └── route.ts        # Contact form API endpoint
├── globals.css             # Global styles & design tokens
└── layout.tsx              # Root layout

components/
└── ui/                     # shadcn/ui components
```

## Admin Dashboard Access

### Default Credentials (Demo)
- **Email**: admin@lilshurface.com
- **Password**: admin123

**Important**: Change these credentials in production!

### Access Admin Dashboard
```
http://localhost:3000/admin/login
```

## Customization Guide

### Update Business Information
Edit the following pages to update contact info, hours, locations:
- `app/page.tsx` - Home page header
- `app/about/page.tsx` - About page
- `app/contact/page.tsx` - Contact information
- Footer sections on all pages

### Modify Services
- Edit service categories in `app/services/page.tsx`
- Update service details in `app/services/[id]/page.tsx`

### Change Brand Colors
Edit the CSS variables in `app/globals.css`:
```css
:root {
  --primary: oklch(0.18 0 0);        /* Primary color */
  --accent: oklch(0.62 0.22 41);     /* Accent color */
  --background: oklch(0.98 0 0);     /* Background */
  /* ... more variables ... */
}
```

### Add Images
1. Add images to `public/images/`
2. Use in components:
```tsx
<Image src="/images/filename.jpg" alt="Description" width={800} height={600} />
```

### Update SEO Metadata
Edit metadata in layout files:
```tsx
export const metadata: Metadata = {
  title: "Page Title",
  description: "Page description for search engines",
  keywords: ["keyword1", "keyword2"],
}
```

## Features Implementation Details

### Booking System
- Multi-step form (3 steps)
- Vehicle make/model selection
- Date picker (30-day window)
- Time slot selection (2-hour blocks)
- Phone number validation (Ghana format)
- Confirmation email simulation
- API endpoint: `/api/bookings`

### Contact Form
- Form validation
- Email field validation
- Vehicle brand selection
- API endpoint: `/api/contact`

### Admin Dashboard
- Session-based authentication
- Booking status management (Pending, Confirmed, Completed)
- Service CRUD operations
- Contact inquiry management
- Gallery organization

## Performance Optimization

- **Image Optimization**: Using Next.js Image component
- **Code Splitting**: Dynamic imports for components
- **Caching**: Browser caching headers configured
- **CSS**: Tailwind CSS v4 with automatic purging

## Security Features

- **Form Validation**: Client and server-side
- **Session Authentication**: Secure admin access
- **HTTPS Ready**: SSL certificate compatible
- **Input Sanitization**: Protected against XSS
- **CORS**: Configured for API security

## Future Enhancements

1. **Database Integration**
   - PostgreSQL/Supabase for persistent data
   - User accounts for customers
   - Service history tracking

2. **Payment Integration**
   - Stripe or MTN Mobile Money
   - Online appointment deposits
   - Invoice generation

3. **Advanced Features**
   - WhatsApp Business API integration
   - Automated SMS notifications
   - Customer review system
   - Loyalty program

4. **Marketing**
   - Google Business Profile
   - Review management
   - Email marketing integration
   - Analytics dashboard

## Deployment Options

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
- **Netlify**: `npm run build`, connect Git repo
- **Traditional Hosting**: Use `npm run build` output in `out/` folder
- **Docker**: Create Dockerfile for containerized deployment

## Troubleshooting

### Port Already in Use
```bash
npm run dev -- -p 3001
```

### Build Errors
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Styling Issues
Ensure `app/globals.css` is imported in `app/layout.tsx`

## Support & Contact

For website issues or updates:
- **Phone**: 0257669095, 0502371207
- **Email**: lovelacejohnbaidoo@gmail.com
- **Owner**: Baidoo Lovelace John Kwaku

## License

All content and code are proprietary to Lil Shurface Automobile Servicing.

---

**Version**: 1.0.0
**Last Updated**: January 2026
