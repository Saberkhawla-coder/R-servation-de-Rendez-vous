import { useEffect, useState } from "react";
import api from "../api/axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  // Déconnexion
  const handleLogout = () => {
    localStorage.removeItem("token"); // ou await api.post("/logout");
    toast.success("Déconnexion réussie");
    navigate("/login");
  };

  useEffect(() => {
    let isMounted = true;

    const loadAppointments = async () => {
      try {
        const res = await api.get("/appointments");
        if (isMounted) setAppointments(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Erreur lors du chargement des rendez-vous");
      }
    };

    loadAppointments();
    return () => (isMounted = false);
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.post(`/appointments/${id}/status`, { status });

      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status } : a))
      );

      toast.success(`Statut mis à jour : ${status}`);
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de la mise à jour du statut");
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">

      {/* Barre du haut */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Gestion des Rendez-vous</h2>

        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition"
        >
          Déconnexion
        </button>
      </div>

      {appointments.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          Aucun rendez-vous pour le moment.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {appointments.map((a) => {
            const isDisabled = a.status === "cancelled";

            return (
              <div
                key={a.id}
                className="bg-white p-5 rounded-xl shadow-md border hover:shadow-lg transition"
              >
                <div className="mb-4">
                  <p className="text-gray-700">
                    <span className="font-semibold">Client :</span> {a.user.name}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold">Date :</span> {a.date}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold">Heure :</span> {a.time}
                  </p>

                  <p className="mt-2 font-semibold">
                    Statut :{" "}
                    <span
                      className={
                        a.status === "confirmed"
                          ? "text-green-600"
                          : a.status === "cancelled"
                          ? "text-red-600"
                          : "text-orange-500"
                      }
                    >
                      {a.status}
                    </span>
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => updateStatus(a.id, "confirmed")}
                    disabled={isDisabled || a.status === "confirmed"}
                    className={`px-4 py-2 rounded-lg text-white font-medium shadow transition
                      ${
                        isDisabled || a.status === "confirmed"
                          ? "bg-green-300 cursor-not-allowed"
                          : "bg-green-600 hover:bg-green-700"
                      }`}
                  >
                    Confirmer
                  </button>

                  <button
                    onClick={() => updateStatus(a.id, "cancelled")}
                    disabled={isDisabled || a.status === "cancelled"}
                    className={`px-4 py-2 rounded-lg text-white font-medium shadow transition
                      ${
                        isDisabled || a.status === "cancelled"
                          ? "bg-red-300 cursor-not-allowed"
                          : "bg-red-600 hover:bg-red-700"
                      }`}
                  >
                    Annuler
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
