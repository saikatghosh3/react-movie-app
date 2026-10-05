import { useCallback, useEffect, useRef, useState } from 'react';
import { NavLink, useParams, useSearchParams } from 'react-router-dom';
import { Check, ChevronLeft, ChevronRight, LayoutGrid, Rows3 } from 'lucide-react';
import { getGenres } from '../services/genreService';
import { genreIcon } from '../config/browse';
import { useMediaQuery } from '../hooks/useMediaQuery';
import type { Genre } from '../types/movie';

interface GenreRailProps {
  activeGenreId?: number;
  className?: string;
}

const SKELETON_KEYS = Array.from({ length: 8 }, (_, i) => `skeleton-${i}`);

export const GenreRail = ({ activeGenreId, className = '' }: GenreRailProps) => {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const scrollerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLAnchorElement>(null);
  const { genreId } = useParams();
  const [searchParams] = useSearchParams();

  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const showRail = isDesktop && !expanded;
  const showGrid = !isDesktop || expanded;

  const active = activeGenreId ?? (genreId ? Number(genreId) : undefined);

  useEffect(() => {
    let mounted = true;
    getGenres()
      .then((data) => {
        if (mounted) setGenres(data);
      })
      .catch((error) => console.error('Error loading genres:', error))
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const syncEdges = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    syncEdges();
    el.addEventListener('scroll', syncEdges, { passive: true });
    window.addEventListener('resize', syncEdges);

    const observer = new ResizeObserver(syncEdges);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);

    return () => {
      el.removeEventListener('scroll', syncEdges);
      window.removeEventListener('resize', syncEdges);
      observer.disconnect();
    };
  }, [syncEdges, genres.length, showRail]);

  useEffect(() => {
    if (!showRail) return;
    const el = activeRef.current;
    const container = scrollerRef.current;
    if (!el || !container) return;

    const elLeft = el.offsetLeft;
    const elRight = elLeft + el.offsetWidth;
    const viewLeft = container.scrollLeft;
    const viewRight = viewLeft + container.clientWidth;

    if (elLeft < viewLeft || elRight > viewRight) {
      container.scrollTo({
        left: elLeft - (container.clientWidth - el.offsetWidth) / 2,
        behavior: 'smooth'
      });
    }
  }, [active, showRail, genres.length]);

  const scrollBy = (direction: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * Math.max(el.clientWidth * 0.7, 180), behavior: 'smooth' });
  };

  const genreHref = (id: number) => {
    const lang = searchParams.get('lang');
    return lang ? `/genre/${id}?lang=${encodeURIComponent(lang)}` : `/genre/${id}`;
  };

  const chipClass = (isActive: boolean) =>
    `group inline-flex shrink-0 items-center gap-2 min-h-[44px] px-4 rounded-full
     text-sm font-medium whitespace-nowrap border transition-all duration-200
     focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70 focus-visible:ring-offset-2
     focus-visible:ring-offset-gray-950 ${
       isActive
         ? 'bg-red-600 text-white border-red-500 shadow-lg shadow-red-500/25'
         : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10 hover:text-white hover:border-white/20'
     }`;

  const renderChip = (genre: Genre) => {
    const isActive = active === genre.id;

    return (
      <NavLink
        key={genre.id}
        to={genreHref(genre.id)}
        ref={showRail && isActive ? activeRef : undefined}
        aria-current={isActive ? 'page' : undefined}
        className={chipClass(isActive)}
      >
        <span className="text-base leading-none" aria-hidden="true">
          {genreIcon(genre.id)}
        </span>
        {genre.name}
        {isActive && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
      </NavLink>
    );
  };

  return (
    <section className={className} aria-labelledby="genre-rail-title">
      <div className="flex items-center justify-between gap-3 mb-3">
        <h2
          id="genre-rail-title"
          className="text-base sm:text-lg font-bold text-white flex items-center gap-2 min-w-0"
        >
          Browse by Genre
          {!loading && genres.length > 0 && (
            <span className="text-xs font-medium text-gray-500 tabular-nums">
              ({genres.length})
            </span>
          )}
        </h2>

        {isDesktop && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="shrink-0 inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-xl
                       bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10
                       text-xs font-medium transition-colors duration-200"
          >
            {expanded ? (
              <>
                <Rows3 className="w-3.5 h-3.5" />
                Collapse
              </>
            ) : (
              <>
                <LayoutGrid className="w-3.5 h-3.5" />
                All genres
              </>
            )}
          </button>
        )}
      </div>

      {loading ? (
        <div
          className={
            showRail
              ? 'flex gap-2.5 overflow-hidden'
              : 'flex flex-wrap gap-2'
          }
          aria-hidden="true"
        >
          {SKELETON_KEYS.map((key) => (
            <div
              key={key}
              className={`shrink-0 h-11 rounded-full bg-white/5 animate-pulse ${
                showRail ? 'w-28' : 'w-24'
              }`}
            />
          ))}
        </div>
      ) : (
        <>
          {showRail && (
            <div className="relative">
              <div
                ref={scrollerRef}
                role="region"
                aria-label="Genres"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowRight') {
                    event.preventDefault();
                    scrollBy(1);
                  }
                  if (event.key === 'ArrowLeft') {
                    event.preventDefault();
                    scrollBy(-1);
                  }
                }}
                className="flex gap-2.5 overflow-x-auto scroll-smooth snap-x snap-mandatory
                           [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
                           overscroll-x-contain px-0.5 py-0.5"
              >
                {genres.map(renderChip)}
              </div>

              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r
                            from-gray-950 to-transparent transition-opacity duration-300
                            ${canLeft ? 'opacity-100' : 'opacity-0'}`}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l
                            from-gray-950 to-transparent transition-opacity duration-300
                            ${canRight ? 'opacity-100' : 'opacity-0'}`}
              />

              <button
                type="button"
                onClick={() => scrollBy(-1)}
                disabled={!canLeft}
                aria-label="Scroll genres left"
                className="hidden lg:flex absolute top-1/2 -translate-y-1/2 -left-1 w-10 h-10
                           rounded-full bg-gray-900/90 backdrop-blur-md border border-white/15
                           text-white shadow-xl items-center justify-center transition-all duration-200
                           hover:bg-red-600 hover:border-red-500 active:scale-95
                           disabled:opacity-0 disabled:pointer-events-none"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                disabled={!canRight}
                aria-label="Scroll genres right"
                className="hidden lg:flex absolute top-1/2 -translate-y-1/2 -right-1 w-10 h-10
                           rounded-full bg-gray-900/90 backdrop-blur-md border border-white/15
                           text-white shadow-xl items-center justify-center transition-all duration-200
                           hover:bg-red-600 hover:border-red-500 active:scale-95
                           disabled:opacity-0 disabled:pointer-events-none"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {showGrid && <div className="flex flex-wrap gap-2">{genres.map(renderChip)}</div>}
        </>
      )}
    </section>
  );
};