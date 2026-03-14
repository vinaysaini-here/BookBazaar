export function MarketplaceSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <div className="h-10 w-56 animate-pulse rounded-full bg-white/80" />
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="overflow-hidden rounded-[28px] border border-white/70 bg-white/70 p-4 shadow-soft">
            <div className="h-56 animate-pulse rounded-3xl bg-accent" />
            <div className="mt-4 h-6 w-3/4 animate-pulse rounded-full bg-accent" />
            <div className="mt-3 h-4 w-full animate-pulse rounded-full bg-accent" />
            <div className="mt-2 h-4 w-5/6 animate-pulse rounded-full bg-accent" />
          </div>
        ))}
      </div>
    </div>
  );
}
