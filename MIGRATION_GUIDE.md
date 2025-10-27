# Migration Guide: Converting Static to Dynamic Content

This guide will help you migrate from static content to Strapi-powered dynamic content.

## Overview

The project now supports **two modes**:
1. **Static Mode** (Current) - Hardcoded content in components
2. **Dynamic Mode** - Content fetched from Strapi CMS

## Quick Migration Steps

### Step 1: Choose Your Approach

You have two options:

#### Option A: Keep Static Content (Current)
- Continue using existing components
- Content is hardcoded
- No CMS setup needed

#### Option B: Use Dynamic Content (Recommended)
- Setup Strapi CMS
- Content managed through admin panel
- Full control over content without code changes

### Step 2: Set Up Strapi (For Dynamic Mode)

```bash
# Run the setup script
./setup-strapi.sh

# Or manually
npx create-strapi-app@latest positvus-cms --quickstart
```

### Step 3: Create Content Types in Strapi

Follow the content structure defined in `STRAPI_SETUP.md`.

### Step 4: Update Components to Use Hooks

Replace static content with dynamic hooks:

**Before (Static):**
```typescript
import React, { useState } from "react";

const services = [
  { title: ["Service", "1"], ... }
];

export const Home = () => {
  return <div>{services.map(...)}</div>;
};
```

**After (Dynamic):**
```typescript
import React, { useState } from "react";
import { useServices } from "../../hooks/useStrapiContent";
import { ContentLoader } from "../../components/ContentLoader";

export const Home = () => {
  const { services, loading, error } = useServices();

  if (loading) return <ContentLoader loading={loading} error={error} />;

  return <div>{services.map(...)}</div>;
};
```

## Component-by-Component Migration

### 1. Navigation Links

**File:** `src/components/ResponsiveNav.tsx`

```typescript
// Add import
import { useNavigationLinks } from "../hooks/useStrapiContent";

// In component
const { links, loading } = useNavigationLinks();
```

### 2. Services

**File:** `src/screens/Home/Home.tsx`

```typescript
// Replace static array with hook
const { services, loading } = useServices();

// Handle images from Strapi
const imageUrl = service.image?.data?.attributes?.url 
  ? `${import.meta.env.VITE_STRAPI_URL}${service.image.data.attributes.url}`
  : '/placeholder.svg';
```

### 3. Case Studies

```typescript
const { caseStudies, loading } = useCaseStudies();
```

### 4. Testimonials

```typescript
const { testimonials, loading } = useTestimonials();
```

### 5. Team Members

```typescript
const { team, loading } = useTeamMembers();
```

## Example: Complete Migration

See `src/screens/Home/HomeDynamic.tsx` for a complete example of a migrated component.

## Image Handling

When using Strapi media:

```typescript
// Get image URL from Strapi response
const getImageUrl = (image) => {
  if (!image?.data?.attributes?.url) return '/fallback.svg';
  
  const baseUrl = import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337';
  return `${baseUrl}${image.data.attributes.url}`;
};

// Usage
<img src={getImageUrl(service.image)} alt="Service" />
```

## Environment Variables

Create a `.env` file:

```env
# Development
VITE_STRAPI_URL=http://localhost:1337

# Production (update with your production URL)
VITE_STRAPI_URL=https://your-strapi-domain.com
```

## Testing Dynamic Content

1. **Without Strapi running:**
   - App will use fallback static content
   - No errors thrown

2. **With Strapi running:**
   - App fetches live content
   - Changes in Strapi reflect immediately

## Rollback Strategy

To rollback to static content:

1. Use original components (without hooks)
2. Content types already exist in code
3. No breaking changes

## Benefits of Dynamic Mode

✅ **No Code Changes** - Update content through admin panel
✅ **Multiple Environments** - Different content for dev/staging/prod
✅ **Version Control** - Content history in Strapi
✅ **Team Collaboration** - Non-developers can update content
✅ **Flexible** - Add/edit/remove content without deployment

## Troubleshooting

### Content Not Loading

1. Check Strapi server is running
2. Verify `.env` file has correct URL
3. Check browser console for errors
4. Verify API permissions in Strapi

### Images Not Displaying

1. Check CORS settings in Strapi
2. Verify image fields are populated
3. Check image URLs in browser console

### Fallback Content Showing

This is expected behavior when Strapi is unavailable. The app gracefully falls back to static content.

## Next Steps

1. ✅ Set up Strapi CMS
2. ✅ Create content types
3. ✅ Add initial content
4. ✅ Test dynamic loading
5. ✅ Deploy to production

For production deployment, update `VITE_STRAPI_URL` to your production Strapi instance.

