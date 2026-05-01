import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function OverOnsPage() {
  return (
    <>
      <Helmet>
        <title>Over Ons — Testklant | Webdesign ZZP & MKB</title>
        <meta name="description" content="Klein team, grote betrokkenheid. Wij bouwen websites voor ZZP'ers en MKB met een hands-on aanpak, korte lijnen en eerlijke prijzen." />
      </Helmet>
      <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Gewoon eerlijk over wat we doen
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Geen groot bureau, geen vage verhalen. Korte lijnen, persoonlijk contact en een website waar je trots op bent.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Wie we zijn</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              We zijn een klein, hands-on team dat websites bouwt voor ondernemers die verder willen. Geen grootse beloftes, maar concrete resultaten. We kennen onze klanten bij naam — en we houden het zo.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Onze werkwijze</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              We starten met luisteren. Wat doe jij, voor wie, en wat moet een bezoeker doen als hij op je site belandt? Vanuit die antwoorden bouwen we. Geen template die toevallig past, maar een site die gebouwd is voor jouw doelgroep.
            </p>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Waarom wij</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              ZZP'ers en MKB hebben geen negen maanden doorlooptijd en een budget van tienduizend euro. Wij weten dat. Onze aanpak is scherp geprijsd, snel en transparant. Jij weet altijd waar je aan toe bent.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Zin in een gesprek?
          </h2>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/contact"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-medium text-lg"
            >
              Neem contact op
            </Link>
            <Link
              to="/diensten"
              className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition font-medium text-lg"
            >
              Bekijk onze diensten
            </Link>
          </div>
        </div>
      </section>
      </div>
    </>
  )
}
