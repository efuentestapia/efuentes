import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Book, Search, BarChart2, Settings } from 'lucide-react';

const Navigation: React.FC = () => {
  const router = useRouter();

  const isActive = (pathname: string) => router.pathname === pathname;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-lg">
      <ul className="flex justify-around items-center h-16">
        <li>
          <Link href="/" className={`flex flex-col items-center ${isActive('/') ? 'text-blue-600' : 'text-gray-600'}`}>
            <Book size={24} />
            <span className="text-xs mt-1">Lector</span>
          </Link>
        </li>
        <li>
          <Link href="/search" className={`flex flex-col items-center ${isActive('/search') ? 'text-blue-600' : 'text-gray-600'}`}>
            <Search size={24} />
            <span className="text-xs mt-1">Búsqueda</span>
          </Link>
        </li>
        <li>
          <Link href="/analysis" className={`flex flex-col items-center ${isActive('/analysis') ? 'text-blue-600' : 'text-gray-600'}`}>
            <BarChart2 size={24} />
            <span className="text-xs mt-1">Análisis</span>
          </Link>
        </li>
        <li>
          <Link href="/settings" className={`flex flex-col items-center ${isActive('/settings') ? 'text-blue-600' : 'text-gray-600'}`}>
            <Settings size={24} />
            <span className="text-xs mt-1">Ajustes</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;

