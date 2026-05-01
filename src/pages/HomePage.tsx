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
      <section className="bg-secondary py-20 sm:py-28">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl font-sans font-semibold text-white mb-6">
              Een website die voor je werkt
            </h1>
            <p className="text-xl font-body text-muted mb-8 max-w-2xl mx-auto">
              Betaalbare websites voor ZZP'ers en MKB — snel geleverd, persoonlijk contact, geen gedoe.
            </p>
          </div>
        </div>
      </section>

      {/* Main Message */}
      <section className="py-16 bg-white">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <p className="text-lg font-body text-dark mb-8 leading-relaxed">
              Je hebt geen duur bureau nodig om online indruk te maken. Je hebt een website die helder is, snel laadt en bezoekers omzet in klanten. Dat is wat wij bouwen.
            </p>
          </div>
        </div>
      </section>

      {/* USPs */}
      <section className="py-16 bg-white">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-secondary text-white p-8 rounded-none border-l-4 border-primary">
              <h3 className="text-lg font-sans font-semibold text-primary mb-3">Helder design</h3>
              <p className="font-body text-muted">
                Duidelijke boodschap. Geen afleiding, geen toeters. Gewoon een website die werkt.
              </p>
            </div>
            <div className="bg-secondary text-white p-8 rounded-none border-l-4 border-primary">
              <h3 className="text-lg font-sans font-semibold text-primary mb-3">Snel geleverd</h3>
              <p className="font-body text-muted">
                Binnen weken online. We werken rechtstreeks met jou samen — geen accountmanagers, geen vage offertes.
              </p>
            </div>
            <div className="bg-secondary text-white p-8 rounded-none border-l-4 border-primary">
              <h3 className="text-lg font-sans font-semibold text-primary mb-3">Persoonlijk contact</h3>
              <p className="font-body text-muted">
                Je spreekt rechtstreeks met het team. Geen verrassingen achteraf, geen verstopte kosten.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-16 bg-white">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-sans font-semibold text-dark mb-6">Hoe we werken</h2>
            <p className="text-lg font-body text-dark leading-relaxed mb-8">
              We starten met een gesprek. Jij vertelt wat je nodig hebt, wij vertalen dat naar een site die doet wat hij moet doen. Van concept tot go-live begeleiden we je stap voor stap.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-[1240px] mx-auto px-6 text-center">
          <h2 className="text-3xl font-sans font-semibold text-white mb-6">
            Klaar om te beginnen?
          </h2>
          <p className="text-lg font-body text-muted mb-8 max-w-2xl mx-auto">
            Vraag vandaag een offerte aan. We reageren binnen één werkdag.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/contact"
              className="bg-white text-primary font-sans text-sm px-8 py-4 rounded-none hover:bg-[#6d6d6d] hover:text-white transition-colors font-semibold"
            >
              Vraag een offerte aan
            </Link>
            <Link
              to="/diensten"
              className="bg-primary text-dark font-sans text-sm px-8 py-4 rounded-none hover:bg-teal transition-colors font-semibold"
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
