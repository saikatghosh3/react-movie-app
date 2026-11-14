<div align="center">

# 🎬 MovieHub

**Discover trending, popular, and top-rated movies — browse by genre, language, and year.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel%20App-DC2626?style=for-the-badge&logo=vercel&logoColor=white)](https://react-movie-app-seven-pi.vercel.app)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TMDB](https://img.shields.io/badge/Powered%20by-TMDB-01B4E4?style=for-the-badge&logo=themoviedb&logoColor=white)](https://www.themoviedb.org/)

</div>

---

## 📖 Overview

**MovieHub** is a modern, responsive movie discovery web application. It fetches real-time data from the [TMDB (The Movie Database)](https://www.themoviedb.org/) API so users can browse, search, filter, and explore detailed movie information.

The app is built with **React + TypeScript**, powered by **Vite**, styled with **Tailwind CSS**, and animated with **Framer Motion**. It follows a component-driven architecture and a URL-as-state pattern, so search, category, and filter state stay shareable and browser-friendly.

---

## 🔗 Links

| | Link |
|---|---|
| 🌐 **Live Demo** | [https://react-movie-app-seven-pi.vercel.app](https://react-movie-app-seven-pi.vercel.app) |
| 📦 **Repository** | [github.com/saikatghosh3/react-movie-app](https://github.com/saikatghosh3/react-movie-app) |
| 🎞️ **TMDB API** | [https://www.themoviedb.org/documentation/api](https://www.themoviedb.org/documentation/api) |
| ▲ **Deployment** | [Vercel](https://vercel.com/) |

---

## 📸 Screenshot

> To add screenshots, place images in the `assets/` folder and update the paths below.

```markdown
![MovieHub — Homepage](./assets/screenshot-home.png)
![MovieHub — Movie Details](./assets/screenshot-details.png)
```

---

## ✨ Features

### 🎥 Content Discovery
- **Browse Categories** — Popular, Trending, Top Rated, Now Playing, Upcoming
- **Trending This Week** — homepage carousel of weekly trending movies
- **Genre Browsing** — explore movies across 19 genres (dropdown + dedicated genre page)
- **Advanced Search** — fast movie search by title
- **Filters & Sorting** — filter by language, year, minimum votes; sort by popularity, rating, release date, A–Z, and more
- **Pagination** — browse large result sets smoothly

### 🎞️ Movie Details
- Backdrop hero, tagline, status badge, rating, runtime, release date
- Overview and production/company info
- **Cast & Crew** — directors, writers, producers, and actors
- **Trailer Modal** — watch YouTube trailers in place
- **Similar & Recommended** movies
- **Watch Providers** — where to stream or rent the movie in your region

### 🛠️ UX & Quality
- Fully **responsive** (mobile drawer menu, adaptive grid)
- **Loading spinner**, error state with retry
- **URL-as-state** — share search/category/filter via URL
- Smooth **page transitions** and route scroll restoration
- Accessible navigation (ARIA labels, focus trap, keyboard support)
- Legal pages: Privacy Policy, Terms of Service, Cookie Policy
- Custom 404 page with relevant suggestions

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, TypeScript |
| **Build Tool** | Vite 5 |
| **Styling** | Tailwind CSS 3, PostCSS, Autoprefixer |
| **Routing** | React Router v6 |
| **Animation** | Framer Motion |
| **Icons** | Lucide React |
| **Data** | TMDB API v3 |
| **Auth (optional)** | Supabase |
| **Linting** | ESLint |
| **Deployment** | Vercel |

---

## 📦 Dependencies

### Runtime
| Package | Purpose |
|---|---|
| `react`, `react-dom` | UI library |
| `react-router-dom` | Client-side routing |
| `framer-motion` | Animations & transitions |
| `lucide-react` | Icon set |
| `@supabase/supabase-js` | Supabase client (auth-ready) |

### Development
| Package | Purpose |
|---|---|
| `vite`, `@vitejs/plugin-react` | Dev server & production build |
| `typescript` | Type safety |
| `tailwindcss`, `postcss`, `autoprefixer` | Utility-first CSS |
| `eslint` (+ TS & React plugins) | Code quality |

See [`package.json`](./package.json) for the full list.

---

## 🚀 Local Setup

### Prerequisites
- **Node.js** 18+ and **npm** installed
- A free [TMDB API Key](https://www.themoviedb.org/settings/api)

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/saikatghosh3/react-movie-app.git
cd react-movie-app

# 2. Install dependencies
npm install

# 3. Create a local env file at the project root:
```

`.env` file:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

> 🔐 **Security:** Never commit real keys. `.env` is listed in `.gitignore`. For optional Supabase auth, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` locally only. Use `.env.example` as a template — it contains placeholders, not secrets.

```bash
# 4. Start the development server
npm run dev
```

Open the browser at: **http://localhost:5173**

### Production Build

```bash
npm run build      # optimized build in dist/
npm run preview    # preview the production build
npm run lint       # run ESLint
```

---

## 🧠 Challenges Faced

Key challenges encountered while building this project:

1. **Race conditions in API requests** — changing category, search, sort, and page at once could apply stale responses and show flicker or wrong data.
2. **TMDB data shape & genre mapping** — raw API payloads were large and inconsistent; `genre_ids` needed mapping to human-readable names.
3. **URL and UI state sync** — filter state had to survive refresh and remain shareable (URL-as-state).
4. **Mobile menu accessibility** — focus trap, Escape-to-close, and body scroll lock had to work reliably in the drawer.
5. **API key security** — even on the client, keys must live only in `.env` and never be committed.
6. **Performance with large lists** — many posters loading at once caused layout shift and slow rendering.

---

## ✅ Challenges Solved

| Challenge | Solution |
|---|---|
| Request race condition | `requestId` ref pattern — only the latest response updates state |
| Genre data dependency | In-memory cache + in-flight promise deduplication + static fallback list |
| Shareable filter state | React Router `useSearchParams` keeps search/category/lang in the URL |
| Mobile drawer a11y | Focus trap, Escape-to-close, body `overflow` lock, desktop media-query auto-close |
| API key leak risk | Keys only via `VITE_*` env vars; `.env` git-ignored; README uses placeholders |
| Slow/fragile data loading | Lazy images (`loading="lazy"`), poster fallback, `Promise.allSettled` for parallel fetches |
| UX polish | Framer Motion transitions, loading/error/retry states, scroll restoration |

---

## 🤔 Why These Technologies?

- **React 18** — component-based UI, mature ecosystem, reusable patterns (Header, MovieCard, MovieRow, etc.)
- **TypeScript** — type safety is essential for TMDB’s large data model; many runtime bugs were avoided
- **Vite** — lightning-fast HMR and small, optimized production bundles
- **Tailwind CSS** — fast, consistent styling with utility classes; easy to maintain a design system
- **React Router v6** — declarative routing and straightforward URL state management
- **Framer Motion** — polished micro-interactions and page transitions with minimal code
- **TMDB API** — rich, free movie database — details, credits, videos, and watch providers in one place
- **Supabase** — future-ready auth layer; email/password auth can be added when needed
- **Vercel** — automatic deploys on git push; zero-config SPA hosting

---

## 📁 Project Structure

```
react-movie-app/
├── public/
├── src/
│   ├── components/        # UI components (Header, Footer, MovieGrid, ...)
│   ├── config/            # App constants (TMDB, navigation, browse, legal)
│   ├── context/           # Auth context
│   ├── hooks/             # useAuth, useTheme, useMediaQuery
│   ├── pages/             # Home, MovieDetails, Genre, Legal, 404
│   ├── services/          # TMDB API, Supabase, genre service
│   ├── types/             # TypeScript type definitions
│   ├── utils/             # Formatting helpers
│   ├── App.tsx            # Routes
│   └── main.tsx           # Entry point
├── .env.example           # Env template (placeholders only)
├── .env                   # Local secrets (git-ignored — do not commit)
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build (`tsc` + `vite build`) |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check code with ESLint |

---

## 🔐 Environment Variables

| Variable | Required | Description |
|---|---|---|
| `VITE_TMDB_API_KEY` | Yes | Your TMDB API key (from TMDB account settings) |
| `VITE_SUPABASE_URL` | No | Supabase project URL (optional auth) |
| `VITE_SUPABASE_ANON_KEY` | No | Supabase anon key (optional auth) |

**Rules:**
- Never hardcode secrets in source files.
- Never commit `.env`.
- Rotate your TMDB key immediately if it was ever pushed to a public repository.

---

## 📄 License

This project is built for educational and portfolio purposes. Please follow TMDB’s [terms of use](https://www.themoviedb.org/documentation/api) before using the API.

---

<div align="center">

**Made with ❤️ by [Saikat Ghosh](https://github.com/saikatghosh3)**

[![GitHub](https://img.shields.io/badge/GitHub-saikatghosh3-181717?style=flat&logo=github&logoColor=white)](https://github.com/saikatghosh3)

</div>
