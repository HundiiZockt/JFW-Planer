import React, { useEffect, useState } from 'react';

export default function DiensteOverviewPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
  fetch("http://localhost:8000/events/")
    .then((res) => res.json())
    .then((data) => {
      console.log(data);  // Hier prüfen, ob 'theme' enthalten ist
      setEvents(data);
    });
}, []);

  return (
    <div className="md:p-8 bg-black/60 min-h-screen text-white">
      <h1 className="pl-20 text-2xl font-bold mb-6 border-b border-gray-700 pb-2">
        Dienst-Übersicht
      </h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <div
            key={event.id}
            className="bg-black/70 rounded-xl p-4 shadow-lg border border-gray-700 hover:border-yellow-400 transition"
          >
            <h2 className="text-lg font-semibold mb-1">{event.title}</h2>
            <p className="text-sm text-gray-300">🎯 {event.theme}</p>
            <p className="text-sm text-gray-400 mb-1">
              📅 {new Date(event.start).toLocaleString()}
            </p>
            <p className="text-sm text-gray-300">📍 {event.location}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
