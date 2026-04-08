export default function NewsSubmissionPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-red-600 to-red-700 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Give Us News</h1>
          <p className="text-xl text-red-100 max-w-3xl mx-auto">
            Have a story tip? Share news and information with our editorial team. We value your contributions to accurate journalism.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="p-6 bg-gray-50 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-4">What We're Looking For</h3>
              <ul className="space-y-3">
                {[
                  "Breaking news and events",
                  "Community stories and issues",
                  "Political developments",
                  "Security updates",
                  "Economic trends",
                  "Youth innovations",
                  "Cultural celebrations"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Submission Guidelines</h3>
              <ul className="space-y-3 text-gray-600">
                <li>• Provide accurate and verifiable information</li>
                <li>• Include your contact details for follow-up</li>
                <li>• Attach photos or videos if available</li>
                <li>• State the location and date of the event</li>
                <li>• We protect the identity of confidential sources</li>
              </ul>
            </div>
          </div>

          <form className="bg-gray-50 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Submit Your Story</h2>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name (Optional)"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <input
                  type="text"
                  placeholder="Location"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
              <input
                type="email"
                placeholder="Email Address (Optional)"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <input
                type="tel"
                placeholder="Phone/WhatsApp (Optional)"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <input
                type="text"
                placeholder="Story Title/Subject"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500">
                <option value="">Select Category</option>
                <option value="breaking">Breaking News</option>
                <option value="politics">Politics</option>
                <option value="security">Security</option>
                <option value="economy">Economy</option>
                <option value="community">Community</option>
                <option value="culture">Culture</option>
                <option value="sports">Sports</option>
                <option value="other">Other</option>
              </select>
              <textarea
                rows={6}
                placeholder="Describe the news/story in detail. Include who, what, when, where, and why."
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center">
                <svg className="w-8 h-8 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-sm text-gray-500">Attach photos, videos, or documents (Optional)</p>
                <input type="file" multiple className="mt-2" />
              </div>
              <div className="flex items-start gap-3">
                <input type="checkbox" id="anonymous" className="mt-1" />
                <label htmlFor="anonymous" className="text-sm text-gray-600">
                  I want to remain anonymous. My identity should be kept confidential.
                </label>
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
              >
                Submit News
              </button>
            </div>
          </form>

          <div className="mt-8 p-6 bg-yellow-50 border border-yellow-200 rounded-xl">
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h4 className="font-semibold text-yellow-800 mb-1">Important Note</h4>
                <p className="text-sm text-yellow-700">
                  For urgent breaking news, please also contact us directly via WhatsApp at <a href="https://wa.me/243898222383" className="font-semibold underline">+243 898 222 383</a> for faster response.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
