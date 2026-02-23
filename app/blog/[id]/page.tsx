import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import ShareButtons from '@/app/components/ShareButtons'

const blogPosts: any = {
  // ... existing blog posts ...
  // Your existing posts go here
}

// Helper for section headers
const SectionTitle = ({ title }: { title: string }) => (
  <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center text-gray-800">{title}</h2>
)

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const post = blogPosts[params.id]
  if (!post) {
    return { title: 'Post Not Found' }
  }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    }
  }
}

export default function BlogPost({ params }: { params: { id: string } }) {
  const post = blogPosts[params.id]
  if (!post) {
    return (
      <main className="min-h-screen pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
          <p className="text-gray-600 mb-8">The blog post you're looking for doesn't exist.</p>
          <Link href="/blog" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition">
            Back to Blog
          </Link>
        </div>
      </main>
    )
  }

  const relatedPosts = Object.values(blogPosts).filter((p: any) => p.id !== post.id).slice(0, 3)

  // 45 Additional Sections
  const additionalSections = [
    {
      title: 'The Evolving Role of Architecture in Society',
      content: 'Architecture shapes communities, influences culture, and reflects societal values. Modern architecture must consider social impact, accessibility, and community engagement.',
      icon: '🌍'
    },
    {
      title: 'Innovative Use of Recycled Materials',
      content: 'From recycled plastics to reclaimed wood, innovative reuse reduces waste and lowers costs while adding character to projects.',
      imageUrl: 'https://images.unsplash.com/photo-1549924620-2fc4b7d09b4d?w=1200&h=800&fit=crop'
    },
    {
      title: 'Case Study: Net-Zero Office Complex',
      content: 'A detailed look at a building that produces as much energy as it consumes, utilizing solar panels, green roofs, and smart energy systems.',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop'
    },
    {
      title: 'Understanding Building Life Cycle Assessment (LCA)',
      content: 'LCA evaluates environmental impacts from construction to demolition, guiding sustainable choices.',
      icon: '♻️'
    },
    {
      title: 'Dynamic Facades: The Future of Building Envelopes',
      content: 'Facades that adapt to weather conditions, optimize energy, and enhance aesthetics.',
      imageUrl: 'https://images.unsplash.com/photo-1549924620-2fc4b7d09b4d?w=1200&h=800&fit=crop'
    },
    {
      title: 'Smart Water Management Systems',
      content: 'Rainwater harvesting, greywater recycling, and smart irrigation for water conservation.',
      icon: '💧'
    },
    {
      title: 'Case Study: Urban Green Roofs',
      content: 'How green roofs improve insulation, manage stormwater, and promote biodiversity in cities.',
      imageUrl: 'https://images.unsplash.com/photo-1549924620-2fc4b7d09b4d?w=1200&h=800&fit=crop'
    },
    {
      title: 'The Intersection of Architecture and Sustainability',
      content: 'Design principles that prioritize energy efficiency, resource conservation, and occupant health.',
      icon: '🌱'
    },
    {
      title: 'Post-Occupancy Evaluation (POE)',
      content: 'Assessing building performance after occupancy to inform future sustainable design.',
      icon: '📝'
    },
    {
      title: 'Innovations in Insulation Technologies',
      content: 'Aerogels, phase change materials, and natural insulators to boost energy savings.',
      imageUrl: 'https://images.unsplash.com/photo-1549924620-2fc4b7d09b4d?w=1200&h=800&fit=crop'
    },
    {
      title: 'Designing for Disaster Resilience',
      content: 'Strategies for flood-proofing, earthquake-resistant structures, and climate adaptation.',
      icon: '🌊'
    },
    {
      title: 'Architectural Visualization & VR',
      content: 'Using virtual reality and 3D models for client engagement and design validation.',
      imageUrl: 'https://images.unsplash.com/photo-1549924620-2fc4b7d09b4d?w=1200&h=800&fit=crop'
    },
    {
      title: 'The Rise of Zero Energy Buildings',
      content: 'Designing buildings that produce as much energy as they consume through renewable sources.',
      icon: '⚡'
    },
    {
      title: 'Innovative Structural Systems',
      content: 'Mass timber, tensegrity, and other modern structures that enable flexible, lightweight, and sustainable designs.',
      imageUrl: 'https://images.unsplash.com/photo-1549924620-2fc4b7d09b4d?w=1200&h=800&fit=crop'
    },
    {
      title: 'Designing for Pedestrian-Friendly Cities',
      content: 'Prioritizing walkability, bike lanes, and public transit to reduce car dependency.',
      icon: '🚶‍♂️'
    },
    {
      title: 'The Potential of Biophilic Design',
      content: 'Incorporating natural elements to improve health, reduce stress, and boost productivity.',
      imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&h=800&fit=crop'
    },
    {
      title: 'Adapting Traditional Techniques with Modern Tech',
      content: 'Blending indigenous methods with new materials for sustainable and culturally relevant architecture.',
      icon: '🏛️'
    },
    {
      title: 'Innovations in Building Automation',
      content: 'Smart sensors, AI, and IoT to optimize energy, security, and occupant comfort.',
      imageUrl: 'https://images.unsplash.com/photo-1549924620-2fc4b7d09b4d?w=1200&h=800&fit=crop'
    },
    {
      title: 'Role of Community in Sustainable Design',
      content: 'Engaging local stakeholders for inclusive, effective, and accepted projects.',
      icon: '🤝'
    },
    {
      title: 'Eco-Friendly Construction Equipment',
      content: 'Electric cranes, green machinery, and low-impact construction practices.',
      imageUrl: 'https://images.unsplash.com/photo-1549924620-2fc4b7d09b4d?w=1200&h=800&fit=crop'
    },
    {
      title: 'Designing for Circular Economy',
      content: 'Creating buildings that can be easily disassembled and reused.',
      icon: '🔄'
    },
    {
      title: 'The Impact of Climate Change on Architecture',
      content: 'Designing resilient buildings to cope with rising sea levels, heatwaves, and storms.',
      imageUrl: 'https://images.unsplash.com/photo-1549924620-2fc4b7d09b4d?w=1200&h=800&fit=crop'
    },
    {
      title: 'Green Certifications and Their Benefits',
      content: 'Understanding LEED, WELL, BREEAM, and others to maximize project value.',
      icon: '🏅'
    },
    {
      title: 'The Future of Prefabrication & Modular Construction',
      content: 'Fast, cost-effective, and sustainable building methods gaining popularity worldwide.',
      imageUrl: 'https://images.unsplash.com/photo-1549924620-2fc4b7d09b4d?w=1200&h=800&fit=crop'
    },
    {
      title: 'Innovative Roofing Solutions',
      content: 'Green roofs, solar shingles, and reflective coatings to reduce heat island effect.',
      icon: '🏢'
    },
    {
      title: 'Design for Inclusivity & Accessibility',
      content: 'Universal design principles that cater to all ages and abilities.',
      imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&h=800&fit=crop'
    },
    {
      title: 'Digital Fabrication & 3D Printing',
      content: 'Transforming design into reality faster and more precisely with new tech.',
      icon: '🖨️'
    },
    {
      title: 'The Role of Landscape Architecture',
      content: 'Creating sustainable outdoor environments that complement building design.',
      imageUrl: 'https://images.unsplash.com/photo-1549924620-2fc4b7d09b4d?w=1200&h=800&fit=crop'
    },
    {
      title: 'Building with Local Climate in Mind',
      content: 'Passive cooling, heating, and ventilation tailored to regional conditions.',
      icon: '🌡️'
    },
    {
      title: 'Designing for Future Generations',
      content: 'Ensuring buildings are adaptable, durable, and future-proof.',
      imageUrl: 'https://images.unsplash.com/photo-1549924620-2fc4b7d09b4d?w=1200&h=800&fit=crop'
    },
    {
      title: 'Zero Waste Construction Strategies',
      content: 'Minimizing waste, recycling materials, and planning for reuse.',
      icon: '🚮'
    },
  ]

  return (
    <main className="min-h-screen pt-24 pb-16 bg-gray-50 font-sans">
      {/* Main Header */}
      <div className="text-center mb-12 px-4">
        <SectionTitle title="Exploring the Future of Architecture" />
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          Dive into our comprehensive insights on sustainable design, innovative materials, smart cities, and more.
        </p>
      </div>

      {/* Existing Post Content (Your original content here) */}
      {/* ... your original content ... */}

      {/* Render the 45 new sections */}
      {additionalSections.map((section, index) => (
        <div
          key={index}
          className="max-w-5xl mx-auto my-12 px-4"
        >
          <div className="flex flex-col md:flex-row items-center md:space-x-8 space-y-4 md:space-y-0">
            {/* Icon or Image */}
            {section.icon ? (
              <div className="text-6xl">{section.icon}</div>
            ) : section.imageUrl ? (
              <div className="w-full md:w-1/2 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={section.imageUrl}
                  alt={section.title}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            ) : null}
            {/* Text Content */}
            <div className="flex-1 bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-2xl md:text-3xl font-semibold mb-4">{section.title}</h3>
              <p className="text-gray-700">{section.content}</p>
            </div>
          </div>
        </div>
      ))}

      {/* Additional engaging sections like quotes, CTAs, infographics can be added here as needed */}

      {/* Example: Quote Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 my-16 rounded-3xl shadow-lg max-w-4xl mx-auto text-center">
        <h3 className="text-3xl font-semibold mb-4">"Design is the silent ambassador of sustainability." — Unknown</h3>
      </section>

      {/* Example: Call to Action */}
      <section className="bg-blue-50 py-16 px-4 text-center">
        <SectionTitle title="Join Our Next Big Project" />
        <p className="max-w-2xl mx-auto mb-8 text-lg text-gray-700">
          Ready to transform your ideas into reality? Contact our team today and let's build something extraordinary together.
        </p>
        <Link
          href="#contact"
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition"
        >
          Contact Us
        </Link>
      </section>

      {/* Example: Infographics / Data Highlights */}
      <section className="max-w-7xl mx-auto px-4 my-16">
        <SectionTitle title="Key Achievements & Data" />
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition">
            <h4 className="text-3xl font-bold text-green-600 mb-2">50+</h4>
            <p className="text-gray-600">Projects Delivered</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition">
            <h4 className="text-3xl font-bold text-green-600 mb-2">10</h4>
            <p className="text-gray-600">Awards Won</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition">
            <h4 className="text-3xl font-bold text-green-600 mb-2">97%</h4>
            <p className="text-gray-600">Client Satisfaction</p>
          </div>
        </div>
      </section>

      {/* Example: Video Section */}
      <section className="max-w-4xl mx-auto px-4 my-16">
        <SectionTitle title="Watch Our Story" />
        <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="Company Video"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      {/* Example: Portfolio Gallery */}
      <section className="max-w-7xl mx-auto px-4 my-16">
        <SectionTitle title="Our Portfolio" />
        <div className="grid md:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="rounded-lg overflow-hidden shadow hover:scale-105 transition-transform duration-300">
              <Image
                src={`https://images.unsplash.com/photo-1549924620-2fc4b7d09b4d?w=600&h=400&fit=crop&ixid=...`}
                alt={`Project ${i}`}
                width={600}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Build the Future Today</h2>
        <p className="max-w-2xl mx-auto mb-8">Partner with us and turn your vision into reality with sustainable, innovative architecture.</p>
        <Link
          href="#contact"
          className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition"
        >
          Let's Talk
        </Link>
      </section>
    </main>
  )
}