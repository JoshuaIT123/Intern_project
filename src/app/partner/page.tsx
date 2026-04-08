export default function PartnerPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-red-600 to-red-700 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Partner With Us</h1>
          <p className="text-xl text-red-100 max-w-3xl mx-auto">
            Collaborate with us to promote stories, events, and impactful development initiatives in Eastern DRC
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            NextGen Africa Media Group collaborates with organizations, NGOs, businesses and institutions to promote stories, events and impactful development initiatives in the region. We believe in the power of partnership to amplify voices and create positive change.
          </p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-6">Partnership Opportunities</h2>
          <ul className="space-y-4">
            {[
              "Media coverage for your events and initiatives",
              "Co-production of documentaries and feature stories",
              "Sponsored content and advertising campaigns",
              "Joint community outreach programs",
              "Talent development and training collaborations"
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <svg className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-12 p-8 bg-gray-50 rounded-2xl">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Become a Partner</h3>
            <p className="text-gray-600 mb-6">
              Contact us today to discuss how we can work together to make a positive impact in Eastern DRC.
            </p>
            <a
              href="mailto:info@ngamediagroup.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              Contact Us
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
