import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import OverOnsPage from './pages/OverOnsPage'
import DienstenPage from './pages/DienstenPage'
import CaseStudysPage from './pages/CaseStudysPage'
import ContactPage from './pages/ContactPage'

function App() {
  return (
    <HelmetProvider>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/over-ons" element={<OverOnsPage />} />
            <Route path="/diensten" element={<DienstenPage />} />
            <Route path="/casestudys" element={<CaseStudysPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>
        </Routes>
      </Router>
    </HelmetProvider>
  )
}

export default App
