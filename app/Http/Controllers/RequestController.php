<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\DayOffRequest;
use App\Models\PurchaseRequest;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;

class RequestController extends Controller
{
    public function getAllRequests()
    {
        try {
            // Fetch all day off requests
            $dayOffRequests = DayOffRequest::select(
                'id',
                \DB::raw("'day_off' as type"),
                'reason as title',
                'reason as description',
                'start_date',
                'end_date',
                'status',
                'type as request_type',
                'created_at',
                'user_id'
            )->get();
            
            // Fetch all purchase requests
            $purchaseRequests = PurchaseRequest::select(
                'id',
                \DB::raw("'purchase' as type"),
                'title',
                'description',
                'amount',
                'status',
                'created_at',
                'user_id'
            )->get();
            
            // Merge both types of requests
            $allRequests = $dayOffRequests->concat($purchaseRequests);
            
            return response()->json($allRequests);
        } catch (\Exception $e) {
            // Log the error
            \Log::error('Error in RequestController: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Error fetching all requests: ' . $e->getMessage()
            ], 500);
        }
    }
}