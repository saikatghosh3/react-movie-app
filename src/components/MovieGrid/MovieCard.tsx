import { motion } from 'framer-motion';
import { Star, Calendar, Play, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Movie } from '../../types/movie';

interface MovieCardProps {
  movie: Movie;
  index?: number;
}

const formatVoteCount = (count: number): string => {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)}K`;
  return String(count);
};

export const MovieCard = ({ movie, index = 0 }: MovieCardProps) => {
  const isLowConfidence = movie.voteCount > 0 && movie.voteCount < 50;
  const hasRating = movie.voteCount > 0;

  return (
    <Link to={`/movie/${movie.id}`} className="block h-full min-w-0" aria-label={movie.title}>
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.3) }}
        className="relative bg-gradient-to-b from-gray-800/50 to-gray-900/50 backdrop-blur-sm
                   rounded-2xl overflow-hidden shadow-xl border border-white/10
                   group h-full flex flex-col cursor-pointer
                   transition-transform duration-200 ease-out
                   hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.99]
                   motion-reduce:transform-none"
      >
        <div className="relative overflow-hidden aspect-[2/3]">
          <img
            src={movie.posterPath}
            alt={movie.title}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent
                          opacity-60 transition-opacity duration-300 group-hover:opacity-80" />

          <div className="absolute inset-0 hidden sm:flex items-center justify-center opacity-0
                          group-hover:opacity-100 transition-opacity duration-300">
            <div
              className="w-12 h-12 sm:w-14 sm:h-14 bg-red-500 rounded-full flex items-center justify-center
                         shadow-2xl shadow-red-500/50 transition-transform duration-200
                         group-hover:scale-110"
            >
              <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white ml-0.5" />
            </div>
          </div>

          {hasRating && (
            <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-black/85 backdrop-blur-sm rounded-lg
                            px-1.5 sm:px-2.5 py-1 sm:py-1.5 flex items-center gap-1 border border-white/10">
              <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-yellow-500 fill-yellow-500" />
              <span className="text-white font-semibold text-[10px] sm:text-xs">
                {movie.voteAverage.toFixed(1)}
              </span>
            </div>
          )}

          {movie.releaseDate && (
            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-black/85 backdrop-blur-sm rounded-lg
                            px-1.5 sm:px-2.5 py-1 sm:py-1.5 flex items-center gap-1 border border-white/10">
              <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-400" />
              <span className="text-white font-semibold text-[10px] sm:text-xs">
                {new Date(movie.releaseDate).getFullYear()}
              </span>
            </div>
          )}

          {movie.video && (
            <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 bg-red-600/90 backdrop-blur-sm
                            rounded-md px-1.5 sm:px-2 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-bold
                            uppercase tracking-wide text-white border border-white/10">
              Video
            </div>
          )}
        </div>

        <div className="p-3 sm:p-4 flex flex-col flex-1 min-w-0">
          <h3
            className="text-sm sm:text-base font-bold text-white leading-snug
                       line-clamp-2 h-[2.5rem] sm:line-clamp-1 sm:h-[1.625rem]
                       transition-colors duration-300 group-hover:text-red-400"
          >
            {movie.title}
          </h3>

          <p className="hidden sm:block mt-1 h-4 text-[10px] uppercase tracking-wide text-gray-500 font-medium truncate">
            {movie.originalLanguage && movie.originalLanguage !== 'en' && movie.originalTitle !== movie.title
              ? movie.originalTitle
              : movie.originalLanguage
                ? movie.originalLanguage.toUpperCase()
                : '\u00A0'}
          </p>

          <p
            className="mt-1.5 text-gray-400 text-xs leading-[1.375rem] line-clamp-2
                       h-[2.75rem] overflow-hidden"
          >
            {movie.overview || '\u00A0'}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 pt-2 mt-auto min-h-[1.75rem]">
            <div
              className="flex items-center gap-1 min-w-0"
              title={hasRating ? `${formatVoteCount(movie.voteCount)} votes` : 'Not enough votes'}
            >
              <Star
                className={`w-3.5 h-3.5 shrink-0 ${hasRating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-600'}`}
              />
              <span
                className={`font-semibold text-xs ${
                  isLowConfidence ? 'text-gray-400' : 'text-white'
                }`}
              >
                {hasRating ? movie.voteAverage.toFixed(1) : 'NR'}
              </span>
              {hasRating && (
                <span className="hidden sm:inline-flex items-center gap-0.5 text-[10px] text-gray-500">
                  <Users className="w-2.5 h-2.5" />
                  {formatVoteCount(movie.voteCount)}
                </span>
              )}
            </div>

            <div className="hidden sm:flex flex-wrap gap-1 justify-end">
              {movie.genres.slice(0, 2).map((genre) => (
                <span
                  key={genre}
                  className="px-2 py-0.5 text-[10px] font-medium rounded-full
                           bg-white/5 text-gray-300 border border-white/5
                           group-hover:bg-red-500/10 group-hover:text-red-300
                           group-hover:border-red-500/20 transition-all duration-300"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.article>
    </Link>
  );
};