<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ZoneController;
use App\Models\User;

Route::get('/make-admin/{id}', function ($id) {
    $user = User::findOrFail($id);
    $user->role = 'admin';
    $user->save();

    return "Utilisateur promu admin";
});

Route::middleware(['auth:sanctum'])->get('/zones', [ZoneController::class, 'index']);

Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {
    Route::post('/zones', [ZoneController::class, 'store']);
    Route::put('/zones/{id}', [ZoneController::class, 'update']);
    Route::delete('/zones/{id}', [ZoneController::class, 'destroy']);
});