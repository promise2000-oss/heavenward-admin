import Link from 'next/link'

export default function Sidebar() {
  return (
    <nav className="bg-gray-800 h-screen w-64 p-4 flex flex-col items-start text-white">
      <h2 className="text-xl font-bold mb-6 text-primary-400">Heavenward Admin</h2>
      <ul className="flex-1 space-y-4">
        <li>
          <Link
            href="/admin/dashboard"
            className={`block px-3 py-2 rounded-md text-white ${
              window.location.pathname === '/admin/dashboard' ? 'bg-primary-600 text-gray-900' : 'hover:bg-gray-700'
            }`}
          >
            Dashboard
          </Link>
        </li>
        <li>
          <Link
            href="/admin/properties"
            className={`block px-3 py-2 rounded-md text-white ${
              window.location.pathname === '/admin/properties' ? 'bg-primary-600 text-gray-900' : 'hover:bg-gray-700'
            }`}
          >
            Properties
          </Link>
        </li>
        <li>
          <Link
            href="/admin/insights"
            className={`block px-3 py-2 rounded-md text-white ${
              window.location.pathname === '/admin/insights' ? 'bg-primary-600 text-gray-900' : 'hover:bg-gray-700'
            }`}
          >
            Insights
          </Link>
        </li>
        <li>
          <Link
            href="/admin/opportunities"
            className={`block px-3 py-2 rounded-md text-white ${
              window.location.pathname === '/admin/opportunities' ? 'bg-primary-600 text-gray-900' : 'hover:bg-gray-700'
            }`}
          >
            Opportunities
          </Link>
        </li>
        <li>
          <Link
            href="/admin/settings"
            className={`block px-3 py-2 rounded-md text-white ${
              window.location.pathname === '/admin/settings' ? 'bg-primary-600 text-gray-900' : 'hover:bg-gray-700'
            }`}
          >
            Settings
          </Link>
        </li>
      </ul>
    </nav>
  )
}