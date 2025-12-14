
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50 text-gray-900">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-orange-600 tracking-tight">CalorieBurn</h1>
        <p className="text-gray-500 mt-2">See what it takes to burn it off</p>
      </div>
      
      <div className="w-full max-w-sm space-y-4">
        <Link href="/camera?mode=camera" className="block w-full group">
          <div className="w-full bg-white border-2 border-blue-100 hover:border-blue-500 transition-colors p-6 rounded-2xl shadow-sm flex flex-col items-center group-active:scale-95 duration-150">
            <span className="text-4xl mb-2">📷</span>
            <span className="text-lg font-semibold text-blue-900">Take Photo</span>
          </div>
        </Link>
        
        <Link href="/camera?mode=upload" className="block w-full group">
          <div className="w-full bg-white border-2 border-green-100 hover:border-green-500 transition-colors p-6 rounded-2xl shadow-sm flex flex-col items-center group-active:scale-95 duration-150">
             <span className="text-4xl mb-2">🖼️</span>
             <span className="text-lg font-semibold text-green-900">Upload Image</span>
          </div>
        </Link>
        
        <Link href="/search" className="block w-full group">
          <div className="w-full bg-white border-2 border-gray-200 hover:border-gray-400 transition-colors p-4 rounded-xl shadow-sm flex items-center text-gray-500 group-active:scale-95 duration-150">
            <span className="mr-3 text-xl">🔍</span>
            <span className="text-lg">Search food...</span>
          </div>
        </Link>
      </div>
    </div>
  );
}
