import { SearchX } from 'lucide-react'

function EmptyState({ text }) {
  return (
    <div className="rounded-2xl border border-dashed border-indigo-200 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
      <SearchX className="mx-auto mb-4 h-12 w-12 text-indigo-300" />
      <h3 className="text-lg font-semibold text-indigo-950 dark:text-slate-100">
        No listings found
      </h3>
      <p className="mt-2 text-sm text-indigo-600/80 dark:text-slate-300/80">{text}</p>
    </div>
  )
}

export default EmptyState
