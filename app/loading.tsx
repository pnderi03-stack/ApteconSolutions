export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        {/* Animated Logo */}
        <div className="mb-8">
          <div className="inline-block animate-pulse">
            <h1 className="text-6xl font-bold text-blue-600">
              APTECON<span className="text-blue-800">.</span>
            </h1>
          </div>
        </div>

        {/* Spinner */}
        <div className="flex justify-center mb-4">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 rounded-full"></div>
            <div className="w-20 h-20 border-4 border-blue-600 rounded-full animate-spin border-t-transparent absolute top-0 left-0"></div>
          </div>
        </div>

        {/* Loading Text */}
        <p className="text-gray-600 text-lg font-semibold animate-pulse">
          Loading...
        </p>

        {/* Animated Dots */}
        <div className="flex justify-center gap-2 mt-4">
          <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  )
}