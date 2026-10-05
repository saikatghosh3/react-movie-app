import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/Header';
import { MovieGrid, MovieRow } from '../components/MovieGrid';
import { GenreRail } from '../components/GenreRail';
import { SelectMenu } from '../components/ui/SelectMenu';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { ErrorState } from '../components/ui/ErrorState';
import { ScrollToTop } from '../components/ScrollToTop';
import { Search, X, SlidersHorizontal, Globe } from 'lucide-react';
import { tmdbApi, SORT_LABELS, type SortOption } from '../services/tmdbApi';
import {
  BROWSE_TABS,
  DEFAULT_BROWSE_CATEGORY,
  GENRES_ANCHOR,
  browsePath,
  getBrowseTab,
  isBrowseCategory
} from '../config/navigation';
import { Movie } from '../types/movie';
import { getLanguage, toLanguageOptions } from '../config/browse';
import { friendlyError } from '../utils/format';

const SORT_OPTIONS = Object.keys(SORT_LABELS).map((value) => ({
  value,
  label: SORT_LABELS[value as SortOption]
}));

const LANGUAGE_OPTIONS = toLanguageOptions();

export const HomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const searchQuery = searchParams.get('search');
  const language = searchParams.get('lang') ?? '';
  const languageLabel = getLanguage(language).label;

  const categoryParam = searchParams.get('category');
  const category = isBrowseCategory(categoryParam) ? categoryParam : DEFAULT_BROWSE_CATEGORY;

  const [sortBy, setSortBy] = useState<SortOption>(getBrowseTab(category).defaultSort);
  const [prevCategory, setPrevCategory] = useState(category);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [trending, setTrending] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [trendingLoading, setTrendingLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const requestId = useRef(0);

  if (prevCategory !== category) {
    setPrevCategory(category);
    setSortBy(getBrowseTab(category).defaultSort);
    setCurrentPage(1);
  }

  const activeTab = getBrowseTab(category);
  const activeLabel = activeTab.label;
  const ActiveIcon = activeTab.icon;

  const fetchMovies = useCallback(async () => {
    const id = ++requestId.current;
    setLoading(true);
    setError(null);

    try {
      const tab = getBrowseTab(category);
      const data = searchQuery
        ? await tmdbApi.searchMovies(searchQuery, currentPage)
        : language
          ? await tmdbApi.discoverMovies(
              {
                language,
                sortBy:
                  category === 'popular' || category === 'trending' ? sortBy : tab.defaultSort,
                minVotes: tab.minVotes
              },
              currentPage
            )
          : await tmdbApi.getMovies(category, currentPage);

      if (id !== requestId.current) return;

      setMovies(data.movies);
      setTotalPages(data.totalPages);
      setTotalResults(data.totalResults);
    } catch (err) {
      if (id !== requestId.current) return;
      console.error('Error fetching movies:', err);
      setError(friendlyError(err));
      setMovies([]);
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  }, [category, currentPage, language, searchQuery, sortBy]);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  useEffect(() => {
    if (searchQuery || language) {
      setTrending([]);
      setTrendingLoading(false);
      return;
    }

    let active = true;
    setTrendingLoading(true);

    tmdbApi
      .getMovies('trending', 1)
      .then((data) => {
        if (active) setTrending(data.movies.slice(0, 16));
      })
      .catch((err) => console.error('Error fetching trending:', err))
      .finally(() => {
        if (active) setTrendingLoading(false);
      });

    return () => {
      active = false;
    };
  }, [searchQuery, language]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, language]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleCategoryClick = () => {
    setCurrentPage(1);
    scrollToTop();
  };

  const handleSortChange = (value: string) => {
    setSortBy(value as SortOption);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    scrollToTop();
  };

  const handleClearSearch = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('search');
    setSearchParams(next);
    setCurrentPage(1);
  };

  const handleLanguageChange = (value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set('lang', value);
    } else {
      next.delete('lang');
    }
    setSearchParams(next);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <Header />

      <main className="relative">
        <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-red-500/5 to-transparent pointer-events-none" />

        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 relative">
          {!searchQuery && (
            <>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
                <div className="p-3 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-lg shadow-red-500/20 shrink-0">
                  <ActiveIcon className="w-6 h-6 text-white" />
                </div>
                <div className="min-w-0">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight break-words">
                    {language ? `${languageLabel} Movies` : `${activeLabel} Movies`}
                  </h1>
                  <p className="text-gray-400 mt-1 text-sm sm:text-base">
                    {language
                      ? `Discover top ${languageLabel} movies`
                      : activeLabel === 'Trending'
                        ? 'What everyone is watching this week'
                        : `Discover the ${activeLabel.toLowerCase()} movies on TMDB`}
                  </p>
                </div>
              </div>

              <nav
                aria-label="Browse categories"
                className="hidden lg:flex lg:flex-wrap gap-2 mb-6"
              >
                {BROWSE_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = tab.category === category;

                  return (
                    <Link
                      key={tab.category}
                      to={browsePath(tab.category)}
                      onClick={handleCategoryClick}
                      scroll={false}
                      aria-current={isActive ? 'page' : undefined}
                      className={`inline-flex shrink-0 items-center gap-2 px-4 py-2.5 rounded-xl
                                  font-medium text-sm whitespace-nowrap transition-all duration-200 border ${
                                    isActive
                                      ? 'bg-red-600 text-white border-red-500/40 shadow-lg shadow-red-500/20'
                                      : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border-white/5'
                                  }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      {tab.label}
                    </Link>
                  );
                })}
              </nav>

              <div id={GENRES_ANCHOR} className="hidden lg:block mb-8 scroll-mt-24 lg:scroll-mt-28">
                <GenreRail />
              </div>

              {!language && (
                <div className="hidden lg:block mb-12">
                  <MovieRow title="Trending This Week" movies={trending} loading={trendingLoading} />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]
                              items-end gap-3 sm:gap-4 mb-6 p-4 bg-white/[0.03] border border-white/5 rounded-2xl">
                <SelectMenu
                  label="Sort by"
                  value={sortBy}
                  options={SORT_OPTIONS}
                  onChange={handleSortChange}
                  icon={<SlidersHorizontal className="w-4 h-4 text-gray-400 shrink-0" />}
                />

                <SelectMenu
                  label="Language"
                  value={language}
                  options={LANGUAGE_OPTIONS}
                  onChange={handleLanguageChange}
                  searchable
                  icon={<Globe className="w-4 h-4 text-gray-400 shrink-0" />}
                />

                <p className="text-sm text-gray-500 lg:text-right lg:mb-2.5">
                  <span className="text-white font-semibold tabular-nums">
                    {loading ? '—' : totalResults.toLocaleString('en-US')}
                  </span>{' '}
                  movies
                </p>
              </div>
            </>
          )}

          {searchQuery && (
            <div className="flex items-start gap-3 sm:gap-4 mb-8 sm:mb-10">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg shadow-blue-500/20 shrink-0">
                <Search className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
                  Search Results
                </h1>
                <p className="text-gray-400 text-sm sm:text-base break-words">
                  Found{' '}
                  <span className="text-white font-semibold tabular-nums">
                    {totalResults.toLocaleString('en-US')}
                  </span>{' '}
                  {totalResults === 1 ? 'movie' : 'movies'} for{' '}
                  <span className="text-red-400 font-semibold">"{searchQuery}"</span>
                </p>
                <button
                  onClick={handleClearSearch}
                  className="mt-4 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white
                           rounded-xl border border-white/5 transition-all duration-200 text-sm
                           inline-flex items-center gap-2"
                >
                  <X className="w-4 h-4" />
                  Clear search
                </button>
              </div>
            </div>
          )}

          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col justify-center items-center h-[50vh] gap-6"
              >
                <LoadingSpinner />
                <p className="text-gray-400 text-center px-4">
                  {searchQuery
                    ? 'Searching movies...'
                    : `Loading ${activeLabel.toLowerCase()} movies...`}
                </p>
              </motion.div>
            ) : error ? (
              <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <ErrorState
                  title="Could not load movies"
                  message={friendlyError(error)}
                  onRetry={fetchMovies}
                />
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <MovieGrid
                  movies={movies}
                  totalPages={totalPages}
                  currentPage={currentPage}
                  onPageChange={handlePageChange}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <ScrollToTop />
    </div>
  );
};