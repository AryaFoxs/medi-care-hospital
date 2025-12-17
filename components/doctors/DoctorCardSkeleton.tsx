export default function DoctorCardSkeleton() {
  return (
    <div className="bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700 overflow-hidden animate-pulse">
      {/* Header */}
      <div className="p-6 pb-0">
        <div className="w-24 h-24 mx-auto rounded-2xl bg-neutral-200 dark:bg-neutral-700" />
      </div>

      {/* Info */}
      <div className="p-6 flex flex-col items-center">
        <div className="h-5 w-32 bg-neutral-200 dark:bg-neutral-700 rounded mb-2" />
        <div className="h-4 w-24 bg-neutral-200 dark:bg-neutral-700 rounded mb-4" />

        {/* Rating */}
        <div className="flex gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-4 h-4 bg-neutral-200 dark:bg-neutral-700 rounded" />
          ))}
        </div>

        {/* Quick Info */}
        <div className="flex gap-4 mb-5">
          <div className="h-4 w-16 bg-neutral-200 dark:bg-neutral-700 rounded" />
          <div className="h-4 w-16 bg-neutral-200 dark:bg-neutral-700 rounded" />
        </div>

        {/* Actions */}
        <div className="flex gap-2 w-full">
          <div className="flex-1 h-10 bg-neutral-200 dark:bg-neutral-700 rounded-xl" />
          <div className="flex-1 h-10 bg-neutral-200 dark:bg-neutral-700 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function DoctorGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {[...Array(8)].map((_, i) => (
        <DoctorCardSkeleton key={i} />
      ))}
    </div>
  );
}
