# Shastra Path

Shastra Path is an experimental digital scripture-reading platform designed to make the study of India's spiritual literature simple, organized, and accessible.

The project brings scripture text and supporting study material together in a clean reading experience.

## Features

- Scripture library
- Scripture and chapter navigation
- Verse reader
- Sanskrit text
- Transliteration
- Translations
- Word meanings
- Purports / commentaries
- Topics
- Related verses
- Previous and next verse navigation
- Search across scripture content

## Tech Stack

### Frontend

- React
- Vite
- React Router
- CSS

### Backend / Database

- Supabase
- PostgreSQL
- Supabase RPC functions

## Project Structure

```text
src/
├── components/
│   └── Navbar.jsx
├── pages/
│   ├── Home.jsx
│   ├── Scriptures.jsx
│   ├── ScripturePage.jsx
│   ├── ChapterPage.jsx
│   ├── VersePage.jsx
│   └── SearchPage.jsx
├── lib/
│   └── supabase.js
├── App.jsx
├── main.jsx
└── index.css

## Getting Started

Clone the repository and install the dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Start the development server:

```bash
npm run dev
```

The application will then be available at the local development URL shown by Vite.

## Database

Shastra Path currently uses PostgreSQL through Supabase.

The database is structured around:

- Scriptures
- Sections
- Chapters
- Verses
- Sources
- Verse content
- Word meanings
- Topics
- Verse references

The architecture is designed to support multiple scriptures and multiple translation/commentary sources.

## Vision

The current version is an experimental foundation.

The long-term vision is to develop Shastra Path into a deeper scripture-study platform with features such as:

- Advanced search
- Cross-references
- Topic-based exploration
- Multiple translation and commentary sources
- Bookmarks and reading history
- Audio
- Better mobile reading
- Semantic search
- AI-assisted scripture exploration

The goal is to make it easier not only to read a verse, but also to understand its context and discover its connections with other verses and teachings.

## Status

🚧 **Experimental / In Development**

Shastra Path is actively being developed, and the structure, features, and database may continue to evolve.