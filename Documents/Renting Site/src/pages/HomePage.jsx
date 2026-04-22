import { useMemo, useState } from 'react'
import EmptyState from '../components/EmptyState'
import ListingCard from '../components/ListingCard'
import SkeletonCard from '../components/SkeletonCard'
import { useListings } from '../hooks/useListings'

function HomePage({ searchText }) {
  const [category, setCategory] = useState('')
  const [location, setLocation] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sortBy, setSortBy] = useState('newest')

  const filters = useMemo(
    () => ({ searchText, category, location, minPrice, maxPrice, sortBy }),
    [searchText, category, location, minPrice, maxPrice, sortBy],
  )

  const { filteredListings, loadingListings } = useListings(filters)

  return (
    <div className="space-y-7">
      <section className="rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-500 p-6 text-white shadow-xl">
        <h1 className="text-2xl font-bold sm:text-3xl">Find what students need, nearby</h1>
        <p className="mt-2 text-indigo-100">
          Rent or buy verified student essentials from your campus community.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-3 rounded-2xl border border-indigo-100 bg-white p-4 dark:border-slate-700 dark:bg-slate-900 md:grid-cols-5">
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="rounded-xl border border-indigo-100 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
        >
          <option value="">All categories</option>
          <option value="Books">Books</option>
          <option value="Electronics">Electronics</option>
          <option value="Furniture">Furniture</option>
          <option value="Accessories">Accessories</option>
          <option value="Other">Other</option>
        </select>
        <input
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          placeholder="Filter by location"
          className="rounded-xl border border-indigo-100 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
        />
        <input
          type="number"
          min="0"
          value={minPrice}
          onChange={(event) => setMinPrice(event.target.value)}
          placeholder="Min price"
          className="rounded-xl border border-indigo-100 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
        />
        <input
          type="number"
          min="0"
          value={maxPrice}
          onChange={(event) => setMaxPrice(event.target.value)}
          placeholder="Max price"
          className="rounded-xl border border-indigo-100 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
        />
        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
          className="rounded-xl border border-indigo-100 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
        >
          <option value="newest">Newest first</option>
          <option value="priceAsc">Price low to high</option>
        </select>
      </section>

      {loadingListings ? (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array.from({ length: 6 })].map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </section>
      ) : filteredListings.length === 0 ? (
        <EmptyState text="Try changing search, category, location, or price range." />
      ) : (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </section>
      )}
    </div>
  )
}

export default HomePage
