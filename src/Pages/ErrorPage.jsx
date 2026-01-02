import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';


export default function ErrorPage() {
  return (
    <div className="min-h-[85vh] bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="mb-4">
          <h1 className="text-7xl font-bold text-transparent bg-clip-text bg-linear-to-r from-[#6569d1] via-[#6ca5d8] to-[#aca991]">
            404
          </h1>
        </div>

        <h2 className="text-4xl font-bold text-white mb-4">Page Not Found</h2>
        <p className="text-lg text-gray-400 mb-8 max-w-md mx-auto">
          Sorry, the page you're looking for doesn't exist. It might have been moved or deleted.
        </p>

        <Link to="/"
          
          className="inline-flex items-center gap-2 bg-linear-to-r from-[#6569d1] via-[#6ca5d8] to-[#aca991] text-white font-semibold px-8 py-3 rounded-lg hover:shadow-lg transition-all duration-500 hover:scale-105"
        >
          <ArrowLeft size={20} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}