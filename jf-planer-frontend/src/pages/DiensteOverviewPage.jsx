import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function DiensteOverviewPage() {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8000/events/")
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
      });
  }, []);

  // 👉 Events nach Datum aufteilen
  const now = new Date();
  const upcomingEvents = events
    .filter((event) => new Date(event.start) >= now)
    .sort((a, b) => new Date(a.start) - new Date(b.start));

  const pastEvents = events
    .filter((event) => new Date(event.start) < now)
    .sort((a, b) => new Date(b.start) - new Date(a.start));

  return (
    <div className="md:p-8 bg-black/60 min-h-screen text-white">
      <h1 className="pl-20 text-2xl font-bold mb-6 border-b border-gray-700 pb-2">
        Dienst-Übersicht
      </h1>

      {/* Anstehende Dienste */}
      <h2 className="text-xl font-semibold mb-4 pl-4">📌 Anstehende Dienste</h2>
      {upcomingEvents.length === 0 ? (
        <p className="pl-4 text-gray-400">Keine anstehenden Dienste</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => navigate(`/dienst/${event.id}`)}
              className="bg-black/70 rounded-xl p-4 shadow-lg border border-gray-700 hover:border-yellow-400 transition cursor-pointer"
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
      )}

      {/* Vergangene Dienste */}
      <h2 className="text-xl font-semibold mb-4 pl-4">🕑 Vergangene Dienste</h2>
      {pastEvents.length === 0 ? (
        <p className="pl-4 text-gray-400">Keine vergangenen Dienste</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {pastEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => navigate(`/dienst/${event.id}`)}
              className="bg-black/70 rounded-xl p-4 shadow-lg border border-gray-700 hover:border-yellow-400 transition cursor-pointer opacity-80"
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
      )}
    </div>
  );
}
