import { useState } from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-secondary border-b border-gray-700">
        <nav className="max-w-[1240px] mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-sans font-bold text-primary">
            Testklant
          </Link>
          
          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8 items-center">
            <li>
              <Link to="/" className="text-white hover:text-primary font-sans font-medium transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/over-ons" className="text-white hover:text-primary font-sans font-medium transition">
                Over ons
              </Link>
            </li>
            <li>
              <Link to="/diensten" className="text-white hover:text-primary font-sans font-medium transition">
                Diensten
              </Link>
            </li>
            <li>
              <Link to="/casestudys" className="text-white hover:text-primary font-sans font-medium transition">
                Projecten
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="bg-white text-primary font-sans text-sm px-8 py-4 rounded-none hover:bg-[#6d6d6d] hover:text-white transition-colors font-semibold"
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
            <span className={`h-0.5 w-6 bg-primary transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`h-0.5 w-6 bg-primary transition-opacity ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`h-0.5 w-6 bg-primary transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden bg-secondary border-t border-gray-700">
            <ul className="flex flex-col gap-0">
              <li>
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-6 py-3 text-white hover:bg-teal hover:text-dark border-b border-gray-700 transition font-sans"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/over-ons"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-6 py-3 text-white hover:bg-teal hover:text-dark border-b border-gray-700 transition font-sans"
                >
                  Over ons
                </Link>
              </li>
              <li>
                <Link
                  to="/diensten"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-6 py-3 text-white hover:bg-teal hover:text-dark border-b border-gray-700 transition font-sans"
                >
                  Diensten
                </Link>
              </li>
              <li>
                <Link
                  to="/casestudys"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-6 py-3 text-white hover:bg-teal hover:text-dark border-b border-gray-700 transition font-sans"
                >
                  Projecten
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-6 py-3 bg-primary text-dark hover:bg-white transition font-sans font-semibold"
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
      <footer className="bg-footer text-gray-300 mt-16">
        <div className="max-w-[1240px] mx-auto px-6 py-12">
          <div className="grid grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-primary font-sans font-bold mb-4">Testklant</h3>
              <p className="text-sm font-body">Websites voor ZZP'ers en MKB.</p>
            </div>
            <div>
              <h4 className="text-primary font-sans font-bold mb-4">Navigatie</h4>
              <ul className="space-y-2 text-sm font-body">
                <li><Link to="/" className="hover:text-primary transition">Home</Link></li>
                <li><Link to="/over-ons" className="hover:text-primary transition">Over ons</Link></li>
                <li><Link to="/diensten" className="hover:text-primary transition">Diensten</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-primary font-sans font-bold mb-4">Contact</h4>
              <p className="text-sm font-body">Vragen? Neem contact op via het contactformulier.</p>
            </div>
            <div>
              <h4 className="text-primary font-sans font-bold mb-4">Info</h4>
              <ul className="space-y-2 text-sm font-body">
                <li><Link to="/contact" className="hover:text-primary transition">Vraag offerte aan</Link></li>
                <li><a href="#" className="hover:text-primary transition">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm font-body">
            <p>&copy; 2026 Testklant. Alle rechten voorbehouden.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
