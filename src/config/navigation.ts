import { CalendarDays, Clapperboard, Flame, Play, Star } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { BROWSE_LABELS, type SortOption } from '../services/tmdbApi';
import type { BrowseCategory } from '../types/movie';

export interface BrowseTab {
  category: BrowseCategory;
  label: string;
  icon: LucideIcon;
  defaultSort: SortOption;
  minVotes?: number;
}

const CATEGORY_META: Record<
  BrowseCategory,
  { icon: LucideIcon; defaultSort: SortOption; minVotes?: number }
> = {
  popular: { icon: Clapperboard, defaultSort: 'popularity.desc' },
  trending: { icon: Flame, defaultSort: 'popularity.desc' },
  top_rated: { icon: Star, defaultSort: 'vote_average.desc', minVotes: 500 },
  now_playing: { icon: Play, defaultSort: 'primary_release_date.desc' },
  upcoming: { icon: CalendarDays, defaultSort: 'primary_release_date.asc' }
};

export const BROWSE_TABS: BrowseTab[] = (Object.keys(BROWSE_LABELS) as BrowseCategory[]).map(
  (category) => ({
    category,
    label: BROWSE_LABELS[category],
    ...CATEGORY_META[category]
  })
);

export const DEFAULT_BROWSE_CATEGORY: BrowseCategory = 'popular';

export const isBrowseCategory = (value: string | null): value is BrowseCategory =>
  value !== null && value in CATEGORY_META;

export const getBrowseTab = (category: BrowseCategory): BrowseTab =>
  BROWSE_TABS.find((tab) => tab.category === category) ?? BROWSE_TABS[0];

export interface LegalLink {
  to: string;
  label: string;
  description: string;
}

export const LEGAL_LINKS: LegalLink[] = [
  { to: '/privacy-policy', label: 'Privacy Policy', description: 'How we handle your data' },
  { to: '/terms-of-service', label: 'Terms of Service', description: 'Terms you agree to' },
  { to: '/cookie-policy', label: 'Cookie Policy', description: 'Cookies we use' }
];

export const GENRES_ANCHOR = 'genres';

export const browsePath = (category: BrowseCategory): string => `/?category=${category}`;