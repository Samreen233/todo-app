import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <h1 className="text-9xl font-black text-gray-200">404</h1>
      <p className="mt-4 text-2xl font-bold text-gray-800">Page Not Found</p>
      <p className="mt-2 text-gray-500">The page you're looking for doesn't exist or has been moved.</p>
      <Link 
        to="/" 
        className="mt-8 flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition shadow-lg shadow-blue-200"
      >
        <Home size={18} /> Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;
