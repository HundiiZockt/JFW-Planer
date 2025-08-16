import React, { useState } from "react";

export default function DienstAnlegenPage() {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    start: "",
    end: "",
    theme: "",
    note: "", // ✅ note direkt im State definieren
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ note wird jetzt garantiert als String übergeben
    const payload = {
      title: formData.title,
      start: formData.start,
      end: formData.end,
      location: formData.location,
      created_by: "admin",
      theme: formData.theme,
      note: formData.note || null, // alternativ: null übergeben, wenn leer
    };

    const res = await fetch("http://localhost:8000/events/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      alert("Dienst erfolgreich angelegt!");
      setFormData({
        title: "",
        location: "",
        start: "",
        end: "",
        theme: "",
        note: "",
      });
    } else {
      alert("Fehler beim Anlegen!");
    }
  };

  return (
    <div className="pt-20 p-6 text-white min-h-screen bg-black/70 flex justify-center items-start">
      <div className="w-full max-w-md bg-black/80 rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold mb-6 text-yellow-400">➕ Dienst anlegen</h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            name="title"
            placeholder="Titel"
            className="w-full p-3 bg-black/60 rounded-md border border-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            onChange={handleChange}
            value={formData.title}
            required
          />
          <input
            name="theme"
            placeholder="Thema"
            className="w-full p-3 bg-black/60 rounded-md border border-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            onChange={handleChange}
            value={formData.theme}
          />
          <input
            name="location"
            placeholder="Ort"
            className="w-full p-3 bg-black/60 rounded-md border border-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            onChange={handleChange}
            value={formData.location}
          />
          <input
            name="start"
            type="datetime-local"
            className="w-full p-3 bg-black/60 rounded-md border border-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            onChange={handleChange}
            value={formData.start}
            required
          />
          <input
            name="end"
            type="datetime-local"
            className="w-full p-3 bg-black/60 rounded-md border border-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            onChange={handleChange}
            value={formData.end}
            required
          />
          {/* Optionales Notizfeld */}
          <textarea
            name="note"
            placeholder="Notiz (optional)"
            className="w-full p-3 h-24 bg-black/60 rounded-md border border-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            onChange={handleChange}
            value={formData.note}
          />
          <button
            type="submit"
            className="w-full bg-yellow-400 text-black font-semibold px-6 py-3 rounded-md hover:bg-yellow-300 transition"
          >
            Dienst speichern
          </button>
        </form>
      </div>
    </div>
  );
}
