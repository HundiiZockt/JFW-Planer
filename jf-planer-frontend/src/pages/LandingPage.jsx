import React from "react";
import background from "../utilities/background.png";
import { CheckCircle, Calendar, Users, FileText } from "lucide-react";

export default function LandingPage() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex justify-center"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="w-full max-w-5xl bg-gray-800/60 backdrop-blur-sm text-white min-h-screen px-6 py-20">
        {/* Hero */}
        <section className="flex flex-col items-center justify-center text-center mb-20">
          <h1 className="text-5xl font-extrabold mb-4">Flori</h1>
          <p className="text-xl mb-6 text-white/90 max-w-xl">
            Dein smarter Planer für die Jugendfeuerwehr – Dienste organisieren,
            Anwesenheiten verwalten und alles im Blick behalten.
          </p>
          <a
            href="#newsletter"
            className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-lg shadow transition"
          >
            Jetzt Updates erhalten
          </a>
        </section>

        {/* Features */}
        <section className="mb-20 text-gray-200">
          <h2 className="text-3xl font-bold mb-4 text-center">Was kann Flori?</h2>
          <p className="mb-10 text-center max-w-xl mx-auto text-gray-300">
            Digitalisiere deinen Jugendfeuerwehr-Alltag – ganz ohne Papierkram.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-left">
            <Feature
              icon={<Calendar className="w-6 h-6" />}
              title="Dienstplanung"
              desc="Plane Übungen, Dienste & Ausbildungen übersichtlich im Browser."
            />
            <Feature
              icon={<Users className="w-6 h-6" />}
              title="Anwesenheiten"
              desc="Verwalte, wer anwesend, entschuldigt oder unentschuldigt ist."
            />
            <Feature
              icon={<FileText className="w-6 h-6" />}
              title="Verletzungsbuch"
              desc="Dokumentiere Vorfälle digital, sicher & nachvollziehbar."
            />
            <Feature
              icon={<CheckCircle className="w-6 h-6" />}
              title="Notizen & Bilder"
              desc="Ergänze Dienste mit wichtigen Notizen oder Erinnerungsfotos."
            />
          </div>
        </section>

        {/* Über Flori */}
        <section className="mb-20 grid md:grid-cols-2 gap-12 items-center text-gray-200">
          <div>
            <h2 className="text-3xl font-bold mb-4">Warum Flori?</h2>
            <p className="mb-4 leading-relaxed">
              Flori wurde von Jugendfeuerwehr-Ausbildern entwickelt – direkt aus der Praxis.
            </p>
            <p className="leading-relaxed">
              Statt Excel, Zettel & WhatsApp hast du hier Dienste, Mitglieder und Entschuldigungen zentral im Blick.
            </p>
          </div>
          <div className="bg-yellow-300/30 border border-yellow-500/40 p-6 rounded-xl shadow-inner text-white-900 mt-6 backdrop-blur-sm">
            <ul className="space-y-4">
                <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-yellow-500 mt-1" />
                <span>Ein zentrales Tool für Planung & Doku</span>
                </li>
                <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-yellow-500 mt-1" />
                <span>Speziell für Jugendfeuerwehren gemacht</span>
                </li>
                <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-yellow-500 mt-1" />
                <span>Einfach, modern, selbsterklärend</span>
                </li>
            </ul>
          </div>
        </section>

        {/* Newsletter */}
        <section id="newsletter" className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl font-bold mb-2 text-gray-200">
            Bleib auf dem Laufenden
          </h2>
          <p className="mb-6 text-gray-300">
            Trag dich ein und erfahre als Erstes, wenn Flori startet oder neue
            Features bekommt.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Danke für dein Interesse!");
            }}
            className="flex flex-col sm:flex-row justify-center gap-3"
          >
            <input
              type="email"
              placeholder="Deine E-Mail-Adresse"
              required
              className="flex-1 px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <button
              type="submit"
              className="bg-yellow-500 hover:bg-yellow-400 text-white font-bold px-6 py-3 rounded-md transition"
            >
              Eintragen
            </button>
          </form>
        </section>

        {/* Footer */}
        <footer className="pt-20 text-center text-sm text-white/60">
          &copy; {new Date().getFullYear()} TerraLab –{" "}
          <a href="#" className="underline">
            Impressum
          </a>{" "}
          ·{" "}
          <a href="#" className="underline">
            Datenschutz
          </a>
        </footer>
      </div>
    </div>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <div className="flex flex-col items-start gap-2">
      <div className="text-yellow-400">{icon}</div>
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-gray-300 text-sm">{desc}</p>
    </div>
  );
}
