export default function PortfolioPage() {
  const portfolio = [
    {
      title: "Election Coverage 2023",
      category: "News",
      image: "https://images.unsplash.com/photo-1577493340887-b7bfff550145?w=600",
      description: "Comprehensive coverage of the regional elections across Eastern DRC"
    },
    {
      title: "Community Voices",
      category: "Documentary",
      image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600",
      description: "Stories from local communities showcasing resilience and hope"
    },
    {
      title: "Sports Excellence",
      category: "Sports",
      image: "https://images.unsplash.com/photo-1461896836934- voices-of-africa?w=600",
      description: "Highlights from local sports events and athlete profiles"
    },
    {
      title: "Economic Forum",
      category: "Events",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600",
      description: "Coverage of the annual Eastern DRC Economic Forum"
    },
    {
      title: "Youth Innovation",
      category: "Feature",
      image: "https://images.unsplash.com/photo-1529397938791-2aba4681454f?w=600",
      description: "Showcasing young innovators and entrepreneurs in the region"
    },
    {
      title: "Cultural Heritage",
      category: "Documentary",
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600",
      description: "Preserving and celebrating the rich cultural heritage of Eastern DRC"
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Our Work</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A showcase of our media productions, documentaries, and impactful stories
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolio.map((item, index) => (
              <div key={index} className="group bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-red-600 uppercase tracking-wider">{item.category}</span>
                  <h3 className="text-xl font-semibold text-gray-900 mt-2 mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
