import { useEffect, useMemo, useState } from 'react'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from 'firebase/firestore'
import { db } from '../firebase/config'

const listingsRef = collection(db, 'listings')

export function useListings(filters) {
  const [listings, setListings] = useState([])
  const [loadingListings, setLoadingListings] = useState(true)

  useEffect(() => {
    const q = query(listingsRef, orderBy('createdAt', 'desc'))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))
      setListings(data)
      setLoadingListings(false)
    })

    return () => unsubscribe()
  }, [])

  const filteredListings = useMemo(() => {
    if (!filters) {
      return listings
    }

    const { searchText, category, minPrice, maxPrice, location, sortBy } = filters
    const searchLower = searchText?.toLowerCase()?.trim() || ''
    const locationLower = location?.toLowerCase()?.trim() || ''

    const result = listings.filter((listing) => {
      const title = listing.title?.toLowerCase() || ''
      const desc = listing.description?.toLowerCase() || ''
      const listingLocation = listing.location?.toLowerCase() || ''
      const currentPrice = Number(listing.price || 0)
      const min = minPrice ? Number(minPrice) : 0
      const max = maxPrice ? Number(maxPrice) : Number.POSITIVE_INFINITY

      const matchesSearch =
        !searchLower || title.includes(searchLower) || desc.includes(searchLower)
      const matchesCategory = !category || listing.category === category
      const matchesLocation =
        !locationLower || listingLocation.includes(locationLower)
      const matchesPrice = currentPrice >= min && currentPrice <= max

      return matchesSearch && matchesCategory && matchesLocation && matchesPrice
    })

    if (sortBy === 'priceAsc') {
      return result.sort((a, b) => Number(a.price) - Number(b.price))
    }
    if (sortBy === 'newest') {
      return result.sort((a, b) => Number(b.createdAt) - Number(a.createdAt))
    }
    return result
  }, [filters, listings])

  return { listings, filteredListings, loadingListings }
}

export async function createListing(payload) {
  await addDoc(listingsRef, {
    ...payload,
    createdAt: Date.now(),
    status: 'available',
  })
}

export async function editListing(id, updates) {
  await updateDoc(doc(db, 'listings', id), updates)
}

export async function removeListing(id) {
  await deleteDoc(doc(db, 'listings', id))
}
