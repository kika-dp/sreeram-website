# Strapi Content Types Configuration

This document provides detailed instructions for creating all content types in Strapi for the Positivus website.

## Content Types to Create

### 1. Navigation Link (Collection Type)

**Display Name:** Navigation Link

**Fields:**
- `label` (Text, Required) - Menu item label
- `href` (Text, Required) - URL path
- `isRoute` (Boolean, Required, Default: true) - Whether it's an internal route
- `order` (Number, Required) - Display order

### 2. Service (Collection Type)

**Display Name:** Service

**Fields:**
- `title` (JSON, Required) - Array of title parts: `["Part 1", "Part 2"]`
- `bgColor` (Text, Required) - Tailwind background color class
- `titleBgColor` (Text, Required) - Tailwind background color for title
- `image` (Media, Single, Required) - Service illustration
- `width` (Text, Required, Default: "210px") - Image width
- `height` (Text, Required, Default: "166.05px") - Image height
- `buttonTextColor` (Text, Optional) - Tailwind text color class
- `order` (Number, Required) - Display order

**Predefined Values:**
- bgColor: `bg-[#F3F3F3]`, `bg-[#B9FF66]`, `bg-[#191A23]`
- titleBgColor: `bg-[#B9FF66]`, `bg-white`
- buttonTextColor: `text-black`, `text-white`

### 3. Case Study (Collection Type)

**Display Name:** Case Study

**Fields:**
- `title` (Text, Required) - Case study title
- `description` (Long text, Required) - Success story description
- `link` (Text, Optional) - Link text (default: "Learn more")
- `order` (Number, Required) - Display order

### 4. Testimonial (Collection Type)

**Display Name:** Testimonial

**Fields:**
- `text` (Long text, Required) - Testimonial quote
- `author` (Text, Required) - Client name
- `role` (Text, Required) - Client position/title

### 5. Team Member (Collection Type)

**Display Name:** Team Member

**Fields:**
- `name` (Text, Required) - Member name
- `role` (Text, Required) - Job title
- `description` (Long text, Required) - Bio description
- `image` (Media, Single, Required) - Profile photo
- `order` (Number, Required) - Display order

### 6. Blog Post (Collection Type)

**Display Name:** Blog Post

**Fields:**
- `title` (Text, Required) - Post title
- `slug` (UID, Required) - URL slug (uses title)
- `content` (Rich text, Required) - Full post content
- `excerpt` (Text, Required) - Short description
- `author` (Text, Required) - Author name
- `image` (Media, Single, Required) - Featured image
- `category` (Text, Required) - Post category
- `publishedAt` (DateTime, Required) - Publication date

### 7. Home Page (Single Type)

**Display Name:** Home Page

**Fields:**
- `heroTitle` (Text, Required)
- `heroDescription` (Long text, Required)
- `heroButtonText` (Text, Required)
- `heroImage` (Media, Single, Required)
- `servicesTitle` (Text, Required)
- `servicesDescription` (Long text, Required)
- `caseStudiesTitle` (Text, Required)
- `caseStudiesDescription` (Long text, Required)
- `testimonialsTitle` (Text, Required)
- `testimonialsDescription` (Long text, Required)
- `ctaTitle` (Text, Required)
- `ctaDescription` (Long text, Required)
- `ctaButtonText` (Text, Required)
- `ctaImage` (Media, Single, Required)

### 8. About Page (Single Type)

**Display Name:** About Page

**Fields:**
- `heroTitle` (Text, Required)
- `heroDescription` (Long text, Required)
- `heroImage` (Media, Single, Required)
- `impactTitle` (Text, Required)
- `impactDescription` (Long text, Required)
- `stats` (Component, Repeatable) - Stats component
- `journeyTitle` (Text, Required)
- `journeyDescription` (Long text, Required)
- `coreValuesTitle` (Text, Required)
- `coreValuesDescription` (Long text, Required)
- `ctaTitle` (Text, Required)
- `ctaDescription` (Long text, Required)
- `ctaButtonText` (Text, Required)
- `ctaImage` (Media, Single, Required)

