import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const Sidebar: React.FC = () => {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="w-64 bg-white shadow-md">
      <div className="p-4">
        <h1 className="text-2xl font-bold">Biblical Software</h1>
      </div>
      <ul className="space-y-2 p-4">
        <li>
          <Link href="/" className={`block p-2 rounded ${isActive('/') ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}>
            Home
          </Link>
        </li>
        <li>
          <Link href="/bible" className={`block p-2 rounded ${isActive('/bible') ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}>
            Bible
          </Link>
        </li>
        <li>
          <Link href="/concordance" className={`block p-2 rounded ${isActive('/concordance') ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}>
            Concordance
          </Link>
        </li>
        <li>
          <Link href="/commentary" className={`block p-2 rounded ${isActive('/commentary') ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}>
            Commentary
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Sidebar

