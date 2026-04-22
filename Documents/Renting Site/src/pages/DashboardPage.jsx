import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import EmptyState from '../components/EmptyState'
import ListingCard from '../components/ListingCard'
import ListingFormModal from '../components/ListingFormModal'
import { useAuth } from '../hooks/useAuth'
import { createListing, editListing, removeListing, useListings } from '../hooks/useListings'

function DashboardPage() {
  const { user } = useAuth()
  const { listings } = useListings()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingListing, setEditingListing] = useState(null)

  const myListings = useMemo(
    () => listings.filter((item) => item.ownerId === user?.uid),
    [listings, user?.uid],
  )

  const soldOrRented = useMemo(
    () => myListings.filter((item) => item.status !== 'available'),
    [myListings],
  )

  const handleCreate = async (payload) => {
    try {
      await createListing({
        ...payload,
        ownerId: user.uid,
        ownerEmail: user.email,
      })
      toast.success('Listing created')
      setIsModalOpen(false)
    } catch {
      toast.error('Failed to create listing')
    }
  }

  const handleEdit = async (payload) => {
    try {
      await editListing(editingListing.id, payload)
      toast.success('Listing updated')
      setIsModalOpen(false)
      setEditingListing(null)
    } catch {
      toast.error('Failed to update listing')
    }
  }

  const handleDelete = async (id) => {
    try {
      await removeListing(id)
      toast.success('Listing deleted')
    } catch {
      toast.error('Failed to delete listing')
    }
  }

  return (
    <div className="space-y-8">
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div>
          <h1 className="text-2xl font-bold text-indigo-950 dark:text-slate-50">
            My Dashboard
          </h1>
          <p className="text-sm text-indigo-600 dark:text-slate-400">
            Manage your listed, rented, and sold items.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingListing(null)
            setIsModalOpen(true)
          }}
          className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
          type="button"
        >
          Add listing
        </button>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-indigo-950 dark:text-slate-100">
          Uploaded items
        </h2>
        {myListings.length === 0 ? (
          <EmptyState text="You have not added any listings yet." />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {myListings.map((listing) => (
              <div key={listing.id} className="space-y-2">
                <ListingCard listing={listing} />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      const nextStatus =
                        listing.status === 'available' ? 'sold' : 'available'
                      try {
                        await editListing(listing.id, { status: nextStatus })
                        toast.success(
                          nextStatus === 'sold'
                            ? 'Marked as sold/rented'
                            : 'Marked as available',
                        )
                      } catch {
                        toast.error('Could not update status')
                      }
                    }}
                    className="flex-1 rounded-lg bg-slate-700 py-2 text-sm text-white"
                  >
                    {listing.status === 'available' ? 'Mark sold' : 'Mark available'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingListing(listing)
                      setIsModalOpen(true)
                    }}
                    className="flex-1 rounded-lg border border-indigo-200 py-2 text-sm dark:border-slate-700"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(listing.id)}
                    className="flex-1 rounded-lg bg-rose-600 py-2 text-sm text-white"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-indigo-950 dark:text-slate-100">
          Rented / Sold
        </h2>
        {soldOrRented.length === 0 ? (
          <EmptyState text="No rented or sold items yet." />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {soldOrRented.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </section>

      <ListingFormModal
        key={editingListing?.id || 'new'}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingListing(null)
        }}
        onSubmit={editingListing ? handleEdit : handleCreate}
        initialData={editingListing}
      />
    </div>
  )
}

export default DashboardPage