**Create Component: StatsItem**
- `label` (Text)
- `value` (Text)

### 9. Services Page (Single Type)

**Display Name:** Services Page

**Fields:**
- `heroTitle` (Text, Required)
- `heroDescription` (Long text, Required)
- `heroImage` (Media, Single, Required)
- `description` (Long text, Required)
- `processTitle` (Text, Required)
- `processDescription` (Long text, Required)
- `otherServicesTitle` (Text, Required)
- `otherServicesDescription` (Long text, Required)
- `ctaTitle` (Text, Required)
- `ctaDescription` (Long text, Required)
- `ctaButtonText` (Text, Required)
- `ctaImage` (Media, Single, Required)

### 10. Pricing Page (Single Type)

**Display Name:** Pricing Page

**Fields:**
- `heroTitle` (Text, Required)
- `heroDescription` (Long text, Required)
- `faqTitle` (Text, Required)

### 11. Pricing Plan (Collection Type)

**Display Name:** Pricing Plan

**Fields:**
- `name` (Text, Required) - Plan name
- `price` (Text, Required) - Price string (e.g., "$500")
- `period` (Text, Required) - Billing period (e.g., "/month")
- `features` (JSON, Required) - Array of feature strings
- `isPopular` (Boolean, Required) - Highlight this plan
- `bgColor` (Text, Required) - Tailwind background class
- `textColor` (Text, Required) - Tailwind text color class
- `borderColor` (Text, Required) - Tailwind border color class
- `shadowColor` (Text, Required) - Tailwind shadow class
- `buttonBgColor` (Text, Optional) - Tailwind button background
- `buttonTextColor` (Text, Optional) - Tailwind button text color
- `order` (Number, Required) - Display order

## Permissions Setup

After creating content types, configure permissions:

1. Go to **Settings → Roles → Public**
2. Enable permissions for all content types:
   - Navigation Link: `find`, `findOne`
   - Service: `find`, `findOne`
   - Case Study: `find`, `findOne`
   - Testimonial: `find`, `findOne`
   - Team Member: `find`, `findOne`
   - Blog Post: `find`, `findOne`
   - Home Page: `find`, `findOne`
   - About Page: `find`, `findOne`
   - Services Page: `find`, `findOne`
   - Pricing Page: `find`, `findOne`
   - Pricing Plan: `find`, `findOne`

## CORS Configuration

Update `config/middlewares.js`:

```javascript
module.exports = {
  settings: {
    cors: {
      enabled: true,
      headers: ['Content-Type', 'Authorization', 'Origin', 'Accept'],
      origin: ['http://localhost:5173', 'http://localhost:3000', 'http://localhost:5174']
    },
  },
};
```

## Initial Data

Start by adding:

1. **5 Navigation Links** - Menu items
2. **6 Services** - Your service offerings
3. **3 Case Studies** - Success stories
4. **3+ Testimonials** - Client feedback
5. **6 Team Members** - Your team
6. **Multiple Blog Posts** - Your blog content
7. **3 Pricing Plans** - Your pricing tiers
8. **Page Content** - One entry for each page

## Image Guidelines

When uploading images:

- **Services**: Use SVG or PNG illustrations
- **Team Members**: Use square headshots (recommended 400x400px)
- **Blog Posts**: Use featured images (recommended 1200x630px)
- **Hero Images**: Use large banners (recommended 1920x1080px)

## Notes

- All collections should have an `order` field for manual sorting
- Use UID fields for slugs and URLs
- Required fields are marked
- Use JSON fields for arrays/lists
- Use Rich text for blog post content
- Use Long text for descriptions

## Next Steps

After creating these content types and adding data:

1. Test API endpoints in browser: `http://localhost:1337/api/services`
2. Verify images are accessible
3. Check CORS settings if requests fail
4. Start adding content through the admin panel

