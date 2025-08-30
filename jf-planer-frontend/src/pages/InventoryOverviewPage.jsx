import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function InventoryOverviewPage() {
  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  // Formular State
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [serialNumber, setSerialNumber] = useState("");
  const [status, setStatus] = useState("Einsatzbereit");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await fetch("http://localhost:8000/inventory/");
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error("Fehler beim Laden der Items:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newItem = {
      name,
      category,
      serial_number: serialNumber || null,
      status,
      notes: notes || null
    };

    try {
      const res = await fetch("http://localhost:8000/inventory/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newItem)
      });
      if (!res.ok) throw new Error("Fehler beim Anlegen");
      const data = await res.json();
      setItems((prev) => [...prev, data]);
      setShowModal(false);
      setName(""); setCategory(""); setSerialNumber(""); setStatus("Einsatzbereit"); setNotes("");
    } catch (err) {
      console.error(err);
      alert("Fehler beim Anlegen");
    }
  };

  return (
    <div className="min-h-screen bg-black/60 text-white p-6 pt-20">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Inventar</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-yellow-400 text-black font-bold py-2 px-4 rounded hover:bg-yellow-500 transition"
        >
          Neues Item
        </button>
      </div>

      {items.length === 0 ? (
        <p className="text-gray-400">Keine Inventar-Items vorhanden.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/inventory/${item.id}`)}
              className="bg-black/70 rounded-xl p-4 shadow-lg border border-gray-700 hover:border-yellow-400 transition cursor-pointer"
            >
              <h2 className="text-lg font-semibold mb-1">{item.name}</h2>
              <p className="text-sm text-gray-300">Kategorie: {item.category}</p>
              {item.serial_number && <p className="text-sm text-gray-400">SN: {item.serial_number}</p>}
              <p className="text-sm text-gray-300">Status: {item.status}</p>
              {item.notes && <p className="text-sm text-gray-400">Notizen: {item.notes}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div className="bg-black/90 p-6 rounded-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Neues Inventar anlegen</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Name"
                className="w-full p-2 rounded bg-black/70 border border-gray-700"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Kategorie"
                className="w-full p-2 rounded bg-black/70 border border-gray-700"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Seriennummer (optional)"
                className="w-full p-2 rounded bg-black/70 border border-gray-700"
                value={serialNumber}
                onChange={(e) => setSerialNumber(e.target.value)}
              />
              <select
                className="w-full p-2 rounded bg-black/70 border border-gray-700"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Einsatzbereit">Einsatzbereit</option>
                <option value="Wartung">Wartung</option>
                <option value="Defekt">Defekt</option>
              </select>
              <textarea
                placeholder="Notizen (optional)"
                className="w-full p-2 rounded bg-black/70 border border-gray-700"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  className="bg-gray-600 px-4 py-2 rounded hover:bg-gray-700"
                  onClick={() => setShowModal(false)}
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="bg-yellow-400 px-4 py-2 rounded hover:bg-yellow-500 text-black font-bold"
                >
                  Anlegen
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
