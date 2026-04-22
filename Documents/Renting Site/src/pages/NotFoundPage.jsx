import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="rounded-3xl border border-indigo-100 bg-white p-10 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <h1 className="text-5xl font-bold text-indigo-600">404</h1>
      <p className="mt-3 text-indigo-700 dark:text-slate-300">
        The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="mt-5 inline-block rounded-xl bg-indigo-600 px-4 py-2 text-white"
      >
        Back to home
      </Link>
    </div>
  )
}

export default NotFoundPage
