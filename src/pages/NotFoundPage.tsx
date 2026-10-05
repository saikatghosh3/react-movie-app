import { Link } from 'react-router-dom';
import { Film, Home } from 'lucide-react';
import { Header } from '../components/Header';
import { BROWSE_TABS } from '../config/navigation';

export const NotFoundPage = () => (
  <div className="min-h-screen bg-gray-950 flex flex-col">
    <Header />

    <main className="flex-1 flex items-center justify-center px-4 py-20">
      <div className="text-center max-w-md">
        <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
          <Film className="w-10 h-10 text-gray-600" />
        </div>
        <p className="text-red-500 font-bold text-sm tracking-widest mb-2">404</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">Page not found</h1>
        <p className="text-gray-400 mb-8">
          The page you are looking for does not exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3
                       bg-red-600 hover:bg-red-500 text-white rounded-xl font-medium transition-colors"
          >
            <Home className="w-4 h-4" />
            Back to home
          </Link>

          {BROWSE_TABS.slice(0, 3).map((tab) => (
            <Link
              key={tab.category}
              to={`/?category=${tab.category}`}
              className="w-full sm:w-auto px-5 py-3 bg-white/5 hover:bg-white/10 text-gray-300
                         hover:text-white rounded-xl border border-white/10 font-medium transition-colors"
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </div>
    </main>
  </div>
);