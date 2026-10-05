import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

const getWindow = (totalPages: number, currentPage: number, size: number): number[] => {
  if (totalPages <= size) return Array.from({ length: totalPages }, (_, i) => i + 1);

  const start = Math.min(Math.max(currentPage - Math.floor(size / 2), 1), totalPages - size + 1);
  return Array.from({ length: size }, (_, i) => start + i);
};

export const Pagination = ({ totalPages, currentPage, onPageChange }: PaginationProps) => {
  const [viewport, setViewport] = useState(() =>
    typeof window === 'undefined' ? 1024 : window.innerWidth
  );

  useEffect(() => {
    const onResize = () => setViewport(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (totalPages <= 1) return null;

  const compact = viewport < 640;
  const slots = viewport < 380 ? 3 : compact ? 5 : 7;
  const pages = getWindow(totalPages, currentPage, slots);
  const safePage = Math.min(Math.max(currentPage, 1), totalPages);

  const sizeClass = compact ? 'w-9 h-9' : 'w-10 h-10';

  const goTo = (page: number) => {
    const next = Math.min(Math.max(page, 1), totalPages);
    if (next !== safePage) onPageChange(next);
  };

  const navButton =
    `flex items-center justify-center ${sizeClass} rounded-lg bg-primary-500/20 text-primary-300 ` +
    'hover:bg-primary-500/30 transition-colors disabled:opacity-40 disabled:pointer-events-none';

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1 sm:gap-2 flex-wrap">
      <button
        type="button"
        onClick={() => goTo(safePage - 1)}
        disabled={safePage === 1}
        aria-label="Previous page"
        className={navButton}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => goTo(page)}
          aria-label={`Page ${page}`}
          aria-current={safePage === page ? 'page' : undefined}
          className={`flex items-center justify-center ${sizeClass} rounded-lg text-sm font-medium transition-colors ${
            safePage === page
              ? 'bg-primary-500 text-white'
              : 'bg-primary-500/20 text-primary-300 hover:bg-primary-500/30'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        onClick={() => goTo(safePage + 1)}
        disabled={safePage === totalPages}
        aria-label="Next page"
        className={navButton}
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </nav>
  );
};