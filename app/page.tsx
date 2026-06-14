import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-8">Welcome to Biblical Software</h1>
      <nav className="space-y-4">
        <Link href="/bible" className="block text-blue-500 hover:underline">
          Bible
        </Link>
        <Link href="/concordance" className="block text-blue-500 hover:underline">
          Concordance
        </Link>
        <Link href="/commentary" className="block text-blue-500 hover:underline">
          Commentary
        </Link>
      </nav>
    </div>
  )
}

