# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **monorepo** containing a Next.js 16 frontend with a Sanity Studio CMS. The project uses **npm workspaces** with two main packages:
- `frontend/` - Next.js 16 App Router application with real-time visual editing
- `studio/` - Sanity Studio v5 for content management

## Development Commands

### Running the Full Stack
```bash
# Start both frontend and studio concurrently
npm run dev

# Or run individually:
npm run dev:next    # Frontend only (http://localhost:3000)
npm run dev:studio  # Studio only (http://localhost:3333)
```

### Frontend Development
```bash
cd frontend
npm run dev          # Start dev server (runs typegen first)
npm run build        # Production build (runs typegen first)
npm run lint         # ESLint
npm run lint:fix     # ESLint with auto-fix
npm run type-check   # TypeScript type checking
npm run typegen      # Generate Sanity TypeScript types from schema
```

### Studio Development
```bash
cd studio
npm run dev               # Start studio dev server
npm run build             # Build studio for production
npm run deploy            # Deploy studio to Sanity's hosted environment
npm run extract-types     # Extract schema types (runs before build)
npm run type-check        # TypeScript type checking
```

### Root-level Commands
```bash
npm run format              # Format all files with Prettier
npm run import-sample-data  # Import sample dataset into Sanity
npm run lint                # Lint frontend workspace
npm run type-check          # Type-check all workspaces
```

## Architecture

### Monorepo Structure
- **Workspaces**: Defined in root `package.json`, managed by npm
- **Shared dependencies**: Installed at root, workspace-specific at workspace level
- **Type generation**: Both workspaces generate types from the Sanity schema

### Content Management Flow

1. **Schema Definition** (`studio/src/schemaTypes/`)
   - Document types: `page`, `post`, `person`
   - Singleton: `settings` (accessed via `siteSettings` ID)
   - Objects: `callToAction`, `infoSection`, `blockContent`, `button`, `link`
   - Schema changes are exported from `studio/src/schemaTypes/index.ts`

2. **Type Generation**
   - Studio runs `sanity schema extract` to create `schema.json`
   - Frontend runs `sanity typegen generate` to create `sanity.types.ts`
   - Both happen automatically in `predev` and `prebuild` scripts
   - Types are used throughout frontend for type-safe queries and components

3. **Draft & Publish Workflow**
   - Documents exist as drafts (prefix: `drafts.`) and published versions
   - Studio uses Presentation Tool for real-time visual editing
   - Frontend uses Live Content API for instant updates without rebuilds

### Frontend Architecture

**Data Fetching Pattern**:
- Uses `sanityFetch` from `frontend/sanity/lib/live.ts` for automatic revalidation
- Draft mode enabled via `/api/draft-mode/enable/route.ts`
- Client configured in `frontend/sanity/lib/client.ts` with Stega for overlays
- GROQ queries defined in `frontend/sanity/lib/queries.ts`

**Visual Editing Setup**:
- Uses `data-sanity` attributes (from `dataAttr` utility) for click-to-edit
- `useOptimistic` hook for instant UI updates during editing
- `SanityLive` component at layout level provides real-time sync
- Presentation Tool routes defined in `studio/sanity.config.ts`

**Page Builder Pattern**:
- Pages use `pageBuilder` array field for drag-and-drop sections
- `PageBuilder` component (`frontend/app/components/PageBuilder.tsx`) renders sections
- `BlockRenderer` component maps section types to React components
- Sections include: `callToAction`, `infoSection` (extensible)

**Routing**:
- Dynamic routes: `app/[slug]/page.tsx` for pages, `app/posts/[slug]/page.tsx` for posts
- Uses `slug.current` field from Sanity documents
- `resolveHref()` in studio config maps document types to URL patterns

### Studio Configuration

**Custom Structure** (`studio/src/structure/index.ts`):
- Pluralizes document type titles in sidebar
- Settings singleton accessible as "Site Settings"
- Disables `assist.instruction.context` from main list

**Presentation Tool**:
- Preview URL configurable via `SANITY_STUDIO_PREVIEW_URL` (default: localhost:3000)
- Main document resolver maps routes to GROQ filters
- Location resolver shows where content appears in the site

**Plugins**:
- `@sanity/assist` - AI-powered content assistance
- `@sanity/vision` - GROQ query testing
- `sanity-plugin-asset-source-unsplash` - Unsplash integration
- `presentationTool` - Visual editing interface

### Environment Variables

**Required for Studio** (`studio/.env` or env vars):
- `SANITY_STUDIO_PROJECT_ID` - Project ID
- `SANITY_STUDIO_DATASET` - Dataset name (default: production)
- `SANITY_STUDIO_PREVIEW_URL` - Frontend URL for previews

**Required for Frontend** (`frontend/.env.local`):
- `NEXT_PUBLIC_SANITY_PROJECT_ID` - Project ID (must match studio)
- `NEXT_PUBLIC_SANITY_DATASET` - Dataset name (must match studio)
- `NEXT_PUBLIC_SANITY_STUDIO_URL` - Studio URL for edit links (default: localhost:3333)
- `NEXT_PUBLIC_SANITY_API_VERSION` - API version (default: 2025-09-25)
- `SANITY_API_READ_TOKEN` - Read token for draft content (private datasets)

### Key Patterns

**Adding a New Document Type**:
1. Create schema in `studio/src/schemaTypes/documents/yourType.ts`
2. Export from `studio/src/schemaTypes/index.ts`
3. Run `npm run dev` in both workspaces to regenerate types
4. Add route pattern to `resolveHref()` in `studio/sanity.config.ts`
5. Add presentation tool resolver for the new document type
6. Create frontend route component if needed

**Adding a Page Builder Block**:
1. Create schema in `studio/src/schemaTypes/objects/yourBlock.ts`
2. Export from schema index
3. Add to `page.ts` schema's `pageBuilder` field options
4. Create React component in `frontend/app/components/YourBlock.tsx`
5. Add mapping in `BlockRenderer.tsx`
6. Optional: Add thumbnail to `studio/static/page-builder-thumbnails/`

**Querying Sanity Data**:
```typescript
import {sanityFetch} from '@/sanity/lib/live'

const {data} = await sanityFetch({
  query: `*[_type == "post" && slug.current == $slug][0]`,
  params: {slug},
})
```

**Visual Editing Overlay**:
```typescript
import {dataAttr} from '@/sanity/lib/utils'

<div data-sanity={dataAttr({id: doc._id, type: doc._type, path: 'fieldName'}).toString()}>
```

### Important Notes

- **Type Safety**: Always run `typegen` after schema changes before using new fields
- **Draft Mode**: Frontend shows published content by default; draft mode required for previews
- **Image URLs**: Sanity images configured in `next.config.ts` remotePatterns
- **Styled Components**: `SC_DISABLE_SPEEDY=false` required for Sanity Studio compatibility
- **Reference Integrity**: Unpublishing/deleting documents with references requires removing references first
