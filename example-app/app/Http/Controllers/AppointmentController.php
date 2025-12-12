<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AppointmentController extends Controller
{
    //
     public function store(Request $request)
    {
        $data = $request->validate([
            'date' => 'required|date',
            'time' => 'required',
        ]);

        $appointment = Appointment::create([
            'date' => $data['date'],
            'time' => $data['time'],
            'user_id' => Auth::id(),
        ]);

        return response()->json($appointment);
    }

    // USER : Lister mes rendez-vous
    public function myAppointments()
    {
        return Appointment::where('user_id', Auth::id())->get();
    }

    // USER : Annuler un rendez-vous
    public function cancel($id)
    {
        $appointment = Appointment::where('id', $id)
            ->where('user_id', Auth::id())
            ->firstOrFail();

        $appointment->update(['status' => 'cancelled']);

        return response()->json(['message' => 'Appointment cancelled']);
    }

    // ADMIN : Lister tous les rendez-vous
    public function index()
    {
        return Appointment::with('user')->get();
    }

    // ADMIN : Modifier statut
    public function updateStatus(Request $request, $id)
    {
        $appointment = Appointment::findOrFail($id);

        $appointment->update([
            'status' => $request->status,
        ]);

        return response()->json(['message' => 'Status updated']);
    }
}
