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
        <section className="bg-gradient-to-br from-blue-50 to-white py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                Laten we kennismaken
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Vertel ons over je project. We reageren binnen één werkdag met een eerlijke, concrete offerte.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-12 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Geen verplichtingen
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Geen verkoopgesprek. Gewoon een eerlijk gesprek over wat je nodig hebt en wat dat kost.
              </p>
              <p className="text-lg text-gray-700">
                Stuur je bericht via het formulier. We lezen het, stellen eventueel een paar gerichte vragen en sturen je binnen één werkdag een offerte op maat.
              </p>
            </div>
          </div>
        </section>

        {/* Form */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <form onSubmit={handleSubmit} name="contact" method="POST" data-netlify="true" className="bg-white p-8 rounded-lg border border-gray-200">
              <input type="hidden" name="form-name" value="contact" />
              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg">
                  Bedankt! We nemen snel contact met je op.
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Naam
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Jouw naam"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    E-mailadres
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="jouw@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Telefoonnummer
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="+31 6 12345678"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    Bedrijfsnaam
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Jouw bedrijf"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Vertel ons over je project
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Wat wil je bereiken? Wat is je budget? Welke soort site heb je nodig?"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium text-lg"
              >
                Stuur je bericht
              </button>

              <p className="text-sm text-gray-600 mt-4 text-center">
                We nemen contact op via e-mail of telefoon. Je hoort van ons binnen één werkdag.
              </p>
            </form>
          </div>
        </section>
      </div>
    </>
  )
}
