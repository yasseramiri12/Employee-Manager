<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Employee;
use App\Models\DayOffRequest;
use App\Models\PurchaseRequest;
use App\Models\Activity; // Make sure you have this model

class AdminDashboardController extends Controller
{
    // Admin dashboard summary
    public function summary()
    {
        $employees = Employee::count();
        $pendingDayOffs = DayOffRequest::where('status', 'pending')->count();
        $pendingPurchases = PurchaseRequest::where('status', 'pending')->count();
        // If you have an Issue model, replace 0 with the actual count
        $issues = 0; // Placeholder

        return response()->json([
            'employees' => $employees,
            'pendingDayOffs' => $pendingDayOffs,
            'pendingPurchases' => $pendingPurchases,
            'issues' => $issues,
        ]);
    }

    // Recent activities for dashboard
    public function recentActivities()
    {
        $activities = Activity::latest()->limit(10)->get();
        return response()->json($activities);
    }
}