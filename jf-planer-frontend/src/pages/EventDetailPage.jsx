import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [notes, setNotes] = useState("");
  const [attendanceList, setAttendanceList] = useState([]);
  const [persons, setPersons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Daten laden
  useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true);
      const [eventRes, personsRes, attendanceRes] = await Promise.all([
        fetch(`http://localhost:8000/events/${id}`),
        fetch(`http://localhost:8000/persons/`),
        fetch(`http://localhost:8000/events/${id}/attendances`),
      ]);

      if (!eventRes.ok) throw new Error("Fehler beim Laden des Events");

      const personsData = await personsRes.json();
      const attendanceData = await attendanceRes.json();

      const eventData = await eventRes.json();
      setEvent(eventData);
      setNotes(eventData.note || ""); // <-- Einzelnes Feld

        setPersons(personsData);
        setAttendanceList(attendanceData);
        setError("");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // Notizen speichern
  const saveNotes = async () => {
  try {
    const res = await fetch(`http://localhost:8000/events/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({note: notes }), // <-- korrektes Feld
    });

    if (!res.ok) throw new Error("Fehler beim Speichern der Notizen");
  } catch (err) {
    alert("Speichern fehlgeschlagen: " + err.message);
  }
};


  // Anwesenheitsstatus ändern
  const handleAttendanceChange = async (personId, status) => {
    const existing = attendanceList.find((a) => a.person?.id === personId);

    try {
      if (existing) {
        
        const res = await fetch(`http://localhost:8000/attendances/${existing.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ event_id: parseInt(id, 10), person_id: parseInt(personId), status }),
        });
        if (!res.ok) throw new Error("Fehler beim Aktualisieren");

        setAttendanceList((prev) =>
          prev.map((a) =>
            a.person?.id === personId ? { ...a, status } : a
          )
        );
      } else {
        const payload = {
          event_id: parseInt(id, 10), // stellt sicher, dass ein Integer gesendet wird
          person_id: parseInt(personId, 10), // auch sicherheitshalber
          status,
        };

        console.log("Sende an API:", payload);

        const res = await fetch("http://localhost:8000/attendances/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Fehler beim Erstellen");

        const newEntry = await res.json();
        setAttendanceList((prev) => [...prev, newEntry]);
      }
    } catch (err) {
      alert("Fehler bei Anwesenheit: " + err.message);
    }
  };

  const getStatus = (personId) => {
    const entry = attendanceList.find((a) => a.person?.id === personId);
    return entry ? entry.status : "";
  };

  if (loading) return <div className="p-6 text-white">Lade...</div>;
  if (error) return <div className="p-6 text-red-400">Fehler: {error}</div>;
  if (!event) return <div className="p-6 text-white">Kein Event gefunden</div>;

  return (
    <div className="bg-black/60 min-h-screen text-white pt-20 px-6">
      <h1 className="text-2xl font-bold mb-4">{event.title || "Unbenanntes Event"}</h1>
      <p className="text-gray-400 mb-2">
        📅 {event.start ? new Date(event.start).toLocaleString() : "Kein Datum"}
      </p>
      <p className="text-gray-300 mb-4">📝 Thema: {event.theme || "Kein Thema angegeben"}</p>

      <div className="mb-6">
        <label className="block font-semibold mb-1">Notizen:</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full p-2 rounded bg-gray-800 border border-gray-600"
          rows={5}
        />
        <button
          onClick={saveNotes}
          className="mt-2 px-4 py-1 bg-yellow-400 text-black font-semibold rounded hover:bg-yellow-300"
        >
          Speichern
        </button>
      </div>

      <h2 className="text-xl font-bold mb-2">Anwesenheitsliste</h2>
      <table className="w-full text-left border border-gray-600">
        <thead>
          <tr className="bg-gray-800 text-yellow-300">
            <th className="p-2 border border-gray-600">Name</th>
            <th className="p-2 border border-gray-600">Status</th>
          </tr>
        </thead>
        <tbody>
          {persons.map((person) => (
            <tr key={person.id} className="bg-black/40 hover:bg-black/60">
              <td className="p-2 border border-gray-700">{person.name}</td>
              <td className="p-2 border border-gray-700">
                <select
                  value={getStatus(person.id)}
                  onChange={(e) =>
                    handleAttendanceChange(person.id, e.target.value)
                  }
                  className="bg-gray-700 text-white rounded px-2 py-1"
                >
                  <option value="">– wählen –</option>
                  <option value="Anwesend">Anwesend</option>
                  <option value="Entschuldigt">Entschuldigt</option>
                  <option value="Unentschuldigt">Unentschuldigt</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
