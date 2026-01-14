<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;
use Exception;

class UserRequestsController extends Controller
{
    /**
     * Get all requests for the current user
     */
    public function index()
    {
        try {
            $userId = auth()->id() ?? 1;
            
            // Get day off requests
            $dayOffRequests = DB::table('day_off_requests')
                ->where('employee_id', $userId)
                ->select(
                    'id',
                    DB::raw("'day_off' as type"),
                    'reason as title',
                    'reason as description',
                    'start_date',
                    'end_date',
                    'status',
                    DB::raw("'vacation' as request_type"),
                    'created_at'
                )
                ->get();
                
            // Get purchase requests
            $purchaseRequests = DB::table('purchase_requests')
                ->where('employee_id', $userId)
                ->select(
                    'id',
                    DB::raw("'purchase' as type"),
                    'title',
                    'description',
                    'amount',
                    'status',
                    'created_at'
                )
                ->get();
            
            // Combine and return
            $allRequests = $dayOffRequests->concat($purchaseRequests);
            return response()->json($allRequests);
            
        } catch (Exception $e) {
            Log::error('Error getting requests: ' . $e->getMessage());
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
    
    /**
     * Delete a day off request
     */
    public function deleteDayOffRequest($id)
    {
        try {
            Log::info('Attempting to delete day off request', ['id' => $id]);
            
            // First check if request exists
            $request = DB::table('day_off_requests')->where('id', $id)->first();
            
            if (!$request) {
                Log::warning('Day off request not found', ['id' => $id]);
                return response()->json(['error' => 'Request not found'], 404);
            }
            
            // Check if there are any foreign key constraints
            // If there are, you'll need to handle them before deleting
            
            // Delete the request
            $deleted = DB::table('day_off_requests')->where('id', $id)->delete();
            
            if ($deleted) {
                Log::info('Day off request deleted successfully', ['id' => $id]);
                return response()->json(['message' => 'Request deleted successfully']);
            } else {
                Log::error('Failed to delete day off request', ['id' => $id]);
                return response()->json(['error' => 'Failed to delete request'], 500);
            }
            
        } catch (Exception $e) {
            Log::error('Error deleting day off request: ' . $e->getMessage(), ['id' => $id]);
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
    
    /**
     * Delete a purchase request
     */
    public function deletePurchaseRequest($id)
    {
        try {
            Log::info('Attempting to delete purchase request', ['id' => $id]);
            
            // First check if request exists
            $request = DB::table('purchase_requests')->where('id', $id)->first();
            
            if (!$request) {
                Log::warning('Purchase request not found', ['id' => $id]);
                return response()->json(['error' => 'Request not found'], 404);
            }
            
            // Delete the request
            $deleted = DB::table('purchase_requests')->where('id', $id)->delete();
            
            if ($deleted) {
                Log::info('Purchase request deleted successfully', ['id' => $id]);
                return response()->json(['message' => 'Request deleted successfully']);
            } else {
                Log::error('Failed to delete purchase request', ['id' => $id]);
                return response()->json(['error' => 'Failed to delete request'], 500);
            }
            
        } catch (Exception $e) {
            Log::error('Error deleting purchase request: ' . $e->getMessage(), ['id' => $id]);
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}