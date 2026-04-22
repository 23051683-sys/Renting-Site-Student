import { useState } from 'react'

const initialValues = {
  title: '',
  description: '',
  price: '',
  category: 'Books',
  condition: 'Good',
  location: '',
  images: '',
}

function ListingFormModal({ isOpen, onClose, onSubmit, initialData }) {
  const [formValues, setFormValues] = useState(() =>
    initialData
      ? {
          ...initialData,
          images: initialData.images?.join(', ') || '',
        }
      : initialValues,
  )

  if (!isOpen) {
    return null
  }

  const updateField = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit({
      ...formValues,
      price: Number(formValues.price),
      images: formValues.images
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/30 p-4 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900"
      >
        <h2 className="mb-4 text-xl font-semibold text-indigo-950 dark:text-slate-50">
          {initialData ? 'Edit listing' : 'Add new listing'}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            required
            placeholder="Title"
            value={formValues.title}
            onChange={(event) => updateField('title', event.target.value)}
            className="rounded-xl border border-indigo-200 px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800"
          />
          <input
            required
            placeholder="Price"
            type="number"
            min="0"
            value={formValues.price}
            onChange={(event) => updateField('price', event.target.value)}
            className="rounded-xl border border-indigo-200 px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800"
          />
          <select
            value={formValues.category}
            onChange={(event) => updateField('category', event.target.value)}
            className="rounded-xl border border-indigo-200 px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800"
          >
            <option>Books</option>
            <option>Electronics</option>
            <option>Furniture</option>
            <option>Accessories</option>
            <option>Other</option>
          </select>
          <select
            value={formValues.condition}
            onChange={(event) => updateField('condition', event.target.value)}
            className="rounded-xl border border-indigo-200 px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800"
          >
            <option>Like New</option>
            <option>Good</option>
            <option>Fair</option>
          </select>
          <input
            required
            placeholder="Location"
            value={formValues.location}
            onChange={(event) => updateField('location', event.target.value)}
            className="rounded-xl border border-indigo-200 px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800"
          />
          <input
            placeholder="Image URLs (comma separated)"
            value={formValues.images}
            onChange={(event) => updateField('images', event.target.value)}
            className="rounded-xl border border-indigo-200 px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800"
          />
          <textarea
            required
            rows="4"
            placeholder="Description"
            value={formValues.description}
            onChange={(event) => updateField('description', event.target.value)}
            className="sm:col-span-2 rounded-xl border border-indigo-200 px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800"
          />
        </div>
        <div className="mt-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-indigo-200 px-4 py-2 text-sm dark:border-slate-700"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white transition hover:bg-indigo-500"
          >
            {initialData ? 'Save changes' : 'Create listing'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default ListingFormModal
