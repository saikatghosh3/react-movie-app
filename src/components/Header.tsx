import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Film, Menu, Search, X } from 'lucide-react';
import { genreIcon } from '../config/browse';
import {
  BROWSE_TABS,
  DEFAULT_BROWSE_CATEGORY,
  LEGAL_LINKS,
  browsePath,
  isBrowseCategory
} from '../config/navigation';
import { getGenres } from '../services/genreService';
import type { BrowseCategory, Genre } from '../types/movie';

type MenuKey = 'browse' | 'genres' | null;

const DROPDOWN_CLOSE_DELAY = 140;

const GenreChip = ({
  genre,
  active,
  onClick
}: {
  genre: Genre;
  active: boolean;
  onClick?: () => void;
}) => (
  <Link
    to={`/genre/${genre.id}`}
    onClick={onClick}
    aria-current={active ? 'page' : undefined}
    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm transition-colors duration-200 ${
      active ? 'bg-red-600 text-white' : 'text-gray-300 hover:bg-white/10 hover:text-white'
    }`}
  >
    <span className="text-base leading-none shrink-0" aria-hidden="true">
      {genreIcon(genre.id)}
    </span>
    <span className="truncate">{genre.name}</span>
  </Link>
);

export const Header = () => {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [focusSearchOnOpen, setFocusSearchOnOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<MenuKey>(null);
  const [genres, setGenres] = useState<Genre[]>([]);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const closeTimer = useRef<number | null>(null);
  const drawerPanelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const categoryParam = searchParams.get('category');
  const activeCategory: BrowseCategory = isBrowseCategory(categoryParam)
    ? categoryParam
    : DEFAULT_BROWSE_CATEGORY;

  const isHome = location.pathname === '/';
  const hasSearch = searchParams.has('search');
  const activeGenreId = location.pathname.startsWith('/genre/')
    ? Number(location.pathname.split('/')[2])
    : undefined;

  useEffect(() => {
    let active = true;
    getGenres()
      .then((data) => {
        if (active) setGenres(data);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    setOpenDropdown(null);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (focusSearchOnOpen) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    } else {
      requestAnimationFrame(() => drawerPanelRef.current?.focus());
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setDrawerOpen(false);
    };
    desktopQuery.addEventListener('change', onDesktop);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      desktopQuery.removeEventListener('change', onDesktop);
    };
  }, [drawerOpen, focusSearchOnOpen]);

  useEffect(() => {
    if (!openDropdown) return;

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('[data-nav-dropdown]')) setOpenDropdown(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenDropdown(null);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openDropdown]);

  useEffect(
    () => () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    },
    []
  );

  const cancelClose = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpenDropdown(null), DROPDOWN_CLOSE_DELAY);
  };

  const submitSearch = useCallback(
    (event: React.FormEvent) => {
      event.preventDefault();
      const term = searchQuery.trim();
      if (!term) return;
      navigate(`/?search=${encodeURIComponent(term)}`);
      setSearchQuery('');
      setDrawerOpen(false);
    },
    [navigate, searchQuery]
  );

  const openSearch = () => {
    setFocusSearchOnOpen(true);
    setDrawerOpen(true);
  };

  const openMenu = () => {
    setFocusSearchOnOpen(false);
    setDrawerOpen((prev) => !prev);
  };

  const closeMenu = useCallback(() => setDrawerOpen(false), []);

  const searchField = (id: string, withRef = false) => (
    <form onSubmit={submitSearch} role="search" className="w-full">
      <label htmlFor={id} className="sr-only">
        Search movies
      </label>
      <div className="relative">
        <Search
          className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
          aria-hidden="true"
        />
        <input
          id={id}
          ref={withRef ? searchInputRef : undefined}
          type="search"
          inputMode="search"
          enterKeyHint="search"
          placeholder="Search movies..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          className="w-full bg-white/10 text-white text-base sm:text-sm rounded-xl py-3 pl-10 pr-10 border border-white/10
                     focus:outline-none focus:border-red-500/60 focus:bg-white/[0.14]
                     placeholder-gray-500 transition-colors duration-200"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </form>
  );

  const drawerLinkClass = (active: boolean) =>
    `flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-colors duration-200 ${
      active ? 'bg-red-600 text-white' : 'text-gray-300 hover:bg-white/10 hover:text-white'
    }`;

  const trapFocus = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab' || !drawerPanelRef.current) return;

    const focusables = drawerPanelRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
    );
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <header className="sticky top-0 z-[60] bg-gray-900/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 sm:gap-4 h-16 lg:h-20">
            <Link
              to="/"
              aria-label="MovieHub home"
              className="flex items-center gap-2 shrink-0 group rounded-lg"
            >
              <Film className="w-7 h-7 sm:w-8 sm:h-8 text-red-500 transition-transform duration-300 group-hover:scale-110" />
              <span className="text-lg sm:text-2xl font-bold text-white whitespace-nowrap">
                Movie<span className="text-red-500">Hub</span>
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 shrink-0">
              <Link
                to="/"
                aria-current={isHome && !hasSearch ? 'page' : undefined}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  isHome && !hasSearch
                    ? 'text-white bg-white/10'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                Home
              </Link>

              <div
                data-nav-dropdown
                className="relative"
                onMouseEnter={() => {
                  cancelClose();
                  setOpenDropdown('browse');
                }}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  onClick={() => setOpenDropdown((prev) => (prev === 'browse' ? null : 'browse'))}
                  aria-expanded={openDropdown === 'browse'}
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isHome && !hasSearch
                      ? 'text-white bg-white/10'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  Browse
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      openDropdown === 'browse' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openDropdown === 'browse' && (
                    <motion.div
                      initial={{ y: -6 }}
                      animate={{ y: 0 }}
                      exit={{ y: -6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full mt-2 w-52 rounded-2xl p-1.5 z-[70]
                                 bg-gray-900 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/60"
                    >
                      {BROWSE_TABS.map((tab) => {
                        const Icon = tab.icon;
                        const active = isHome && activeCategory === tab.category && !hasSearch;
                        return (
                          <Link
                            key={tab.category}
                            to={browsePath(tab.category)}
                            aria-current={active ? 'page' : undefined}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors duration-200 ${
                              active
                                ? 'bg-red-600 text-white'
                                : 'text-gray-300 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            <span className="truncate">{tab.label}</span>
                          </Link>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div
                data-nav-dropdown
                className="relative"
                onMouseEnter={() => {
                  cancelClose();
                  setOpenDropdown('genres');
                }}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  onClick={() => setOpenDropdown((prev) => (prev === 'genres' ? null : 'genres'))}
                  aria-expanded={openDropdown === 'genres'}
                  aria-haspopup="true"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium
                             text-gray-300 hover:text-white hover:bg-white/5 transition-colors duration-200"
                >
                  Genres
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      openDropdown === 'genres' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openDropdown === 'genres' && (
                    <motion.div
                      initial={{ y: -6 }}
                      animate={{ y: 0 }}
                      exit={{ y: -6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full mt-2 w-[22rem] max-w-[calc(100vw-2rem)] rounded-2xl p-2 z-[70]
                                 bg-gray-900 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/60"
                    >
                      <div className="grid grid-cols-2 gap-1">
                        {genres.length > 0 ? (
                          genres.map((genre) => (
                            <GenreChip
                              key={genre.id}
                              genre={genre}
                              active={genre.id === activeGenreId}
                            />
                          ))
                        ) : (
                          Array.from({ length: 8 }, (_, i) => (
                            <div key={i} className="h-9 rounded-xl bg-white/5 animate-pulse" />
                          ))
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            <div className="hidden lg:block flex-1 min-w-0 max-w-md ml-auto">
              {searchField('header-search-desktop')}
            </div>

            <div className="flex items-center gap-1 sm:gap-2 ml-auto lg:ml-0 shrink-0">
              <button
                type="button"
                onClick={openSearch}
                aria-label="Search movies"
                className="lg:hidden flex items-center justify-center w-11 h-11 text-gray-300 hover:text-white
                           hover:bg-white/10 rounded-xl transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                ref={toggleRef}
                type="button"
                onClick={openMenu}
                aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={drawerOpen}
                aria-controls="mobile-menu"
                className="lg:hidden flex items-center justify-center w-11 h-11 text-gray-300 hover:text-white
                           hover:bg-white/10 rounded-xl transition-colors"
              >
                {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="mobile-menu"
            ref={drawerPanelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            onKeyDown={trapFocus}
            initial={{ x: 28 }}
            animate={{ x: 0 }}
            exit={{ x: 28 }}
            transition={{ type: 'tween', duration: 0.22, ease: 'easeOut' }}
            className="lg:hidden fixed inset-0 z-[100] bg-gray-900 flex flex-col outline-none"
          >
            <div className="flex items-center justify-between gap-3 h-16 shrink-0 px-4 border-b border-white/10">
              <span className="flex items-center gap-2">
                <Film className="w-6 h-6 text-red-500" />
                <span className="text-lg font-bold text-white">
                  Movie<span className="text-red-500">Hub</span>
                </span>
              </span>

              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="flex items-center justify-center w-11 h-11 -mr-2 text-gray-300 hover:text-white
                           hover:bg-white/10 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-4 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <div className="space-y-7">
                {searchField('header-search-mobile', true)}

                <nav aria-label="Browse categories">
                  <h2 className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-2 px-1">
                    Browse
                  </h2>
                  <div className="grid gap-1">
                    {BROWSE_TABS.map((tab) => {
                      const Icon = tab.icon;
                      const active = isHome && activeCategory === tab.category && !hasSearch;
                      return (
                        <Link
                          key={tab.category}
                          to={browsePath(tab.category)}
                          onClick={closeMenu}
                          className={drawerLinkClass(active)}
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="truncate">{tab.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                </nav>

                <div>
                  <h2 className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-2 px-1">
                    Genres
                  </h2>
                  <div className="grid grid-cols-2 gap-1">
                    {genres.length > 0 ? (
                      genres.map((genre) => (
                        <GenreChip
                          key={genre.id}
                          genre={genre}
                          active={genre.id === activeGenreId}
                          onClick={closeMenu}
                        />
                      ))
                    ) : (
                      Array.from({ length: 12 }, (_, i) => (
                        <div key={i} className="h-9 rounded-xl bg-white/5 animate-pulse" />
                      ))
                    )}
                  </div>
                </div>

                <nav aria-label="Legal">
                  <h2 className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-2 px-1">
                    Legal
                  </h2>
                  <div className="grid gap-1">
                    {LEGAL_LINKS.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        onClick={closeMenu}
                        className={drawerLinkClass(location.pathname === link.to)}
                      >
                        <span className="truncate">{link.label}</span>
                      </Link>
                    ))}
                  </div>
                </nav>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};