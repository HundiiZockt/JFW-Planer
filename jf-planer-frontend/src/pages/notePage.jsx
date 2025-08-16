import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchNotes } from "../api";

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/notes/")  // ggf. CORS beachten
      .then((res) => res.json())
      .then((data) => {
        setNotes(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fehler beim Laden der Notizen:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Lade Notizen...</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">📒 Notizen</h2>
      {notes.length === 0 ? (
        <p>Keine Notizen vorhanden.</p>
      ) : (
        <ul className="space-y-2">
          {notes.map((note) => (
            <li
              key={note.id}
              className="p-4 bg-white shadow rounded border border-gray-200"
            >
              <p><strong>Event:</strong> {note.event_id}</p>
              <p>{note.text}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

