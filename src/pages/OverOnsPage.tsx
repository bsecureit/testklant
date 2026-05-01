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
      <section className="bg-secondary py-20">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl font-sans font-semibold text-white mb-6">
              Gewoon eerlijk over wat we doen
            </h1>
            <p className="text-xl font-body text-muted max-w-2xl mx-auto">
              Geen groot bureau, geen vage verhalen. Korte lijnen, persoonlijk contact en een website waar je trots op bent.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 bg-white">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-sans font-semibold text-dark mb-6">Wie we zijn</h2>
            <p className="text-lg font-body text-dark leading-relaxed">
              We zijn een klein, hands-on team dat websites bouwt voor ondernemers die verder willen. Geen grootse beloftes, maar concrete resultaten. We kennen onze klanten bij naam — en we houden het zo.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16 bg-white">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-sans font-semibold text-dark mb-6">Onze werkwijze</h2>
            <p className="text-lg font-body text-dark leading-relaxed">
              We starten met luisteren. Wat doe jij, voor wie, en wat moet een bezoeker doen als hij op je site belandt? Vanuit die antwoorden bouwen we. Geen template die toevallig past, maar een site die gebouwd is voor jouw doelgroep.
            </p>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-16 bg-white">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-sans font-semibold text-dark mb-6">Waarom wij</h2>
            <p className="text-lg font-body text-dark leading-relaxed">
              ZZP'ers en MKB hebben geen negen maanden doorlooptijd en een budget van tienduizend euro. Wij weten dat. Onze aanpak is scherp geprijsd, snel en transparant. Jij weet altijd waar je aan toe bent.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary">
        <div className="max-w-[1240px] mx-auto px-6 text-center">
          <h2 className="text-3xl font-sans font-semibold text-white mb-6">
            Zin in een gesprek?
          </h2>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/contact"
              className="bg-white text-primary font-sans text-sm px-8 py-4 rounded-none hover:bg-[#6d6d6d] hover:text-white transition-colors font-semibold"
            >
              Neem contact op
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
