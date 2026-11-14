import { motion } from 'framer-motion';
import { Film } from 'lucide-react';

interface LoadingSpinnerProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZES = {
  sm: { ring: 'h-14 w-14', icon: 'w-5 h-5', dot: 'h-1.5 w-1.5', gap: 'gap-3' },
  md: { ring: 'h-20 w-20', icon: 'w-7 h-7', dot: 'h-2 w-2', gap: 'gap-4' },
  lg: { ring: 'h-28 w-28', icon: 'w-10 h-10', dot: 'h-2.5 w-2.5', gap: 'gap-5' }
} as const;

export const LoadingSpinner = ({ label, size = 'md' }: LoadingSpinnerProps) => {
  const s = SIZES[size];

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label ?? 'Loading'}
      className={`flex flex-col items-center justify-center ${s.gap}`}
    >
      <div className={`relative ${s.ring}`}>
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-2 border-white/10"
        />
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-red-500 border-r-red-500/60"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          aria-hidden="true"
          className="absolute inset-1.5 rounded-full border border-transparent border-b-red-400/40 border-l-red-400/20"
          animate={{ rotate: -360 }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{
              scale: [1, 1.12, 1],
              opacity: [0.85, 1, 0.85]
            }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative flex items-center justify-center"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-xl bg-red-500/20 blur-md"
            />
            <span className="relative p-2 rounded-xl bg-gradient-to-br from-red-500 to-red-700 shadow-lg shadow-red-500/40">
              <Film className={`${s.icon} text-white`} />
            </span>
          </motion.div>
        </div>

        <motion.span
          aria-hidden="true"
          className="absolute -top-0.5 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-red-400"
          animate={{ opacity: [1, 0.3, 1], scale: [1, 0.7, 1] }}
          transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div aria-hidden="true" className="flex items-center gap-1.5 -mt-1">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className={`${s.dot} rounded-full bg-red-500`}
            animate={{
              y: [0, -5, 0],
              opacity: [0.35, 1, 0.35],
              backgroundColor: ['rgb(239 68 68 / 0.35)', 'rgb(248 113 113)', 'rgb(239 68 68 / 0.35)']
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.15
            }}
          />
        ))}
      </div>

      {label && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-gray-400 text-center max-w-[16rem] px-2"
        >
          {label}
        </motion.p>
      )}

      <span className="sr-only">{label ?? 'Loading content'}</span>
    </div>
  );
};
