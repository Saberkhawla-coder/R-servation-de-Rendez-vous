import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function CreateAppointment() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/appointments", { date, time });
      alert("Rendez-vous créé avec succès !");
      navigate(-1); // ⬅ Retour à la page précédente
    } catch (err) {
      alert("Une erreur s'est produite, réessayez.");
      console.log(err);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={submit}
        className="bg-white shadow-lg p-6 rounded-xl w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Créer un rendez-vous
        </h2>

        {/* Date */}
        <label className="block mb-2 text-gray-700 font-medium">
          Date du rendez-vous
        </label>
        <input
          type="date"
          onChange={(e) => setDate(e.target.value)}
          required
          className="w-full p-3 mb-4 border rounded-lg focus:ring-2 focus:ring-blue-400"
        />

        {/* Heure */}
        <label className="block mb-2 text-gray-700 font-medium">
          Heure du rendez-vous
        </label>
        <input
          type="time"
          onChange={(e) => setTime(e.target.value)}
          required
          className="w-full p-3 mb-4 border rounded-lg focus:ring-2 focus:ring-blue-400"
        />

        {/* Button */}
        <button
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-lg font-semibold transition"
        >
          {loading ? "Création..." : "Créer le rendez-vous"}
        </button>

        {/* Back button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="w-full mt-3 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded-lg transition"
        >
          Retour
        </button>
      </form>
    </div>
  );
}
