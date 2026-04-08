import { getVodContent } from "@/lib/data";
import { VideoCard } from "@/components/ui/ContentCards";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "TV Shows - TV Platform",
  description: "Browse and stream TV shows",
};

export default function ShowsPage() {
  const shows = getVodContent().filter(v => v.category === "tv-shows");

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold mb-8">TV Shows</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {shows.length > 0 ? (
            shows.map((video) => <VideoCard key={video.id} video={video} />)
          ) : (
            <p className="text-zinc-400 col-span-full">No TV shows available.</p>
          )}
        </div>
      </div>
    </main>
  );
}
