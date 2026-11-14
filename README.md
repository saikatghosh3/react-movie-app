<div align="center">

# 🎬 MovieHub

**ট্রেন্ডিং, জনপ্রিয় ও সেরা রেটেড সিনেমা আবিষ্কার করুন — জনরা, ভাষা ও বছর অনুযায়ী।**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel%20App-DC2626?style=for-the-badge&logo=vercel&logoColor=white)](https://react-movie-app-seven-pi.vercel.app)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TMDB](https://img.shields.io/badge/Powered%20by-TMDB-01B4E4?style=for-the-badge&logo=themoviedb&logoColor=white)](https://www.themoviedb.org/)

</div>

---

## 📖 Overview

**MovieHub** একটি modern, responsive movie discovery web application। [TMDB (The Movie Database)](https://www.themoviedb.org/) API থেকে real-time ডেটা নিয়ে ব্যবহারকারীরা সিনেমা ব্রাউজ, সার্চ, ফিল্টার ও বিস্তারিত তথ্য দেখতে পারেন।

প্রজেক্টটি **React + TypeScript** দিয়ে তৈরি, **Vite** বিল্ড টুল, **Tailwind CSS** স্টাইলিং এবং **Framer Motion** দিয়ে মসৃণ UI animation ব্যবহার করে। সম্পূর্ণ component-driven architecture ও URL-as-state pattern অনুসরণ করা হয়েছে — যাতে search, category ও filter state shareable ও browser-friendly থাকে।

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

> Screenshot যোগ করতে `assets/` ফোল্ডারে ছবি রেখে নিচের path টি আপডেট করুন।

```markdown
![MovieHub — Homepage](./assets/screenshot-home.png)
![MovieHub — Movie Details](./assets/screenshot-details.png)
```

---

## ✨ Features

### 🎥 Content Discovery
- **Browse Categories** — Popular, Trending, Top Rated, Now Playing, Upcoming
- **Trending This Week** — হোমপেজে সাপ্তাহিক trending সিনেমার carousel row
- **Genre Browsing** — ১৯টি জনরা অনুযায়ী সিনেমা দেখুন (ড্রপডাউন + dedicated genre page)
- **Advanced Search** — নাম দিয়ে দ্রুত movie search
- **Filters & Sorting** — ভাষা, বছর, minimum votes দিয়ে ফিল্টার; popularity, rating, release date, A-Z ইত্যাদি দিয়ে sort
- **Pagination** — বড় result set নির্বিঘ্নে ব্রাউজ করুন

### 🎞️ Movie Details
- Backdrop hero, tagline, status badge, rating, runtime, release date
- Overview ও production/company তথ্য
- **Cast & Crew** — পরিচালক, লেখক, প্রযোজক ও অভিনয়শিল্পীদের তালিকা
- **Trailer Modal** — YouTube trailer সরাসরি দেখুন
- **Similar & Recommended** movies
- **Watch Providers** — নির্দিষ্ট region-এ কোথায় সিনেমাটি দেখা যায় তার তালিকা

### 🛠️ UX & Quality
- Fully **responsive** (mobile drawer menu, adaptive grid)
- **Loading skeletons/spinner**, error state with retry
- **URL-as-state** — search/category/filter link করে share করা যায়
- Smooth **page transitions** ও route scroll restoration
- Accessible navigation (ARIA labels, focus trap, keyboard support)
- Legal pages: Privacy Policy, Terms of Service, Cookie Policy
- Custom 404 page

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

সম্পূর্ণ তালিকা দেখতে [`package.json`](./package.json) দেখুন।

---

## 🚀 Local Setup

### Prerequisites
- **Node.js** 18+ ও **npm** ইনস্টল থাকতে হবে
- একটি free [TMDB API Key](https://www.themoviedb.org/settings/api)

### Steps

```bash
# 1. Repository clone করুন
git clone https://github.com/saikatghosh3/react-movie-app.git
cd react-movie-app

# 2. Dependencies install করুন
npm install

# 3. Environment variable সেট করুন
#    প্রজেক্ট রুটে .env ফাইল তৈরি করুন এবং নিচের মতো বসান:
```

`.env` ফাইল:

```env
VITE_TMDB_API_KEY=আপনার_tmdb_api_key_here
```

> 🔐 **নোট:** `.env` ফাইল `.gitignore`-এ আছে — কখনোই API key commit করবেন না। Supabase auth ব্যবহার করতে চাইলে ঐচ্ছিকভাবে `VITE_SUPABASE_URL` ও `VITE_SUPABASE_ANON_KEY` যোগ করতে পারেন।

```bash
# 4. Development server চালু করুন
npm run dev
```

ব্রাউজারে খুলুন: **http://localhost:5173**

### Production Build

```bash
npm run build      # dist/ তে optimized build
npm run preview    # build preview দেখুন
npm run lint       # ESLint চালু করুন
```

---

## 🧠 Challenges Faced

প্রজেক্টটি বানানোর সময় যে মূল চ্যালেঞ্জগুলো এসেছিল:

1. **Race condition in API requests** — একই সাথে category, search, sort ও page বদলালে পুরনো response নতুন state-এ চলে আসত। ফলে flicker ও ভুল data দেখা যেত।
2. **TMDB data shape ও genre mapping** — raw API response অনেক বড় ও inconsistent; `genre_ids` থেকে মানুষের পড়ার মতো নাম বানাতে হয়েছিল।
3. **URL ও UI state sync** — browser refresh/share করলেও filter অবস্থা টিকে থাকতে হবে (URL-as-state)।
4. **Mobile menu accessibility** — drawer-এ focus trap, Escape key ও body scroll lock ঠিকমতো কাজ করাতে হয়েছিল।
5. **API key security** — client-side হলেও key `.env`-এ রেখে repository-তে যেন না যায় সেটা ensure করতে হয়েছিল।
6. **Performance with large lists** — অনেক সিনেমার poster একসাথে load হলে layout shift ও slow rendering হচ্ছিল।

---

## ✅ Challenges Solved

| Challenge | Solution |
|---|---|
| Request race condition | `requestId` ref pattern — শুধু শেষ request-এর response state-এ apply হয় |
| Genre data dependency | In-memory cache + in-flight promise deduplication + static fallback list |
| Shareable filter state | React Router `useSearchParams` দিয়ে search/category/lang URL-এ রাখা |
| Mobile drawer a11y | Focus trap, Escape-to-close, body `overflow` lock, desktop media-query auto-close |
| API key leak risk | সব key শুধু `VITE_*` env variable-এ; `.env` git-ignored; README-তে placeholder |
| Slow/fragile data loading | Lazy image (`loading="lazy"`), poster fallback, `Promise.allSettled` দিয়ে parallel fetch |
| UX polish | Framer Motion page transitions, skeleton/error/retry states, scroll restoration |

---

## 🤔 Why These Technologies?

- **React 18** — component-based UI, mature ecosystem, reusable component pattern (Header, MovieCard, MovieRow ইত্যাদি)
- **TypeScript** — TMDB-এর বড় data model নিয়ে কাজ করার সময় type safety অপরিহার্য; runtime bug অনেক কমেছে
- **Vite** — lightning-fast HMR ও ছোট, optimized production bundle
- **Tailwind CSS** — utility classes দিয়ে দ্রুত consistent design; custom design system (spacing, color, radius) সহজে maintain হয়
- **React Router v6** — declarative routing + nested layout; URL state ম্যানেজমেন্ট সহজ
- **Framer Motion** — ন্যূনতম code-এ polished micro-interactions ও page transitions
- **TMDB API** — সমৃদ্ধ, ফ্রি movie database — details, credits, videos, watch providers সব এক জায়গায়
- **Supabase** — future-ready auth layer; প্রয়োজন হলে email/password auth সহজে যুক্ত করা যায়
- **Vercel** — Git push করলেই automatic deploy, zero-config SPA hosting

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
├── .env                   # Local secrets (git-ignored)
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
| `npm run dev` | Development server চালু করুন |
| `npm run build` | Production build (`tsc` + `vite build`) |
| `npm run preview` | Build preview দেখুন |
| `npm run lint` | ESLint দিয়ে code check করুন |

---

## 📄 License

এই প্রজেক্টটি শিক্ষামূলক ও portfolio উদ্দেশ্যে তৈরি। ব্যবহারের আগে TMDB-এর [terms of use](https://www.themoviedb.org/documentation/api) মেনে নিন।

---

<div align="center">

**Made with ❤️ by [Saikat Ghosh](https://github.com/saikatghosh3)**

[![GitHub](https://img.shields.io/badge/GitHub-saikatghosh3-181717?style=flat&logo=github&logoColor=white)](https://github.com/saikatghosh3)

</div>
