import { Navigate, Route, Routes } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import HomePage from './pages/HomePage.jsx'
import ListingDetailsPage from './pages/ListingDetailsPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import SignupPage from './pages/SignupPage.jsx'

function App() {
  const [searchText, setSearchText] = useState('')
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem('darkMode') === 'true',
  )

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const nextValue = !prev
      localStorage.setItem('darkMode', String(nextValue))
      document.body.classList.toggle('dark', nextValue)
      return nextValue
    })
  }

  useEffect(() => {
    document.body.classList.toggle('dark', darkMode)
  }, [darkMode])

  return (
    <div className="min-h-screen">
      <Navbar
        searchText={searchText}
        onSearchChange={setSearchText}
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
      />
      <main className="mx-auto w-full max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8">
        <Routes>
          <Route
            path="/"
            element={<HomePage searchText={searchText} darkMode={darkMode} />}
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/listing/:id" element={<ListingDetailsPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
