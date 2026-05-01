import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function DienstenPage() {
  return (
    <>
      <Helmet>
        <title>Diensten — Webdesign voor ZZP & MKB | Testklant</title>
        <meta name="description" content="Professionele websites voor ZZP'ers en MKB. Helder proces, eerlijke prijs en een eindresultaat waar je mee voor de dag komt. Bekijk onze diensten." />
      </Helmet>
      <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Wat we voor je bouwen
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Van een heldere bedrijfswebsite tot een pagina die leads genereert — voor een prijs die past bij een ondernemer.
            </p>
          </div>
        </div>
      </section>

      {/* Main Service */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Professionele websites</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Een professionele website die jouw bedrijf goed neerzet. Helder design, duidelijke structuur en een contactmogelijkheid die werkt. Geschikt voor ZZP'ers en klein MKB die serieus online willen staan.
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Hoe het werkt</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Intake</h3>
              <p className="text-gray-600">
                We bespreken jouw doel, doelgroep en stijl.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Ontwerp</h3>
              <p className="text-gray-600">
                Je ziet een eerste versie en geeft feedback.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Bouw</h3>
              <p className="text-gray-600">
                We zetten het live op jouw domein.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Oplevering</h3>
              <p className="text-gray-600">
                Je ontvangt de site en weet hoe je hem gebruikt.
              </p>
            </div>
          </div>
          <p className="text-center text-gray-700 mt-8 font-medium">
            Geen lange wachttijden. Geen verborgen kosten.
          </p>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Wat je krijgt</h2>
            <ul className="space-y-4 text-lg text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">✓</span>
                <span>Een snelle, mobielvriendelijke website</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">✓</span>
                <span>Contactformulier dat werkt</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">✓</span>
                <span>Design afgestemd op jouw huisstijl</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">✓</span>
                <span>Een team dat bereikbaar blijft als je vragen hebt</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Interesse?
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Vraag een offerte aan en laten we een plan maken.
          </p>
          <Link
            to="/contact"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-medium text-lg"
          >
            Vraag een offerte aan
          </Link>
        </div>
      </section>
      </div>
    </>
  )
}
