<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\AttendanceController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\TimeRequestController;


Route::post('/login', [AuthController::class, 'login'])->name('login');

Route::middleware('auth')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/attendance/today', [AttendanceController::class, 'today']);
    Route::post('/attendance/punch', [AttendanceController::class, 'punch']);
    Route::get('/attendance/monthly', [AttendanceController::class, 'monthly']);
    Route::get('/me', [UserController::class, 'me']);
    Route::put('/user', [UserController::class, 'update']);
    Route::get('/requests', [TimeRequestController::class, 'index']);
    Route::post('/requests', [TimeRequestController::class, 'store']);
    Route::put('/requests/{id}', [TimeRequestController::class, 'update']);
    Route::delete('/requests/{id}', [TimeRequestController::class, 'destroy']);
});
