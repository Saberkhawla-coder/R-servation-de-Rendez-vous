import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function UserDashboard() {
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  const loadAppointments = async () => {
    try {
      const res = await api.get("/appointments/my");
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const cancelAppointment = async (id) => {
    await api.post(`/appointments/${id}/cancel`);
    loadAppointments();
  };

  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("role");
    navigate("/login");
  };
useEffect(() => {
  const loadAppointments = async () => {
    try {
      const res = await api.get("/appointments/my");
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  loadAppointments();
}, []);


  return (
    <div className="min-h-screen bg-gray-50 p-8">
      
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8 bg-white shadow-sm p-4 rounded-xl">
        <h2 className="text-2xl font-bold text-gray-800">Tableau de bord - Mes Rendez-vous</h2>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/appointments/create")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            + Nouveau RDV
          </button>

          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Déconnexion
          </button>
        </div>
      </div>

      {/* LISTE DES RDV */}
      <div className="grid md:grid-cols-2 gap-6">
        {appointments.length === 0 && (
          <p className="text-gray-600 text-center col-span-2">
            Aucun rendez-vous pour le moment.
          </p>
        )}

        {appointments.map((a) => (
          <div
            key={a.id}
            className="bg-white shadow-md rounded-xl p-5 border border-gray-100"
          >
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-lg font-semibold text-gray-800">
                Rendez-vous #{a.id}
              </h4>

              <span
                className={`px-3 py-1 text-sm rounded-full 
                  ${a.status === "cancelled" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-700"}
                `}
              >
                {a.status}
              </span>
            </div>

            <p className="text-gray-700">
              <span className="font-medium">Date : </span>{a.date}
            </p>
            <p className="text-gray-700 mb-4">
              <span className="font-medium">Heure : </span>{a.time}
            </p>

            {a.status !== "cancelled" && (
              <button
                onClick={() => cancelAppointment(a.id)}
                className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                Annuler le RDV
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
