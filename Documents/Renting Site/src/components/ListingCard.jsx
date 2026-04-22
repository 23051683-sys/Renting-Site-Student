import { Link } from 'react-router-dom'
import { MapPin, Tag } from 'lucide-react'

function ListingCard({ listing }) {
  const image =
    listing.images?.[0] ||
    'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80'

  return (
    <article className="group overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900">
      <div className="overflow-hidden">
        <img
          src={image}
          alt={listing.title}
          className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-1 text-base font-semibold text-indigo-950 dark:text-slate-100">
            {listing.title}
          </h3>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 dark:bg-slate-800 dark:text-indigo-300">
            ${listing.price}
          </span>
        </div>
        <p className="line-clamp-2 text-sm text-indigo-700/70 dark:text-slate-300/80">
          {listing.description}
        </p>
        <div className="flex items-center justify-between text-xs text-indigo-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <Tag size={13} />
            {listing.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin size={13} />
            {listing.location}
          </span>
        </div>
        <Link
          to={`/listing/${listing.id}`}
          className="block rounded-xl bg-indigo-600 px-3 py-2 text-center text-sm font-medium text-white transition hover:bg-indigo-500"
        >
          View details
        </Link>
      </div>
    </article>
  )
}

export default ListingCard
