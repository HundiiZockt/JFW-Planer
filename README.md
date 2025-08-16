# JFW_Planer 🚒📅

**JFW_Planer** ist eine Webanwendung zur einfachen Planung und Verwaltung von Diensten, Mitgliedern und besonderen Vorkommnissen in der Jugendfeuerwehr.  
Die Anwendung richtet sich an Ausbilder:innen und Jugendwarte, die ihre Organisation digital und effizient gestalten möchten.

---

## ✨ Features

- 🧑‍🚒 **Mitgliederverwaltung**  
  Personen anlegen mit Name, Geburtsdatum, Rolle (z. B. Mitglied oder Ausbilder) und Eintrittsdatum.

- 📅 **Dienstplanung**  
  Dienste mit Titel, Thema, Start-/Enddatum, Ort und Notizen verwalten.

- ✅ **Anwesenheitsliste**  
  Pro Dienst kann die Anwesenheit jedes Mitglieds (Anwesend, Entschuldigt, Unentschuldigt) dokumentiert werden.

- 📝 **Notizfunktion**  
  Zu jedem Dienst können frei editierbare Notizen gespeichert werden.

- 📸 **Bildergalerie**  
  Bilder zu Diensten können hochgeladen und gespeichert werden (z. B. für Rückblicke).

- 🚑 **Verletzungsbuch**  
  Dokumentation von Verletzungen, verknüpft mit Person und Dienst.

---

## ⚙️ Tech-Stack

- **Frontend**: React + TailwindCSS  
- **Backend**: FastAPI + SQLAlchemy  
- **Datenbank**: SQLite (lokal) / PostgreSQL (optional)  
- **Deployment**: Docker-Ready, Reverse Proxy (z. B. via Nginx Proxy Manager)

---

## 🚀 Setup & Installation

### 1. Backend starten

```bash
uvicorn main:app --reload
```

### 2. Frontend starten

```bash
npm install
npm run dev
```

---

## 📌 Geplante Funktionen

- Rollen-/Berechtigungssystem  
- Kalenderansicht aller Dienste  
- Export-Funktion (PDF, CSV)  
- Fortschrittsübersicht für Mitglieder

---

## 🤝 Mitwirken

Pull Requests sind willkommen – bei Fragen, Bugs oder Ideen einfach ein Issue erstellen oder direkt forken.

---

## 🔒 Lizenz

MIT License – freie Nutzung mit Namensnennung.  
(c) 2025 by TerraLab
