# Strapi CMS Setup Guide

This project uses Strapi as a headless CMS to manage all dynamic content.

## Quick Start

### 1. Install Strapi

```bash
npx create-strapi-app@latest positvus-cms --quickstart
```

Or if you prefer using yarn:
```bash
yarn create strapi-app positvus-cms --quickstart
```

### 2. Create Content Types in Strapi

Once your Strapi instance is running at `http://localhost:1337`, you need to create the following content types:

#### Navigation Link
- Label (Text)
- Href (Text)
- Is Route (Boolean)
- Order (Number)

#### Service
- Title (Component with 2 Text fields)
- Background Color (Text)
- Title Background Color (Text)
- Image (Media)
- Width (Text, default: "210px")
- Height (Text, default: "166.05px")
- Button Text Color (Text, optional)
- Order (Number)

#### Case Study
- Title (Text)
- Description (Long text)
- Link (Text, optional)
- Order (Number)

#### Testimonial
- Text (Long text)
- Author (Text)
- Role (Text)

#### Team Member
- Name (Text)
- Role (Text)
- Description (Long text)
- Image (Media)
- Order (Number)

### 3. Configure Permissions

In Strapi Admin Panel:
1. Go to Settings → Roles → Public
2. Enable the following permissions:
   - `find` and `findOne` for all content types

### 4. Set Up Environment Variables

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update the Strapi URL in `.env`:
```env
VITE_STRAPI_URL=http://localhost:1337
```

### 5. Install Dependencies

```bash
npm install
```

### 6. Run the Application

```bash
# Terminal 1: Run Strapi CMS
cd positvus-cms
npm run develop

# Terminal 2: Run React App
npm run dev
```

## Content Management

### Adding Content

1. Navigate to `http://localhost:1337/admin`
2. Log in with your admin credentials
3. Create entries for:
   - Navigation Links
   - Services
   - Case Studies
   - Testimonials
   - Team Members

### Image Handling

When uploading images in Strapi:
- The `url` field will be automatically populated
- Images are served from your Strapi instance
- Make sure to populate the image relation in Strapi

### Ordering Content

Most content types have an `Order` field that determines display order. Set lower numbers for content that should appear first.

## API Response Format

The API expects responses in this format:

```json
{
  "data": [
    {
      "id": 1,
      "attributes": {
        "field": "value"
      }
    }
  ],
  "meta": {
    "pagination": {...}
  }
}
```

## Troubleshooting

### CORS Issues
If you encounter CORS errors, update your Strapi `config/middlewares.js`:
```javascript
module.exports = {
  settings: {
    cors: {
      origin: ['http://localhost:5173', 'http://localhost:3000'],
      credentials: true
    }
  }
};
```

### Images Not Loading
- Ensure images are properly uploaded to Strapi
- Check that the image field is properly populated
- Verify CORS settings allow image requests

### Content Not Updating
- Clear browser cache
- Ensure `useCdn: false` in strapi config for development
- Check Strapi server is running

## Production Deployment

### Deploy Strapi
1. Set up a PostgreSQL/MongoDB database
2. Configure environment variables
3. Deploy to your hosting provider
4. Update `VITE_STRAPI_URL` in your React app

### Deploy React App
1. Update `.env.production` with production Strapi URL
2. Build the app: `npm run build`
3. Deploy to your hosting provider

## API Endpoints

The following endpoints are used:
- `/api/navigation-links`
- `/api/services?populate=image`
- `/api/case-studies`
- `/api/testimonials`
- `/api/team-members?populate=image`

