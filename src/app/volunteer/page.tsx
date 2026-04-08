export default function VolunteerPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Join Our Team</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Start your media journey with us and gain professional experience in a dynamic media environment
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Volunteer Program</h3>
              <p className="text-gray-600 mb-4">
                Join us as a volunteer and contribute to meaningful media projects while gaining hands-on experience.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Flexible commitment</li>
                <li>• Training provided</li>
                <li>• Certificate of participation</li>
              </ul>
            </div>
            <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Internship Program</h3>
              <p className="text-gray-600 mb-4">
                Our internship program offers structured learning for students and recent graduates in media-related fields.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• 3-6 month programs</li>
                <li>• Mentorship from professionals</li>
                <li>• Potential full-time opportunities</li>
              </ul>
            </div>
          </div>

          <form className="bg-gray-50 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Apply Now</h2>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500">
                <option value="">Select Program</option>
                <option value="volunteer">Volunteer</option>
                <option value="internship">Internship</option>
              </select>
              <textarea
                rows={4}
                placeholder="Tell us about yourself and why you want to join"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <button
                type="submit"
                className="w-full px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
              >
                Submit Application
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
