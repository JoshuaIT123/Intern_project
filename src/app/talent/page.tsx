export default function TalentPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-purple-600 to-purple-700 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">NextGen Talent Discovery</h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            An annual initiative designed to discover and promote emerging talents in media, arts, sports, and innovation
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            {[
              { category: "Media", desc: "Journalists, presenters, producers, and content creators" },
              { category: "Arts", desc: "Musicians, dancers, actors, and visual artists" },
              { category: "Sports", desc: "Athletes and sports personalities with exceptional talent" },
              { category: "Innovation", desc: "Tech entrepreneurs and innovative thinkers" }
            ].map((item, index) => (
              <div key={index} className="p-6 bg-gray-50 rounded-xl text-center">
                <h3 className="text-xl font-bold text-purple-600 mb-2">{item.category}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Apply?</h2>
              <ul className="space-y-3">
                {[
                  "Gain exposure to a wide audience across Eastern DRC",
                  "Receive mentorship from industry professionals",
                  "Win prizes and sponsorship opportunities",
                  "Access to training and development programs",
                  "Network with media and industry leaders"
                ].map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-700">
                    <svg className="w-5 h-5 text-purple-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <form className="bg-white border-2 border-purple-100 p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Apply for Talent Discovery</h2>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option value="">Select Talent Category</option>
                  <option value="media">Media</option>
                  <option value="arts">Arts</option>
                  <option value="sports">Sports</option>
                  <option value="innovation">Innovation</option>
                </select>
                <input
                  type="url"
                  placeholder="Portfolio/Video Link (Optional)"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <textarea
                  rows={4}
                  placeholder="Tell us about your talent and achievements"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
