import { useState } from 'react'
import { Helmet } from 'react-helmet-async'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData as any).toString()
    })
      .then(() => {
        setSubmitted(true)
        e.currentTarget.reset()
        setTimeout(() => setSubmitted(false), 3000)
      })
      .catch(err => console.error('Form submission error:', err))
  }

  return (
    <>
      <Helmet>
        <title>Contact — Offerte aanvragen | Testklant</title>
        <meta name="description" content="Vraag een offerte aan voor jouw website. Reactie binnen één werkdag. Geen verplichtingen, geen verkoopgesprek — gewoon een eerlijk gesprek." />
      </Helmet>
      <div>
        {/* Hero Section */}
        <section className="bg-secondary py-20">
          <div className="max-w-[1240px] mx-auto px-6">
            <div className="text-center">
              <h1 className="text-5xl font-sans font-semibold text-white mb-6">
                Laten we kennismaken
              </h1>
              <p className="text-xl font-body text-muted max-w-2xl mx-auto">
                Vertel ons over je project. We reageren binnen één werkdag met een eerlijke, concrete offerte.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-12 bg-white">
          <div className="max-w-[1240px] mx-auto px-6">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-sans font-semibold text-dark mb-4">
                Geen verplichtingen
              </h2>
              <p className="text-lg font-body text-dark mb-6">
                Geen verkoopgesprek. Gewoon een eerlijk gesprek over wat je nodig hebt en wat dat kost.
              </p>
              <p className="text-lg font-body text-dark">
                Stuur je bericht via het formulier. We lezen het, stellen eventueel een paar gerichte vragen en sturen je binnen één werkdag een offerte op maat.
              </p>
            </div>
          </div>
        </section>

        {/* Form */}
        <section className="py-16 bg-white">
          <div className="max-w-3xl mx-auto px-6">
            <form onSubmit={handleSubmit} name="contact" method="POST" data-netlify="true" className="bg-secondary text-white p-8 rounded-none border-l-4 border-primary">
              <input type="hidden" name="form-name" value="contact" />
              {submitted && (
                <div className="mb-6 p-4 bg-primary text-dark rounded-none border border-primary">
                  Bedankt! We nemen snel contact met je op.
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-sans font-semibold text-primary mb-2">
                    Naam
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-2 border border-primary rounded-none focus:outline-none focus:ring-2 focus:ring-primary bg-white text-dark font-body"
                    placeholder="Jouw naam"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-sans font-semibold text-primary mb-2">
                    E-mailadres
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-2 border border-primary rounded-none focus:outline-none focus:ring-2 focus:ring-primary bg-white text-dark font-body"
                    placeholder="jouw@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-sans font-semibold text-primary mb-2">
                    Telefoonnummer
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-2 border border-primary rounded-none focus:outline-none focus:ring-2 focus:ring-primary bg-white text-dark font-body"
                    placeholder="+31 6 12345678"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-sans font-semibold text-primary mb-2">
                    Bedrijfsnaam
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="w-full px-4 py-2 border border-primary rounded-none focus:outline-none focus:ring-2 focus:ring-primary bg-white text-dark font-body"
                    placeholder="Jouw bedrijf"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-sans font-semibold text-primary mb-2">
                  Vertel ons over je project
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="w-full px-4 py-2 border border-primary rounded-none focus:outline-none focus:ring-2 focus:ring-primary bg-white text-dark font-body"
                  placeholder="Wat wil je bereiken? Wat is je budget? Welke soort site heb je nodig?"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-white text-primary font-sans text-sm px-8 py-4 rounded-none hover:bg-[#6d6d6d] hover:text-white transition-colors font-semibold"
              >
                Stuur je bericht
              </button>

              <p className="text-sm font-body text-muted mt-4 text-center">
                We nemen contact op via e-mail of telefoon. Je hoort van ons binnen één werkdag.
              </p>
            </form>
          </div>
        </section>
      </div>
    </>
  )
}
