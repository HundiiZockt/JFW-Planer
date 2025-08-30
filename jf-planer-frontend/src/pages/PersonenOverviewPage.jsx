import React, { useEffect, useState } from "react";

export default function PersonenOverviewPage() {
  const [persons, setPersons] = useState([]);
  const [editingPerson, setEditingPerson] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    fetchPersons();
  }, []);

  const fetchPersons = async () => {
    const res = await fetch("http://localhost:8000/persons/");
    const data = await res.json();
    setPersons(data);
  };

  const handleDelete = async (id) => {
    if (!confirm("Willst du diese Person wirklich löschen?")) return;
    await fetch(`http://localhost:8000/persons/${id}`, { method: "DELETE" });
    fetchPersons();
  };

  const handleEdit = (person) => {
    setEditingPerson(person);
    setShowEditModal(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingPerson({ ...editingPerson, [name]: value });
  };

  const saveEdit = async () => {
    await fetch(`http://localhost:8000/persons/${editingPerson.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingPerson),
    });
    setShowEditModal(false);
    fetchPersons();
  };

  return (
    <div className="bg-black/60 min-h-screen text-white pt-20 px-6">
      <h1 className="text-2xl font-bold mb-6 border-b border-gray-700 pb-2">
        Personenübersicht
      </h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {persons.map((person) => (
          <div
            key={person.id}
            className="bg-black/70 rounded-xl p-4 shadow-md border border-gray-700"
          >
            <h2 className="text-lg font-semibold mb-1">{person.name}</h2>
            <p className="text-sm text-gray-400">🎂 {person.birthdate}</p>
            <p className="text-sm text-gray-400">👤 {person.role}</p>
            <p className="text-sm text-gray-400 mb-2">📅 Eintritt: {person.joined_at}</p>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(person)}
                className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1 rounded"
              >
                ✏️ Bearbeiten
              </button>
              <button
                onClick={() => handleDelete(person.id)}
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
              >
                🗑️ Löschen
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal für Bearbeiten */}
      {showEditModal && editingPerson && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
          <div className="bg-white text-black p-6 rounded-xl w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Person bearbeiten</h2>

            <label className="block mb-2 font-semibold">Name</label>
            <input
              type="text"
              name="name"
              value={editingPerson.name}
              onChange={handleEditChange}
              className="w-full mb-4 p-2 border rounded"
            />

            <label className="block mb-2 font-semibold">Geburtsdatum</label>
            <input
              type="date"
              name="birthdate"
              value={editingPerson.birthdate}
              onChange={handleEditChange}
              className="w-full mb-4 p-2 border rounded"
            />

            <label className="block mb-2 font-semibold">Rolle</label>
            <select
              name="role"
              value={editingPerson.role}
              onChange={handleEditChange}
              className="w-full mb-4 p-2 border rounded"
            >
              <option value="Mitglied">Mitglied</option>
              <option value="Ausbilder">Ausbilder</option>
            </select>

            <label className="block mb-2 font-semibold">Eintritt</label>
            <input
              type="date"
              name="joined"
              value={editingPerson.joined_at}
              onChange={handleEditChange}
              className="w-full mb-4 p-2 border rounded"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
              >
                Abbrechen
              </button>
              <button
                onClick={saveEdit}
                className="px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600"
              >
                Speichern
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
