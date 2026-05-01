import { Outlet, Link } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-gray-900">
            Testklant
          </Link>
          <ul className="flex gap-6 items-center">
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
        </nav>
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
