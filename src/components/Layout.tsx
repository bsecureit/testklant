import { useState } from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-gray-900">
            Testklant
          </Link>
          
          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-6 items-center">
            <li>
              <Link to="/" className="text-gray-700 hover:text-gray-900 font-medium transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/over-ons" className="text-gray-700 hover:text-gray-900 font-medium transition">
                Over ons
              </Link>
            </li>
            <li>
              <Link to="/diensten" className="text-gray-700 hover:text-gray-900 font-medium transition">
                Diensten
              </Link>
            </li>
            <li>
              <Link to="/casestudys" className="text-gray-700 hover:text-gray-900 font-medium transition">
                Projecten
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
              >
                Contact
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={`h-0.5 w-6 bg-gray-900 transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`h-0.5 w-6 bg-gray-900 transition-opacity ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`h-0.5 w-6 bg-gray-900 transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden bg-gray-50 border-t border-gray-200">
            <ul className="flex flex-col gap-0">
              <li>
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 sm:px-6 lg:px-8 py-3 text-gray-700 hover:bg-gray-100 border-b border-gray-200 transition"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/over-ons"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 sm:px-6 lg:px-8 py-3 text-gray-700 hover:bg-gray-100 border-b border-gray-200 transition"
                >
                  Over ons
                </Link>
              </li>
              <li>
                <Link
                  to="/diensten"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 sm:px-6 lg:px-8 py-3 text-gray-700 hover:bg-gray-100 border-b border-gray-200 transition"
                >
                  Diensten
                </Link>
              </li>
              <li>
                <Link
                  to="/casestudys"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 sm:px-6 lg:px-8 py-3 text-gray-700 hover:bg-gray-100 border-b border-gray-200 transition"
                >
                  Projecten
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 sm:px-6 lg:px-8 py-3 bg-blue-600 text-white hover:bg-blue-700 transition font-medium"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold mb-4">Testklant</h3>
              <p className="text-sm">Websites voor ZZP'ers en MKB.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Navigatie</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-white transition">Home</Link></li>
                <li><Link to="/over-ons" className="hover:text-white transition">Over ons</Link></li>
                <li><Link to="/diensten" className="hover:text-white transition">Diensten</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contact</h4>
              <p className="text-sm">Vragen? Neem contact op via het contactformulier.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Info</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/contact" className="hover:text-white transition">Vraag offerte aan</Link></li>
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2026 Testklant. Alle rechten voorbehouden.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
