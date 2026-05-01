import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Websites voor ZZP & MKB | Testklant</title>
        <meta name="description" content="Betaalbare, professionele websites voor ZZP'ers en MKB. Snel geleverd, persoonlijk contact en design dat converteert. Vraag vandaag een offerte aan." />
      </Helmet>
      <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
              Een website die voor je werkt
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Betaalbare websites voor ZZP'ers en MKB — snel geleverd, persoonlijk contact, geen gedoe.
            </p>
          </div>
        </div>
      </section>

      {/* Main Message */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Je hebt geen duur bureau nodig om online indruk te maken. Je hebt een website die helder is, snel laadt en bezoekers omzet in klanten. Dat is wat wij bouwen.
            </p>
          </div>
        </div>
      </section>

      {/* USPs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Helder design</h3>
              <p className="text-gray-600">
                Duidelijke boodschap. Geen afleiding, geen toeters. Gewoon een website die werkt.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Snel geleverd</h3>
              <p className="text-gray-600">
                Binnen weken online. We werken rechtstreeks met jou samen — geen accountmanagers, geen vage offertes.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Persoonlijk contact</h3>
              <p className="text-gray-600">
                Je spreekt rechtstreeks met het team. Geen verrassingen achteraf, geen verstopte kosten.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Hoe we werken</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              We starten met een gesprek. Jij vertelt wat je nodig hebt, wij vertalen dat naar een site die doet wat hij moet doen. Van concept tot go-live begeleiden we je stap voor stap.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Klaar om te beginnen?
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Vraag vandaag een offerte aan. We reageren binnen één werkdag.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/contact"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-medium text-lg"
            >
              Vraag een offerte aan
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
