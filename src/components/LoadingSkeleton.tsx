type LoadingSkeletonProps = {
  rows?: number;
  className?: string;
};

export function LoadingSkeleton({ rows = 3, className = "" }: LoadingSkeletonProps) {
  return (
    <div className={`space-y-3 ${className}`} aria-busy="true" aria-label="Cargando">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-[14px] border border-[#262626] bg-[#1a1a1a] p-4"
        >
          <div className="mb-3 h-3 w-24 rounded bg-[#2a2a2a]" />
          <div className="mb-2 h-4 w-2/3 rounded bg-[#2f2f2f]" />
          <div className="flex gap-2">
            <div className="h-10 flex-1 rounded-xl bg-[#242424]" />
            <div className="h-10 flex-1 rounded-xl bg-[#242424]" />
            <div className="h-10 flex-1 rounded-xl bg-[#242424]" />
          </div>
        </div>
      ))}
    </div>
  );
}
