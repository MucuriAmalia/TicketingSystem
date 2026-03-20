<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;
use App\Http\Controllers\TicketController;

// Public home/welcome page
Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

// Protected routes - require authentication and verified email
Route::middleware(['auth', 'verified'])->group(function () {

    // Dashboard page
    Route::inertia('dashboard', 'Dashboard')->name('dashboard');

    //Tickets routes
      Route::get('/tickets', [TicketController::class, 'index'])->name('tickets.index');


    // Tickets resource routes
    Route::resource('tickets', TicketController::class);

    // You can add other modules here in the future
    // e.g., Departments, Users, Reports, etc.
});

// Include additional settings routes
require __DIR__ . '/settings.php';