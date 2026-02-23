'use client'

import { useState, useEffect } from 'react';

export default function LocationMap() {
    const locations = [
        {
            city: "Nairobi HQ",
            address: "Westlands, Nairobi",
            lat: -1.3028618516684464,
            lng: 36.70730744863279,
            phone: "+254 700 123 456",
            email: "nairobi@apteconsolutions.com",
            hours: "Mon-Fri: 8AM-6PM, Sat: 9AM-2PM"
        },
        {
            city: "Mombasa Office",
            address: "Nyali, Mombasa",
            lat: -4.036,
            lng: 39.666,
            phone: "+254 700 123 457",
            email: "mombasa@apteconsolutions.com",
            hours: "Mon-Fri: 8AM-5PM"
        },
        {
            city: "Kisumu Branch",
            address: "Milimani, Kisumu",
            lat: -0.095,
            lng: 34.767,
            phone: "+254 700 123 458",
            email: "kisumu@apteconsolutions.com",
            hours: "Mon-Fri: 8AM-5PM"
        }
    ];

    const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setUserLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    });
                },
                (error) => {
                    console.error('Error accessing geolocation:', error);
                }
            );
        } else {
            console.log('Geolocation is not supported by this browser.');
        }
    }, []);

    // Determine the map's center: either user location or default to HQ
    const centerLat = userLocation ? userLocation.lat : locations[0].lat;
    const centerLng = userLocation ? userLocation.lng : locations[0].lng;

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">Visit Our Offices</h2>
                    <p className="text-xl text-gray-600">We're here to serve you across East Africa</p>
                </div>

                {/* Map */}
                <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl h-96">
                    <iframe
                        src={`https://www.google.com/maps/embed/v1/view?key=YOUR_API_KEY&center=${centerLat},${centerLng}&zoom=12`}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                    ></iframe>
                </div>

                {/* Locations Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    {locations.map((location, index) => (
                        <div key={index} className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition">
                            <h3 className="text-2xl font-bold mb-4 text-blue-600">{location.city}</h3>
                            <div className="space-y-3 text-gray-700">
                                <div className="flex items-start gap-2">
                                    <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span>{location.address}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    <span>{location.phone}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <span>{location.email}</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>{location.hours}</span>
                                </div>
                            </div>

                            <a
                                href={`https://maps.google.com/?q=${location.address}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 inline-block text-blue-600 hover:text-blue-700 font-semibold"
                            >
                                Get Directions →
                            </a>
                        </div>
                    ))}

                    {/* User Location Marker */}
                    {userLocation && (
                        <div className="col-span-1 md:col-span-3 mt-4">
                            <p className="text-center text-gray-700 font-semibold">Your Current Location:</p>
                            <p className="text-center text-blue-600">{`Lat: ${userLocation.lat.toFixed(4)}, Lng: ${userLocation.lng.toFixed(4)}`}</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}