import { getVodContent, categories } from "@/lib/data";
import { VideoCard } from "@/components/ui/ContentCards";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Browse - TV Platform",
  description: "Browse movies, TV shows, and live channels",
};

export default function BrowsePage() {
  const videos = getVodContent();

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Browse</h1>
          
          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            <button className="px-4 py-2 bg-white text-black rounded-full text-sm font-medium">
              All
            </button>
            {categories.filter(c => c.slug !== "live-tv").map((category) => (
              <button
                key={category.id}
                className="px-4 py-2 bg-zinc-800 text-zinc-300 rounded-full text-sm font-medium hover:bg-zinc-700 transition-colors"
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Featured section */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Featured</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {videos.slice(0, 4).map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>

        {/* All content section */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">All Content</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
