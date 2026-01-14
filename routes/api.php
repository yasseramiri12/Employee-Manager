<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DayOffRequestController;
use App\Http\Controllers\PurchaseRequestController;
use App\Http\Controllers\UserRequestsController;
use App\Http\Controllers\RequestController;
use App\Http\Controllers\AdminDashboardController;
use App\Http\Controllers\DashboardController;

// ==========================================
// PUBLIC ROUTES (No authentication required)
// ==========================================
Route::post('/login', [AuthController::class, 'login'])->name('login');
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);

// ==========================================
// AUTHENTICATED ROUTES
// ==========================================
Route::middleware('auth:sanctum')->group(function () {
    // Password change (requires auth)
    Route::post('/change-password', [AuthController::class, 'changePassword']);

    // Employee routes
    Route::apiResource('employees', EmployeeController::class);
    Route::post('/employees/{id}/reset-password', [EmployeeController::class, 'resetPassword']);

    // Day Off Request routes
    Route::get('/day-off-requests', [DayOffRequestController::class, 'index']);
    Route::post('/day-off-requests', [DayOffRequestController::class, 'store']);
    Route::put('/day-off-requests/{id}/approve', [DayOffRequestController::class, 'approve']);
    Route::put('/day-off-requests/{id}/reject', [DayOffRequestController::class, 'reject']);
    Route::delete('/day-off-requests/{id}', [UserRequestsController::class, 'deleteDayOffRequest']);

    // Purchase Request routes
    Route::get('/purchase-requests', [PurchaseRequestController::class, 'index']);
    Route::post('/purchase-requests', [PurchaseRequestController::class, 'store']);
    Route::put('/purchase-requests/{id}', [PurchaseRequestController::class, 'update']);
    Route::delete('/purchase-requests/{id}', [PurchaseRequestController::class, 'destroy']);
    Route::put('/purchase-requests/{id}/approve', [PurchaseRequestController::class, 'approve']);
    Route::put('/purchase-requests/{id}/reject', [PurchaseRequestController::class, 'reject']);

    // User requests (combined day off and purchase requests)
    Route::get('/my-requests', [UserRequestsController::class, 'index']);
    Route::get('/all-requests', [RequestController::class, 'getAllRequests']);

    // Admin dashboard endpoints
    Route::get('/admin/summary', [AdminDashboardController::class, 'summary']);
    Route::get('/admin/recent-activities', [AdminDashboardController::class, 'recentActivities']);

    // User dashboard endpoint
    Route::get('/dashboard', [DashboardController::class, 'summary']);
});