import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function InventoryDetailPage() {
  const { itemId } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8000/inventory/${itemId}`)
      .then((res) => res.json())
      .then((data) => setItem(data))
      .catch((err) => console.error(err));
  }, [itemId]);

  if (!item) return <p className="text-white p-6">Lade Inventar...</p>;

  return (
    <div className="min-h-screen bg-black/60 text-white p-6 pt-20">
      <button
        className="mb-4 bg-gray-700 px-4 py-2 rounded hover:bg-gray-600"
        onClick={() => navigate(-1)}
      >
        ← Zurück
      </button>

      <h1 className="text-2xl font-bold mb-4">{item.name || "Unbenanntes Item"}</h1>

      <p className="mb-1">
        <span className="font-semibold">Kategorie:</span> {item.category || "-"}
      </p>

      {item.serial_number && (
        <p className="mb-1">
          <span className="font-semibold">Seriennummer:</span> {item.serial_number}
        </p>
      )}

      <p className="mb-1">
        <span className="font-semibold">Status:</span> {item.status || "-"}
      </p>

      {item.notes && (
        <p className="mb-1">
          <span className="font-semibold">Notizen:</span> {item.notes}
        </p>
      )}
    </div>
  );
}
