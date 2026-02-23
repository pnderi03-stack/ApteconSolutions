import Image from 'next/image'

type Member = {
    name: string
    role: string
    image: string
    bio?: string
    email?: string
    linkedin?: string
}

export default function TeamCard({ member }: { member: Member }) {
    return (
        <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center text-center">
            <div className="w-40 h-40 relative rounded-full overflow-hidden mb-4">
                <Image src={member.image} alt={member.name} fill className="object-cover" />
            </div>

            <h3 className="text-xl font-semibold">{member.name}</h3>
            <p className="text-sm text-gray-500 mb-4">{member.role}</p>

            {member.bio && <p className="text-gray-700 mb-4">{member.bio}</p>}

            <div className="flex gap-3">
                {member.email && (
                    <a
                        href={`mailto:${member.email}`}
                        className="bg-white/20 backdrop-blur-sm p-2 rounded-full hover:bg-white/30 transition"
                        aria-label={`Email ${member.name}`}
                    >
                        <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12l-4-2-4 2M4 7h16v10H4V7z"></path>
                        </svg>
                    </a>
                )}

                {member.linkedin && (
                    <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/20 backdrop-blur-sm p-2 rounded-full hover:bg-white/30 transition"
                        aria-label={`${member.name} on LinkedIn`}
                    >
                        <svg className="w-5 h-5 text-gray-800" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.3c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 10.3h-3v-4.5c0-1.07-.02-2.45-1.5-2.45-1.5 0-1.73 1.17-1.73 2.38v4.57h-3v-9h2.88v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.6v4.71z"></path>
                        </svg>
                    </a>
                )}
            </div>
        </div>
    )
}