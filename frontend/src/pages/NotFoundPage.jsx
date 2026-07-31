import { Link } from 'react-router-dom';
import { Compass, AlertOctagon, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-2xl text-center">
        
        {/* Error Badge Icon */}
        <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-3xl flex items-center justify-center mx-auto mb-4 animate-bounce">
          <AlertOctagon className="w-8 h-8" />
        </div>

        {/* Error Code & Title */}
        <span className="text-xs font-extrabold uppercase tracking-widest text-rose-500 bg-rose-50 px-3 py-1 rounded-full">
          404 Error
        </span>

        <h1 className="text-3xl font-extrabold text-slate-900 mt-3 mb-2">Page Not Found</h1>
        <p className="text-xs text-slate-500 leading-relaxed mb-6">
          The page you are looking for doesn't exist, has been removed, or the link you followed is broken.
        </p>

        {/* Back to Homepage Button */}
        <Link
          to="/listings"
          className="inline-flex items-center justify-center gap-2 w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl transition shadow-md text-xs"
        >
          <Home className="w-4 h-4" />
          <span>Back to Homepage</span>
        </Link>

      </div>
    </div>
  );
}
