import Link from 'next/link'
import Logo from './components/Logo'

export default function NotFound() {
    return (
        <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-4">
            <div className="text-center">
                <div className="mb-8 flex justify-center">
                    <Logo size="xl" showText={true} variant="default" />
                </div>

                <h1 className="text-9xl font-bold text-blue-600 mb-4">404</h1>
                <div className="text-6xl mb-8">🏗️</div>

                <h2 className="text-4xl font-bold text-gray-800 mb-4">Page Not Found</h2>
                <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
                    Oops! Looks like this page is still under construction. Let's get you back on track.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition transform hover:scale-105"
                    >
                        Go Home
                    </Link>
                    <Link
                        href="/projects"
                        className="bg-white hover:bg-gray-50 text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg text-lg font-semibold transition transform hover:scale-105"
                    >
                        View Projects
                    </Link>
                </div>
            </div>
        </main>
    )
}