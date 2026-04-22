import { Link, useNavigate } from 'react-router-dom'
import { MoonStar, Search, Sun, UserRound } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../hooks/useAuth'

function Navbar({ searchText, onSearchChange, darkMode, onToggleDarkMode }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logout()
      toast.success('Logged out successfully')
      navigate('/login')
    } catch {
      toast.error('Failed to logout')
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-indigo-100 bg-white/80 backdrop-blur-lg dark:border-slate-700 dark:bg-slate-900/80">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="text-lg font-bold tracking-tight text-indigo-600 dark:text-indigo-300"
        >
          CampusRent
        </Link>

        <div className="relative hidden flex-1 md:block">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-indigo-300" />
          <input
            value={searchText}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search books, laptops, bikes..."
            className="w-full rounded-xl border border-indigo-100 bg-indigo-50/70 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200 dark:border-slate-600 dark:bg-slate-800"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleDarkMode}
            className="rounded-full bg-indigo-50 p-2 text-indigo-600 transition hover:bg-indigo-100 dark:bg-slate-800 dark:text-indigo-300"
            type="button"
          >
            {darkMode ? <Sun size={18} /> : <MoonStar size={18} />}
          </button>
          {user ? (
            <>
              <Link
                to="/dashboard"
                className="hidden rounded-lg bg-indigo-600 px-3 py-2 text-sm text-white transition hover:bg-indigo-500 sm:block"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-lg border border-indigo-200 px-3 py-2 text-sm text-indigo-700 transition hover:bg-indigo-50 dark:border-slate-600 dark:text-indigo-200 dark:hover:bg-slate-800"
                type="button"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm text-white transition hover:bg-indigo-500"
            >
              <UserRound size={16} />
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar
