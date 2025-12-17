export default function ServiceLoading() {
  return (
    <div className="animate-pulse">
      {/* Hero Skeleton */}
      <div className="relative py-20 bg-gradient-to-br from-primary-600 to-primary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-4 w-48 bg-white/20 rounded mb-4" />
          <div className="h-12 w-96 bg-white/30 rounded mb-4" />
          <div className="h-6 w-full max-w-2xl bg-white/20 rounded" />
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6">
                <div className="h-8 w-48 bg-neutral-200 dark:bg-neutral-700 rounded mb-4" />
                <div className="space-y-3">
                  <div className="h-4 w-full bg-neutral-200 dark:bg-neutral-700 rounded" />
                  <div className="h-4 w-full bg-neutral-200 dark:bg-neutral-700 rounded" />
                  <div className="h-4 w-3/4 bg-neutral-200 dark:bg-neutral-700 rounded" />
                </div>
              </div>

              {/* Features */}
              <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6">
                <div className="h-8 w-48 bg-neutral-200 dark:bg-neutral-700 rounded mb-4" />
                <div className="grid sm:grid-cols-2 gap-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-16 bg-neutral-200 dark:bg-neutral-700 rounded-xl" />
                  ))}
                </div>
              </div>

              {/* Equipment */}
              <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6">
                <div className="h-8 w-48 bg-neutral-200 dark:bg-neutral-700 rounded mb-4" />
                <div className="grid sm:grid-cols-2 gap-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-24 bg-neutral-200 dark:bg-neutral-700 rounded-xl" />
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6">
                <div className="h-6 w-32 bg-neutral-200 dark:bg-neutral-700 rounded mb-4" />
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="h-20 bg-neutral-200 dark:bg-neutral-700 rounded-xl" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
