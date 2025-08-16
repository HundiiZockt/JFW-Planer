import React from 'react';
import { Link } from 'react-router-dom';

export default function FrontPage() {
  return (
    <div className="w-screen min-h-screen flex flex-col relative text-white">
      {/* Hintergrundoverlay */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* Inhalt */}
      <div className="relative z-10 flex-1 flex flex-col justify-center items-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-yellow-400 drop-shadow-md text-center">
          Willkommen bei der Jugendfeuerwehr!
        </h1>

        <p className="text-lg md:text-xl text-center text-gray-200 mb-10">
          Dein digitaler Helfer für Dienste, Notizen, Medien und Kalender – alles an einem Ort.
        </p>

        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <Link
            to="/kalender"
            className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-8 py-3 rounded-lg transition duration-300 shadow-lg"
          >
            📅 Zum Kalender
          </Link>
          <Link
            to="/notes"
            className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-8 py-3 rounded-lg transition duration-300 shadow-lg"
          >
            📝 Notizen ansehen
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 bg-black/70 py-4 text-center text-sm text-yellow-200">
        &copy; 2025 TerraLab
      </footer>
    </div>
  );
}
