import { Film, Mail, Github, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LEGAL_LINKS } from '../config/navigation';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/genre/28', label: 'Action Movies' },
  { to: '/genre/35', label: 'Comedy Movies' },
  { to: '/genre/18', label: 'Drama Movies' }
];

const SOCIALS = [
  { label: 'Twitter', href: '#', Icon: Twitter },
  { label: 'GitHub', href: '#', Icon: Github },
  { label: 'Email', href: 'mailto:support@moviehub.com', Icon: Mail }
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 border-t border-gray-800 mt-auto">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
          <div className="col-span-2 md:col-span-1 space-y-4">
            <Link to="/" className="flex items-center space-x-2 w-fit">
              <Film className="w-7 h-7 sm:w-8 sm:h-8 text-primary-500" />
              <span className="text-lg sm:text-xl font-bold text-white">MovieHub</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Your ultimate destination for discovering and exploring movies from around the world.
            </p>
          </div>

          <nav aria-label="Quick links">
            <h2 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4">Quick Links</h2>
            <ul className="space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-primary-500 transition-colors text-sm inline-block py-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h2 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4">Legal</h2>
            <ul className="space-y-2">
              {LEGAL_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-primary-500 transition-colors text-sm inline-block py-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-1">
            <h2 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4">Connect</h2>
            <div className="flex gap-3 sm:gap-4">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/5
                             text-gray-400 hover:text-primary-500 hover:bg-white/10 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-gray-400 text-sm break-words">
              Contact us: support@moviehub.com
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 sm:pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
          <p>© {currentYear} MovieHub. All rights reserved.</p>
          <p className="mt-2 text-sm">You&apos;ll get the latest updates on movies here.</p>
        </div>
      </div>
    </footer>
  );
};