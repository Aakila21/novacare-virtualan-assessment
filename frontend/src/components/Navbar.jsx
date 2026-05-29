import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logoutUser } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logoutUser()
    navigate('/')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-teal-600 rounded-xl flex items-center justify-center">
              <span className="text-white text-lg font-bold">N</span>
            </div>
            <span className="text-gray-900 font-bold text-lg leading-tight">
              NovaCare<br />
              <span className="text-teal-600 text-xs font-medium tracking-wide">MULTI SPECIALITY CLINIC</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="/#about" className="text-gray-600 hover:text-teal-600 font-medium transition-colors">About</a>
            <a href="/#services" className="text-gray-600 hover:text-teal-600 font-medium transition-colors">Services</a>
            <a href="/#doctors" className="text-gray-600 hover:text-teal-600 font-medium transition-colors">Doctors</a>
            <a href="/#contact" className="text-gray-600 hover:text-teal-600 font-medium transition-colors">Contact</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                {user.role === 'admin' ? (
                  <Link to="/admin" className="text-gray-600 hover:text-teal-600 font-medium transition-colors">
                    Admin Panel
                  </Link>
                ) : (
                  <Link to="/dashboard" className="text-gray-600 hover:text-teal-600 font-medium transition-colors">
                    My Bookings
                  </Link>
                )}
                <span className="text-gray-400">|</span>
                <span className="text-gray-700 font-medium text-sm">{user.name}</span>
                <button onClick={handleLogout} className="btn-outline text-sm py-2">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-outline text-sm py-2">
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-sm py-2">
                  Register
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden text-gray-600 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
          <a href="/#about" className="block text-gray-600 hover:text-teal-600 font-medium">About</a>
          <a href="/#services" className="block text-gray-600 hover:text-teal-600 font-medium">Services</a>
          <a href="/#doctors" className="block text-gray-600 hover:text-teal-600 font-medium">Doctors</a>
          <a href="/#contact" className="block text-gray-600 hover:text-teal-600 font-medium">Contact</a>
          {user ? (
            <>
              {user.role === 'admin' ? (
                <Link to="/admin" className="block text-gray-600 hover:text-teal-600 font-medium">Admin Panel</Link>
              ) : (
                <Link to="/dashboard" className="block text-gray-600 hover:text-teal-600 font-medium">My Bookings</Link>
              )}
              <button onClick={handleLogout} className="w-full text-left text-red-500 font-medium">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="block text-gray-600 hover:text-teal-600 font-medium">Login</Link>
              <Link to="/register" className="block text-teal-600 font-semibold">Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  )
}