
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface FoodItem {
  id: string;
  name: string;
  calories: number;
}

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<FoodItem[]>([]);

  useEffect(() => {
    const fetchResults = async () => {
      if (query.length > 0) {
        try {
          const res = await fetch(`/api/food/search?q=${encodeURIComponent(query)}`);
          const data = await res.json();
          setResults(data.results);
        } catch (error) {
          console.error("Failed to fetch results", error);
        }
      } else {
        setResults([]);
      }
    };

    const debounce = setTimeout(fetchResults, 300);
    return () => clearTimeout(debounce);
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="bg-white p-4 shadow-sm sticky top-0 z-10">
        <div className="max-w-md mx-auto flex items-center gap-2">
            <Link href="/" className="text-gray-500 p-2">
                ←
            </Link>
            <input 
            type="text" 
            placeholder="Search food (e.g. Pizza, Apple)..." 
            className="flex-1 bg-gray-100 p-3 rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            />
        </div>
      </div>

      <div className="flex-1 max-w-md mx-auto w-full p-4">
        {results.length > 0 ? (
          <ul className="space-y-2">
            {results.map((item) => (
              <li key={item.id}>
                <Link href={`/result/${item.id}`} className="block bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow flex justify-between items-center">
                  <span className="font-medium text-lg">{item.name}</span>
                  <span className="text-gray-400">›</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : query.length > 0 ? (
          <div className="text-center text-gray-500 mt-10">
            <p>No results found for &quot;{query}&quot;</p>
            <p className="text-sm mt-2">Try &quot;Apple&quot;, &quot;Pizza&quot;, or &quot;Burger&quot;</p>
          </div>
        ) : (
            <div className="text-center text-gray-400 mt-10">
                Type to search...
            </div>
        )}
      </div>
    </div>
  );
}
