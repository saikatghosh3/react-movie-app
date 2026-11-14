import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Clapperboard,
  Compass,
  Film,
  Home,
  Search,
  Sparkles,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { Header } from '../components/Header';
import { BROWSE_TABS } from '../config/navigation';
import { genreIcon } from '../config/browse';

const SUGGESTED_GENRES = [
  { id: 28, name: 'Action' },
  { id: 35, name: 'Comedy' },
  { id: 18, name: 'Drama' },
  { id: 27, name: 'Horror' },
  { id: 878, name: 'Sci-Fi' },
  { id: 10749, name: 'Romance' }
];

const QUICK_LINKS = [
  { to: '/?category=trending', label: "What's trending", icon: TrendingUp },
  { to: '/?category=top_rated', label: 'Top rated', icon: Sparkles },
  { to: '/?category=now_playing', label: 'Now playing', icon: Film }
];

const sectionTitleClass =
  'flex items-center justify-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-widest text-gray-500 mb-3 sm:mb-4';

const chipClass =
  'inline-flex items-center justify-center gap-1.5 sm:gap-2 max-w-full px-3 sm:px-4 py-2.5 sm:py-2.5 rounded-xl text-[13px] sm:text-sm font-medium transition-all duration-200 text-center';

export const NotFoundPage = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    const term = query.trim();
    if (!term) return;
    navigate(`/?search=${encodeURIComponent(term)}`);
  };

  return (
    <div className="flex flex-col flex-1 bg-gray-950">
      <Header />

      <main className="flex-1 relative overflow-hidden px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(220,38,38,0.12),transparent_55%)] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-56 sm:w-72 h-56 sm:h-72 rounded-full bg-red-500/10 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-16 sm:-left-20 w-64 sm:w-80 h-64 sm:h-80 rounded-full bg-blue-500/5 blur-3xl pointer-events-none"
        />

        <div className="relative w-full max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative inline-flex mb-5 sm:mb-6"
          >
            <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-red-500/20 to-red-600/5 border border-red-500/20 flex items-center justify-center shadow-2xl shadow-red-500/10">
              <Clapperboard className="w-11 h-11 sm:w-14 sm:h-14 lg:w-16 lg:h-16 text-red-500" />
            </div>
            <motion.span
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-2 -right-2 sm:-right-3 px-2 sm:px-2.5 py-1 rounded-lg bg-black/80 border border-white/10 text-[10px] sm:text-xs font-black text-white tracking-widest"
            >
              404
            </motion.span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="text-red-400 font-semibold text-[11px] sm:text-sm tracking-[0.14em] sm:tracking-[0.2em] uppercase mb-2.5 sm:mb-3"
          >
            Scene not found
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="text-[1.65rem] leading-tight sm:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 break-words"
          >
            This page isn&apos;t in the script
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="text-gray-400 text-sm sm:text-base max-w-md sm:max-w-lg mx-auto mb-7 sm:mb-8 leading-relaxed"
          >
            The URL you visited doesn&apos;t exist — maybe it was cut from the final edit.
            Try a search or jump back into the movies below.
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.4 }}
            onSubmit={handleSearch}
            role="search"
            className="w-full max-w-md mx-auto mb-8 sm:mb-10"
          >
            <label htmlFor="notfound-search" className="sr-only">
              Search movies
            </label>

            <div className="flex flex-col sm:flex-row sm:relative gap-2.5 sm:gap-0">
              <div className="relative flex-1 min-w-0">
                <Search
                  aria-hidden="true"
                  className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"
                />
                <input
                  id="notfound-search"
                  type="search"
                  inputMode="search"
                  enterKeyHint="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search for a movie..."
                  className="w-full bg-white/5 text-white text-sm rounded-xl sm:rounded-2xl py-3.5 pl-10 sm:pl-11 pr-4 sm:pr-32 border border-white/10
                             focus:outline-none focus:border-red-500/50 focus:bg-white/[0.08]
                             placeholder-gray-500 transition-colors duration-200"
                />
              </div>

              <button
                type="submit"
                className="shrink-0 inline-flex items-center justify-center gap-1.5 w-full sm:w-auto
                           sm:absolute sm:right-1.5 sm:top-1/2 sm:-translate-y-1/2
                           px-5 sm:px-3.5 py-3 sm:py-2 rounded-xl bg-red-600 hover:bg-red-500
                           text-white text-sm sm:text-xs font-semibold
                           transition-colors duration-200 min-h-[44px] sm:min-h-0"
              >
                Search
                <ArrowRight className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              </button>
            </div>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.45 }}
            className="space-y-7 sm:space-y-8 text-left"
          >
            <section>
              <h2 className={sectionTitleClass}>
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
                Start fresh
              </h2>
              <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:justify-center sm:gap-3">
                <Link
                  to="/"
                  className={`${chipClass} min-h-[44px] bg-red-600 hover:bg-red-500 text-white sm:px-5 hover:shadow-lg hover:shadow-red-500/25`}
                >
                  <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Back to home
                </Link>
                {QUICK_LINKS.map(({ to, label, icon: Icon }) => (
                  <Link
                    key={to}
                    to={to}
                    className={`${chipClass} min-h-[44px] bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10`}
                  >
                    <Icon className="w-4 h-4 shrink-0 text-red-400" aria-hidden="true" />
                    <span className="truncate">{label}</span>
                  </Link>
                ))}
              </div>
            </section>

            <section>
              <h2 className={sectionTitleClass}>
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                Browse categories
              </h2>
              <div className="flex flex-wrap justify-center gap-2">
                {BROWSE_TABS.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <Link
                      key={tab.category}
                      to={`/?category=${tab.category}`}
                      className={`${chipClass} min-h-[42px] bg-white/5 text-gray-300 border border-white/5 hover:bg-red-600 hover:text-white hover:border-red-500/40`}
                    >
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {tab.label}
                    </Link>
                  );
                })}
              </div>
            </section>

            <section>
              <h2 className={sectionTitleClass}>
                <Film className="w-3.5 h-3.5" aria-hidden="true" />
                Popular genres
              </h2>
              <div className="flex flex-wrap justify-center gap-2">
                {SUGGESTED_GENRES.map((genre) => (
                  <Link
                    key={genre.id}
                    to={`/genre/${genre.id}`}
                    className={`${chipClass} min-h-[42px] bg-white/[0.03] text-gray-300 border border-white/5 hover:bg-white/10 hover:text-white`}
                  >
                    <span aria-hidden="true" className="shrink-0">
                      {genreIcon(genre.id)}
                    </span>
                    {genre.name}
                  </Link>
                ))}
                <Link
                  to="/genre/28"
                  className={`${chipClass} min-h-[42px] text-red-400 hover:text-red-300 font-medium`}
                >
                  All genres
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </section>
          </motion.div>

          <div className="h-6 sm:h-8" aria-hidden="true" />
        </div>
      </main>
    </div>
  );
};
