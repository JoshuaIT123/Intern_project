"use client";

import Link from "next/link";

const agencies = [
  {
    name: "NextGen Africa News",
    description: "The premier digital news agency delivering fast, accurate, and impactful journalism. We provide comprehensive coverage of regional politics, economic trends, and public accountability across Eastern DRC.",
    youtube: "https://www.youtube.com/@NextGenerationAfricanewsTV-t3f",
    color: "red",
    icon: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
  },
  {
    name: "NextGen Africa TV",
    description: "A dynamic broadcasting network that showcases the richness of African culture, sports excellence, and high-quality entertainment through engaging talk shows and live event broadcasts.",
    youtube: "https://www.youtube.com/@NextGenAfricaTV-d2w",
    color: "blue",
    icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
  },
  {
    name: "NextGen Africa Info",
    description: "Our specialized field-reporting unit focused on on-the-ground journalism. From community stories and interviews to critical security reports and frontline crisis coverage.",
    youtube: "https://www.youtube.com/@InfoPlusTV-r2g",
    color: "green",
    icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z"
  }
];

export default function AgenciesPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Our Key Agencies</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Three specialized agencies delivering comprehensive media coverage across Eastern DRC
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {agencies.map((agency, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                <div className="w-14 h-14 bg-red-600 rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={agency.icon} />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{agency.name}</h3>
                <p className="text-gray-600 mb-6">{agency.description}</p>
                <a
                  href={agency.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors"
                >
                  Watch Now
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
