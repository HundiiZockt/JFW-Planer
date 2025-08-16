import React, { useState } from "react";

export default function PersonAnlegenPage() {
  const [formData, setFormData] = useState({
    name: "",
    birthdate: "",
    role: "Mitglied",
    joined_at: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8000/persons/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Person erfolgreich angelegt!");
        setFormData({ name: "", birthdate: "", role: "Mitglied", joined_at: "" });
      } else {
        alert("Fehler beim Anlegen.");
      }
    } catch (error) {
      console.error(error);
      alert("Serverfehler.");
    }
  };

  return (
    <div className="md:p-8 bg-black/60 min-h-screen text-white">
      <h1 className="pl-20 text-2xl font-bold mb-6 border-b border-gray-700 pb-2">
        Person anlegen
      </h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto bg-black/70 p-6 rounded-lg border border-gray-700"
      >
        <label className="block mb-4">
          <span className="text-yellow-300">Name</span>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full mt-1 p-2 bg-black text-white border border-gray-600 rounded"
            required
          />
        </label>

        <label className="block mb-4">
          <span className="text-yellow-300">Geburtsdatum</span>
          <input
            type="date"
            name="birthdate"
            value={formData.birthdate}
            onChange={handleChange}
            className="w-full mt-1 p-2 bg-black text-white border border-gray-600 rounded"
            required
          />
        </label>

        <label className="block mb-4">
          <span className="text-yellow-300">Rolle</span>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full mt-1 p-2 bg-black text-white border border-gray-600 rounded"
            required
          >
            <option value="Mitglied">Mitglied</option>
            <option value="Ausbilder">Ausbilder</option>
          </select>
        </label>

        <label className="block mb-4">
          <span className="text-yellow-300">Eintritt in die JFW</span>
          <input
            type="date"
            name="joined_at"
            value={formData.joined_at}
            onChange={handleChange}
            className="w-full mt-1 p-2 bg-black text-white border border-gray-600 rounded"
            required
          />
        </label>

        <button
          type="submit"
          className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-4 rounded"
        >
          Speichern
        </button>
      </form>
    </div>
  );
}
