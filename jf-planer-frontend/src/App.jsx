import Navbar from './components/Navbar.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import FrontPage from './pages/frontpage.jsx';
import NotesPage from './pages/notePage.jsx';
import MediaPage from './pages/MediaPage.jsx';
import CalendarPage from './pages/CalenderPage.jsx';
import DiensteOverviewPage from './pages/DiensteOverviewPage.jsx';
import DienstAnlegenPage from './pages/DienstAnlegenPage.jsx';
import PersonAnlegenPage from './pages/PersonAnlegenPage.jsx';
import PersonenOverviewPage from './pages/PersonenOverviewPage.jsx';
import InjuryOverviewPage from './pages/InjuryOverviewPage.jsx';
import EventDetailPage from './pages/EventDetailPage.jsx';
import LandingPage from './pages/LandingPage.jsx';
import InventoryOverviewPage from "./pages/InventoryOverviewPage";
import InventoryDetailPage from './pages/InventoryDetailPage.jsx';  

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<FrontPage />} />
        <Route path="/kalender" element={<CalendarPage />} />
        <Route path="/notes" element={<NotesPage />} />
        <Route path="/medien" element={<MediaPage />} />
        <Route path="/dienste" element={<DiensteOverviewPage />} />
        <Route path="/dienst-anlegen" element={<DienstAnlegenPage />} />
        <Route path="/person-anlegen" element={<PersonAnlegenPage />} />
        <Route path="/mitglieder" element={<PersonenOverviewPage />} />
        <Route path="/verletzungsbuch" element={<InjuryOverviewPage />} />
        <Route path="/dienst/:id" element={<EventDetailPage />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/inventory" element={<InventoryOverviewPage />} />
        <Route path="/inventory/:itemId" element={<InventoryDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}
