export function CardSkeleton() {
  return (
    <div className="bg-zinc-900 rounded-lg overflow-hidden animate-pulse">
      <div className="aspect-video bg-zinc-800" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-zinc-800 rounded w-3/4" />
        <div className="h-3 bg-zinc-800 rounded w-1/2" />
        <div className="h-3 bg-zinc-800 rounded w-1/4" />
      </div>
    </div>
  );
}

export function ChannelCardSkeleton() {
  return (
    <div className="bg-zinc-900 rounded-lg overflow-hidden animate-pulse">
      <div className="aspect-video bg-zinc-800" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-zinc-800 rounded w-1/2" />
        <div className="h-3 bg-zinc-800 rounded w-3/4" />
      </div>
    </div>
  );
}

export function VideoGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

export function ChannelGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ChannelCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="flex-1 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="h-8 bg-zinc-800 rounded w-48 animate-pulse" />
        <div className="h-4 bg-zinc-800 rounded w-32 animate-pulse" />
        <VideoGridSkeleton />
      </div>
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="bg-gradient-to-b from-zinc-900 to-black py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="h-12 bg-zinc-800 rounded w-96 mx-auto mb-6 animate-pulse" />
        <div className="h-6 bg-zinc-800 rounded w-[500px] mx-auto mb-8 animate-pulse" />
        <div className="flex gap-4 justify-center">
          <div className="h-12 bg-zinc-800 rounded w-40 animate-pulse" />
          <div className="h-12 bg-zinc-800 rounded w-40 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function LoadingSpinner({ className = "" }: { className?: string }) {
  return (
    <div className={`w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin ${className}`} />
  );
}
