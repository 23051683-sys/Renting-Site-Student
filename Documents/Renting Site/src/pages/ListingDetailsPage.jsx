import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Mail, MapPin, Tag } from 'lucide-react'
import ListingCard from '../components/ListingCard'
import { useListings } from '../hooks/useListings'

function ListingDetailsPage() {
  const { id } = useParams()
  const { listings, loadingListings } = useListings()
  const [selectedImage, setSelectedImage] = useState(0)

  const listing = useMemo(
    () => listings.find((item) => item.id === id),
    [listings, id],
  )

  const relatedListings = useMemo(() => {
    if (!listing) {
      return []
    }
    return listings
      .filter(
        (item) => item.id !== listing.id && item.category === listing.category,
      )
      .slice(0, 3)
  }, [listing, listings])

  if (loadingListings) {
    return <p className="rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-900">Loading...</p>
  }

  if (!listing) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm dark:bg-slate-900">
        <h2 className="text-xl font-semibold">Listing not found</h2>
        <Link className="mt-4 inline-block text-indigo-600" to="/">
          Back to home
        </Link>
      </div>
    )
  }

  const images =
    listing.images?.length > 0
      ? listing.images
      : [
          'https://images.unsplash.com/photo-1496939376851-89342e90adcd?auto=format&fit=crop&w=1000&q=80',
        ]

  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-3xl border border-indigo-100 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900 md:grid-cols-2">
        <div className="space-y-3">
          <img
            src={images[selectedImage]}
            alt={listing.title}
            className="h-80 w-full rounded-2xl object-cover"
          />
          <div className="flex gap-2 overflow-x-auto pb-1">
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setSelectedImage(index)}
                className={`h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 ${
                  selectedImage === index
                    ? 'border-indigo-500'
                    : 'border-transparent'
                }`}
              >
                <img
                  src={image}
                  alt="Listing preview"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 p-2">
          <h1 className="text-3xl font-bold text-indigo-950 dark:text-slate-100">
            {listing.title}
          </h1>
          <p className="text-indigo-700 dark:text-slate-300">{listing.description}</p>
          <div className="flex flex-wrap gap-2 text-sm text-indigo-700 dark:text-slate-300">
            <span className="rounded-full bg-indigo-50 px-3 py-1 dark:bg-slate-800">
              <Tag size={14} className="mr-1 inline" />
              {listing.category}
            </span>
            <span className="rounded-full bg-indigo-50 px-3 py-1 dark:bg-slate-800">
              {listing.condition}
            </span>
            <span className="rounded-full bg-indigo-50 px-3 py-1 dark:bg-slate-800">
              <MapPin size={14} className="mr-1 inline" />
              {listing.location}
            </span>
          </div>
          <p className="text-3xl font-bold text-indigo-600">${listing.price}</p>
          <div className="rounded-xl bg-indigo-50 p-4 text-sm text-indigo-700 dark:bg-slate-800 dark:text-slate-300">
            <p className="font-semibold">Owner details</p>
            <p className="mt-1 inline-flex items-center gap-1">
              <Mail size={14} />
              {listing.ownerEmail}
            </p>
          </div>
          <button
            type="button"
            onClick={() => toast.success('Request sent to owner')}
            className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-500"
          >
            Rent / Buy
          </button>
        </div>
      </section>

      {relatedListings.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-indigo-950 dark:text-slate-100">
            Related items
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedListings.map((item) => (
              <ListingCard key={item.id} listing={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default ListingDetailsPage
