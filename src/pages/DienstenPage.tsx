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
      <section className="bg-secondary py-20">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl font-sans font-semibold text-white mb-6">
              Wat we voor je bouwen
            </h1>
            <p className="text-xl font-body text-muted max-w-2xl mx-auto">
              Van een heldere bedrijfswebsite tot een pagina die leads genereert — voor een prijs die past bij een ondernemer.
            </p>
          </div>
        </div>
      </section>

      {/* Main Service */}
      <section className="py-16 bg-white">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-sans font-semibold text-dark mb-6">Professionele websites</h2>
            <p className="text-lg font-body text-dark leading-relaxed mb-8">
              Een professionele website die jouw bedrijf goed neerzet. Helder design, duidelijke structuur en een contactmogelijkheid die werkt. Geschikt voor ZZP'ers en klein MKB die serieus online willen staan.
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-white">
        <div className="max-w-[1240px] mx-auto px-6">
          <h2 className="text-3xl font-sans font-semibold text-dark mb-12 text-center">Hoe het werkt</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary text-dark w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-sans font-bold">
                1
              </div>
              <h3 className="font-sans font-semibold text-dark mb-2">Intake</h3>
              <p className="font-body text-muted">
                We bespreken jouw doel, doelgroep en stijl.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-dark w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-sans font-bold">
                2
              </div>
              <h3 className="font-sans font-semibold text-dark mb-2">Ontwerp</h3>
              <p className="font-body text-muted">
                Je ziet een eerste versie en geeft feedback.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-dark w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-sans font-bold">
                3
              </div>
              <h3 className="font-sans font-semibold text-dark mb-2">Bouw</h3>
              <p className="font-body text-muted">
                We zetten het live op jouw domein.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-dark w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-sans font-bold">
                4
              </div>
              <h3 className="font-sans font-semibold text-dark mb-2">Oplevering</h3>
              <p className="font-body text-muted">
                Je ontvangt de site en weet hoe je hem gebruikt.
              </p>
            </div>
          </div>
          <p className="text-center font-body text-dark mt-8 font-medium">
            Geen lange wachttijden. Geen verborgen kosten.
          </p>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-16 bg-white">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-sans font-semibold text-dark mb-8">Wat je krijgt</h2>
            <ul className="space-y-4 text-lg font-body text-dark">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Een snelle, mobielvriendelijke website</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Contactformulier dat werkt</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Design afgestemd op jouw huisstijl</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Een team dat bereikbaar blijft als je vragen hebt</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary">
        <div className="max-w-[1240px] mx-auto px-6 text-center">
          <h2 className="text-3xl font-sans font-semibold text-white mb-6">
            Interesse?
          </h2>
          <p className="text-lg font-body text-muted mb-8">
            Vraag een offerte aan en laten we een plan maken.
          </p>
          <Link
            to="/contact"
            className="bg-white text-primary font-sans text-sm px-8 py-4 rounded-none hover:bg-[#6d6d6d] hover:text-white transition-colors font-semibold"
          >
            Vraag een offerte aan
          </Link>
        </div>
      </section>
      </div>
    </>
  )
}
