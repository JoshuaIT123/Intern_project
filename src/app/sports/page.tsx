import { getVodContent } from "@/lib/data";
import { VideoCard } from "@/components/ui/ContentCards";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sports - TV Platform",
  description: "Watch sports highlights and live coverage",
};

export default function SportsPage() {
  const sports = getVodContent().filter(v => v.category === "sports");

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Sports</h1>
        <p className="text-zinc-400 mb-8">
          {sports.length} {sports.length === 1 ? "video" : "videos"} available
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {sports.length > 0 ? (
            sports.map((video) => <VideoCard key={video.id} video={video} />)
          ) : (
            <p className="text-zinc-400 col-span-full">No sports content available.</p>
          )}
        </div>
      </div>
    </main>
  );
}
