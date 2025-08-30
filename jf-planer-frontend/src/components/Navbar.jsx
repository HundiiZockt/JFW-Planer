import React, { useState } from "react";

export default function Navbar() {
  console.log("Navbar rendered");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      {/* Hamburger Button fixed oben links */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-4 left-4 z-50 p-2 rounded-md bg-black/80 text-white shadow-lg"
        aria-label="Menü öffnen"
      >
        ☰
      </button>

      {/* Overlay, wenn Sidebar offen */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-black text-white z-50 transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <div className="text-xl font-bold">JFW-Planer</div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-3xl focus:outline-none"
            aria-label="Menü schließen"
          >
            ×
          </button>
        </div>

        <nav className="flex flex-col p-4 space-y-4 text-lg">
          <a
            href="/kalender"
            className="hover:text-yellow-400 transition"
            onClick={() => setSidebarOpen(false)}
          >
            Kalender
          </a>
          <a
            href="/dienste"
            className="hover:text-yellow-400 transition"
            onClick={() => setSidebarOpen(false)}
          >
            Dienste
          </a>
          <a
            href="/mitglieder"
            className="hover:text-yellow-400 transition"
            onClick={() => setSidebarOpen(false)}
          >
            Mitglieder
          </a>
          <a
            href="/verletzungsbuch"
            className="hover:text-yellow-400 transition"
            onClick={() => setSidebarOpen(false)}
          >
            Verletzungsbuch
          </a>
          <a
            href="/inventory"
            className="hover:text-yellow-400 transition"
            onClick={() => setSidebarOpen(false)}
          >
            Inventar
          </a>
          <a
            href="/dienst-anlegen"
            className="hover:text-yellow-400 transition"
            onClick={() => setSidebarOpen(false)}
          >
            ➕ Dienst anlegen
          </a>
          <a
            href="/person-anlegen"
            className="hover:text-yellow-400 transition"
            onClick={() => setSidebarOpen(false)}
          >
            ➕ Person anlegen
          </a>
        </nav>
      </aside>
    </>
  );
}
