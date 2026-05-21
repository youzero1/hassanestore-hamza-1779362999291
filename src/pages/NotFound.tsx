import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <h1 className="text-7xl font-extrabold text-brand-light">404</h1>
      <p className="mt-4 text-2xl font-bold text-white">Page not found</p>
      <p className="mt-2 text-gray-400">The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="inline-block mt-6 px-5 py-2.5 bg-brand hover:bg-brand-dark text-white font-semibold rounded-lg">
        Back to home
      </Link>
    </div>
  );
}
