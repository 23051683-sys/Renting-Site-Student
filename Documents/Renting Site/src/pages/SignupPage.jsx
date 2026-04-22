import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../hooks/useAuth'

function SignupPage() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    try {
      await signup(email, password)
      toast.success('Account created')
      navigate('/dashboard')
    } catch {
      toast.error('Could not create account')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto max-w-md rounded-2xl border border-indigo-100 bg-white p-6 shadow-lg dark:border-slate-700 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-indigo-950 dark:text-slate-100">Sign up</h1>
      <p className="mt-1 text-sm text-indigo-600 dark:text-slate-400">
        Join CampusRent to rent and sell quickly.
      </p>
      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <input
          type="email"
          required
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-xl border border-indigo-200 px-4 py-2 dark:border-slate-700 dark:bg-slate-800"
        />
        <input
          type="password"
          minLength={6}
          required
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="w-full rounded-xl border border-indigo-200 px-4 py-2 dark:border-slate-700 dark:bg-slate-800"
        />
        <button
          disabled={loading}
          className="w-full rounded-xl bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-500 disabled:opacity-70"
          type="submit"
        >
          {loading ? 'Creating account...' : 'Create account'}
        </button>
      </form>
      <p className="mt-4 text-sm text-indigo-700 dark:text-slate-300">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-indigo-600">
          Login
        </Link>
      </p>
    </section>
  )
}

export default SignupPage
