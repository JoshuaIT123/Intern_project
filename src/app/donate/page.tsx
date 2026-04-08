export default function DonatePage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Support Independent Media</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Your contribution helps us stay independent and deliver factual news to the heart of the community
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { amount: "$10", desc: "Support a day of field reporting" },
              { amount: "$25", desc: "Fund community story coverage" },
              { amount: "$50", desc: "Support documentary production" },
              { amount: "$100", desc: "Sponsor a youth training workshop" },
              { amount: "$250", desc: "Fund investigative journalism" },
              { amount: "Custom", desc: "Any amount makes a difference" }
            ].map((tier, index) => (
              <button
                key={index}
                className="p-6 bg-gray-50 rounded-xl text-center hover:bg-red-50 hover:border-red-200 border-2 border-transparent transition-colors"
              >
                <div className="text-3xl font-bold text-gray-900 mb-2">{tier.amount}</div>
                <p className="text-gray-600 text-sm">{tier.desc}</p>
              </button>
            ))}
          </div>

          <form className="bg-gray-50 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Make a Donation</h2>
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
                type="text"
                placeholder="Donation Amount ($)"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500">
                <option value="">Select Payment Method</option>
                <option value="card">Credit/Debit Card</option>
                <option value="mobile">Mobile Money</option>
                <option value="bank">Bank Transfer</option>
              </select>
              <textarea
                rows={3}
                placeholder="Message (Optional)"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <button
                type="submit"
                className="w-full px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
              >
                Donate Now
              </button>
            </div>
          </form>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              For direct bank transfers or other donation methods, please contact us:
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="mailto:info@ngamediagroup.com" className="text-red-600 hover:text-red-700 font-medium">
                info@ngamediagroup.com
              </a>
              <span className="text-gray-400 hidden sm:block">|</span>
              <a href="tel:+243977233863" className="text-red-600 hover:text-red-700 font-medium">
                +243 977 233 863
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
