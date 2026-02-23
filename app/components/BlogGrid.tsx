import Image from 'next/image'
import Link from 'next/link'

export default function BlogGrid() {
    const posts = [
        {
            id: 1,
            title: "10 Sustainable Building Materials for 2026",
            excerpt: "Discover eco-friendly materials that are revolutionizing construction",
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
            category: "Sustainability",
            author: "James Kimani",
            date: "Feb 5, 2026",
            readTime: "5 min"
        },
        {
            id: 2,
            title: "Maximizing Small Spaces: Design Tips",
            excerpt: "Make the most of limited space with smart architectural solutions",
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop",
            category: "Design Tips",
            author: "Sarah Wanjiku",
            date: "Feb 3, 2026",
            readTime: "7 min"
        },
        {
            id: 3,
            title: "Smart Home Integration Guide",
            excerpt: "How to incorporate IoT and automation in your new build",
            image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
            category: "Technology",
            author: "David Omondi",
            date: "Jan 30, 2026",
            readTime: "6 min"
        }
    ]

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-between mb-12">
                    <div>
                        <h2 className="text-4xl font-bold mb-2">Latest from Our Blog</h2>
                        <p className="text-xl text-gray-600">Insights, tips, and industry news</p>
                    </div>
                    <Link href="/blog" className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2">
                        View All Posts
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {posts.map(post => (
                        <article key={post.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition group">
                            <div className="relative h-48 overflow-hidden">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                    {post.category}
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition">
                                    {post.title}
                                </h3>
                                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                                <div className="flex items-center justify-between text-sm text-gray-500">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                            <span className="text-blue-600 font-bold">{post.author[0]}</span>
                                        </div>
                                        <span>{post.author}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span>{post.date}</span>
                                        <span>•</span>
                                        <span>{post.readTime}</span>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}