// src/pages/CalendarPage.jsx
import React, { useState, useEffect } from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import { useNavigate } from 'react-router-dom';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import de from 'date-fns/locale/de';

const locales = { 'de-DE': de };

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: (date) => startOfWeek(date, { weekStartsOn: 1 }),
  getDay,
  locales,
});

export default function CalendarPage() {
  const [events, setEvents] = useState([]);
  const [date, setDate] = useState(new Date());
  const [view, setView] = useState('week');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:8000/events')
      .then((res) => res.json())
      .then((data) => {
        const calendarEvents = data.map((event) => ({
          id: event.id,
          title: event.title,
          start: new Date(event.start),
          end: new Date(event.end),
        }));
        setEvents(calendarEvents);
      })
      .catch((err) => console.error('Fehler beim Laden der Events:', err));
  }, []);

  const handleSelectEvent = (event) => {
    navigate(`/dienst/${event.id}`);
  };

  return (
    <div
      className="min-h-screen text-white bg-cover bg-center bg-fixed overflow-hidden">
      <div className="bg-[#38bad0] bg-opacity-90 text-black rounded-2xl shadow-2xl p-6 max-w-6xl mx-auto mt-8 mb-8">
        <h1 className="text-3xl font-bold mb-4 text-center text-fire-red">
          📅 Dienstkalender der Jugendfeuerwehr
        </h1>

        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          culture="de-DE"
          style={{ height: 600 }}
          onSelectEvent={handleSelectEvent}
          className="rounded-xl shadow-lg"
          date={date}
          view={view}
          onNavigate={setDate}
          onView={setView}
          initialView="month"
        />
      </div>
      <footer className="fixed bottom-0 left-0 w-full z-10 bg-black/70 py-4 text-center text-sm text-yellow-200">
        &copy; 2025 TerraLab
      </footer>
    </div>
  );
}
