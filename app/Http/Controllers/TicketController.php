<?php

namespace App\Http\Controllers;

use App\Models\Ticket;
use Inertia\Inertia;
use Illuminate\Http\Request;

class TicketController extends Controller
{
    public function index()
    {
        $tickets = Ticket::latest()->get();

        return Inertia::render('tickets/index', [
            'tickets' => $tickets
        ]);
    }

    public function create()
    {
        return Inertia::render('tickets/create');
    }

    public function store(Request $request)
    {
        Ticket::create([
            ...$request->all(),
            'created_by' => auth()->id()
        ]);

        return redirect()->route('tickets.index');
    }
}
