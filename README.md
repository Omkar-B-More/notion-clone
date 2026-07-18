# Notion Clone

A full-stack, Notion-style notes application built with Next.js and Convex. Users can sign in, create nested documents, edit rich content with a block-based editor, add covers and icons, search their notes, archive/restore/delete them, and publish read-only public pages.

**Live Demo:** [https://note-app-psi-blush.vercel.app/]

Here is screenshot of this app 
[View App Screenshot](https://github.com/user-attachments/assets/cc2cbd5a-f76b-48c6-9b20-c4bc83693380)
[View App Screenshot](https://github.com/user-attachments/assets/77a8044f-245c-4323-b90e-7f10c0cd45ff)
## Features

- 🔐 **Authentication** — Secure sign-in and session management via Clerk
- 📝 **Rich Text Editing** — Notion-like block editor powered by BlockNote
- 🌲 **Nested Documents** — Organize notes in unlimited parent/child hierarchies
- 🖼️ **Covers & Icons** — Customize each document with a cover image and emoji icon
- 🔍 **Command Palette Search** — Quickly jump to any document with `Cmd+K` / `Ctrl+K`
- 🗑️ **Archive & Restore** — Soft-delete documents (with all descendants) and recover them
- 🌐 **Publishing** — Share any document as a public, read-only page
- ⚡ **Real-Time Sync** — Powered by Convex's reactive database — no manual refreshing
- 🌗 **Dark Mode** — Light, dark, and system theme support

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js](https://nextjs.org/) 16 |
| UI Library | [React](https://react.dev/) 19 |
| Language | TypeScript |
| Authentication | [Clerk](https://clerk.com/) |
| Backend / Database | [Convex](https://www.convex.dev/) (real-time, serverless) |
| Editor | [BlockNote](https://www.blocknotejs.org/) |
| File Storage | [EdgeStore](https://edgestore.dev/) |
| Styling | Tailwind CSS + shadcn/ui + Radix UI |
| Local State | Zustand |
| Notifications | Sonner |

This project does **not** use a traditional Express-style backend. All backend logic — data storage, authorization, and real-time updates — is handled by Convex functions in the `convex/` directory.

## Architecture Overview

```
User signs in with Clerk
        ↓
Clerk creates an authenticated session
        ↓
ConvexProviderWithClerk forwards the identity to Convex
        ↓
Convex functions authorize and store data
        ↓
React components subscribe to Convex queries and update in real time
```

Authorization is enforced server-side in every Convex mutation/query (not just hidden in the UI), so one user can never read or modify another user's private documents.

## Project Structure

```
notion-clone/
├── app/                    Next.js routes and layouts
│   ├── (marketing)/        Public landing page
│   ├── (main)/             Authenticated application
│   ├── (public)/           Published document previews
│   └── api/edgestore/      File upload API route
├── components/             Shared React components (editor, toolbar, cover, ui/)
├── convex/                 Backend functions and database schema
├── hooks/                  Reusable state and browser hooks (Zustand stores)
├── lib/                    Shared utilities and EdgeStore setup
└── public/                 Static assets
```

## Getting Started

### Prerequisites

- Node.js 18+
- A [Convex](https://www.convex.dev/) account
- A [Clerk](https://clerk.com/) account
- An [EdgeStore](https://edgestore.dev/) account

### Installation

```bash
git clone https://github.com/<your-username>/notion-clone.git
cd notion-clone
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_CONVEX_URL=

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

EDGE_STORE_ACCESS_KEY=
EDGE_STORE_SECRET_KEY=
```

### Run Convex

```bash
npx convex dev
```

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Build for production
npm run start    # Start the production server
npm run lint     # Run ESLint
```

## Database Schema

The app uses a single `documents` table in Convex:

| Field | Type | Description |
|---|---|---|
| `title` | string | Document title |
| `userId` | string | Clerk owner identity |
| `isArchived` | boolean | Whether the document is in trash |
| `parentDocument` | id (optional) | Parent document, for nesting |
| `content` | string (optional) | Serialized BlockNote JSON |
| `coverImage` | string (optional) | EdgeStore cover image URL |
| `icon` | string (optional) | Emoji icon |
| `isPublished` | boolean | Whether the doc is publicly viewable |

Indexed by `by_user` and `by_user_parent` for efficient sidebar and nested-document queries.

## Roadmap

- [ ] Debounce editor autosave to reduce write frequency
- [ ] Full-text search (currently client-side filtering of loaded documents)
- [ ] Fix outstanding ESLint warnings (unused imports, `<img>` optimization)
- [ ] Collaborative real-time multi-cursor editing

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgements

Built while following and extending a tutorial by [CodeWithAntonio](https://www.codewithantonio.com/), upgraded to run on Next.js 16, React 19, and Tailwind CSS 4.
