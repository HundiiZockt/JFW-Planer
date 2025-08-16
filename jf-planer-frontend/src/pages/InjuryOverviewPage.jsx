import React, { useEffect, useState } from "react";

export default function InjuryOverviewPage() {
  const [injuries, setInjuries] = useState([]);
  const [persons, setPersons] = useState([]);
  const [events, setEvents] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    person_id: "",
    event_id: "",
    description: "",
  });

  useEffect(() => {
    fetch("http://localhost:8000/injuries/")
      .then((res) => res.json())
      .then(setInjuries);

    fetch("http://localhost:8000/persons/")
      .then((res) => res.json())
      .then(setPersons);

    fetch("http://localhost:8000/events/")
      .then((res) => res.json())
      .then(setEvents);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:8000/injuries/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((data) => {
        setInjuries([...injuries, data]);
        setShowModal(false);
        setForm({ person_id: "", event_id: "", description: "" });
      });
  };

  return (
    <div className="p-6 text-white bg-black/60 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Verletzungsbuch</h1>

      <button
        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded mb-4"
        onClick={() => setShowModal(true)}
      >
        ➕ Verletzung eintragen
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <form
            className="bg-black p-6 rounded-lg w-full max-w-md border border-red-700"
            onSubmit={handleSubmit}
          >
            <h2 className="text-xl font-bold mb-4 text-red-500">
              Neue Verletzung
            </h2>

            <label className="block mb-2">Betroffene Person:</label>
            <select
              className="w-full mb-4 p-2 rounded"
              value={form.person_id}
              onChange={(e) =>
                setForm({ ...form, person_id: parseInt(e.target.value) })
              }
              required
            >
              <option value="">-- auswählen --</option>
              {persons.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>

            <label className="block mb-2">Zugehöriger Dienst:</label>
            <select
              className="w-full mb-4 p-2 rounded"
              value={form.event_id}
              onChange={(e) =>
                setForm({ ...form, event_id: parseInt(e.target.value) })
              }
              required
            >
              <option value="">-- auswählen --</option>
              {events.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.title} ({new Date(ev.start).toLocaleDateString()})
                </option>
              ))}
            </select>

            <label className="block mb-2">Art der Verletzung:</label>
            <textarea
              className="w-full p-2 mb-4 rounded"
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              required
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded bg-gray-500 hover:bg-gray-600"
              >
                Abbrechen
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-red-600 hover:bg-red-700"
              >
                Speichern
              </button>
            </div>
          </form>
        </div>
      )}

      <ul className="mt-4 space-y-2">
        {injuries.map((injury) => {
          const person = persons.find((p) => p.id === injury.person_id);
          const event = events.find((e) => e.id === injury.event_id);
          return (
            <li
              key={injury.id}
              className="bg-black/70 border border-red-600 rounded p-3"
            >
              <p>
                🧑 <strong>{person?.name || "Unbekannt"}</strong> bei{" "}
                <strong>{event?.title || "Unbekannter Dienst"}</strong> (
                {event && new Date(event.start).toLocaleDateString()})
              </p>
              <p className="text-sm text-gray-300">
                ➤ {injury.description}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
