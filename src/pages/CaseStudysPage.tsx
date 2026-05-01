import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function CaseStudysPage() {
  const cases = [
    {
      id: 1,
      label: "Installatiebedrijf in Den Haag",
      uitdaging: "Een erkend installatiebedrijf met vijf monteurs en geen online aanwezigheid. Klanten kwamen via via — maar nieuwe aanvragen bleven achter. De eigenaar wilde een website die hem legitimeert en offerte-aanvragen binnenhaalt.",
      aanpak: "We bouwden een overzichtelijke site met duidelijke dienstpagina's, een contactformulier met serviceregio en een sectie met certificeringen. Geen overbodige toeters — gewoon wat de bezoeker wil weten.",
      resultaat: "Binnen zes weken live. In de eerste maand kwamen er vier concrete aanvragen via het formulier binnen."
    },
    {
      id: 2,
      label: "Zelfstandig HR-adviseur in Amsterdam",
      uitdaging: "Een ZZP'er met tien jaar ervaring in HR, maar een website die tien jaar oud aanvoelde. Potentiële opdrachtgevers haakten af. Ze wilde een site die haar positionering scherp neerzet — zonder dat het een portfolio-show wordt.",
      aanpak: "Intake op één middag: doelgroep, aanbod, onderscheid. Van daaruit schreven we de copy en bouwden we een one-pager met krachtige headline, dienstenoverzicht en een directe contactmogelijkheid. Huisstijlkleur verwerkt, geen stock-foto's.",
      resultaat: "Live in drie weken. De klant stuurde ons twee weken later een bericht: 'Eerste opdracht via de site binnengehaald.'"
    },
    {
      id: 3,
      label: "Kapsalon in Utrecht",
      uitdaging: "Een kapsalon met vaste klanten, maar nauwelijks vindbaarheid online. De eigenaar wilde een simpele site met openingstijden, een fotogalerij en een online afspraakmogelijkheid — en hij wilde er zelf weinig naar om hoeven kijken.",
      aanpak: "We koppelden een bestaand boekingssysteem aan een nieuwe site. Helder design dat past bij de salon, mobielvriendelijk omdat 80% van de bezoekers via de telefoon komt. Instructie erbij zodat de eigenaar zelf foto's kan toevoegen.",
      resultaat: "Direct na de lancering steeg het aantal online boekingen. De eigenaar beheert de site nu zelfstandig — precies zoals hij wilde."
    }
  ]

  return (
    <>
      <Helmet>
        <title>Projecten — Webdesign voor ZZP & MKB | Testklant</title>
        <meta name="description" content="Drie geanonimiseerde projecten die laten zien hoe wij werken. Van installatiebedrijf tot ZZP'er — bekijk wat wij voor jou kunnen doen." />
      </Helmet>
      <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Hoe we het aanpakken
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Drie projecten, drie branches, één aanpak. Zo werken we voor ondernemers zoals jij.
            </p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-lg text-gray-700 leading-relaxed">
              Elke ondernemer heeft een ander verhaal. Maar de uitdaging is vaak dezelfde: online goed voor de dag komen zonder er weken van je leven in te steken. Hieronder drie projecten die laten zien hoe wij dat aanpakken.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {cases.map((caseStudy) => (
              <div key={caseStudy.id} className="bg-white rounded-lg p-8 border border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  {caseStudy.label}
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-2">
                      Uitdaging
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      {caseStudy.uitdaging}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-2">
                      Aanpak
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      {caseStudy.aanpak}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-2">
                      Resultaat
                    </h4>
                    <p className="text-gray-700 leading-relaxed font-medium text-blue-600">
                      {caseStudy.resultaat}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Herken jij je in een van deze situaties?
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Dan weten we genoeg. Laat ons weten wat jij nodig hebt.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/contact"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-medium text-lg"
            >
              Vraag een offerte aan
            </Link>
            <Link
              to="/contact"
              className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition font-medium text-lg"
            >
              Neem contact op
            </Link>
          </div>
        </div>
      </section>
      </div>
    </>
  )
}
