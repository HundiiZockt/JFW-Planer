const API_BASE_URL = "http://localhost:8000"; // FastAPI Server-URL

export async function fetchNotes(eventId) {
  const response = await fetch(`${API_BASE_URL}/events/${eventId}/notes/`);
  if (!response.ok) {
    throw new Error('Fehler beim Laden der Notizen');
  }
  return await response.json();
}