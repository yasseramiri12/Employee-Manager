<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\DayOffRequest;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Auth;
use App\Mail\RequestStatusUpdated;

class DayOffRequestController extends Controller
{
    /**
     * List all day off requests
     */
    public function index(Request $request)
    {
        $status = $request->query('status', 'pending');
        $requests = DayOffRequest::with('employee')
            ->where('status', $status)
            ->get();
        return response()->json($requests);
    }

    /**
     * Store a new day off request
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'reason' => 'required|string|max:500',
            'type' => 'nullable|string|in:vacation,sick,personal,medical,emergency,other',
        ]);

        try {
            Log::info('Attempting to create day off request', ['data' => $validated]);
            $validated['employee_id'] = Auth::id() ?? 1;
            $validated['status'] = 'pending';

            $dayOffRequest = DayOffRequest::create($validated);
            Log::info('Day off request created successfully', ['id' => $dayOffRequest->id]);

            return response()->json([
                'success' => true,
                'message' => 'Day off request submitted successfully',
                'data' => $dayOffRequest
            ], 201);
        } catch (\Exception $e) {
            Log::error('Error creating day off request: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to submit day off request: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Approve a day off request
     */
    public function approve($id)
    {
        $request = DayOffRequest::with('employee')->findOrFail($id);
        $request->status = 'approved';
        $request->save();

        $emailSent = $this->sendStatusEmail($request, 'approved');

        return response()->json([
            'success' => true,
            'message' => 'Day off request approved',
            'email_sent' => $emailSent,
        ]);
    }

    /**
     * Reject a day off request
     */
    public function reject($id)
    {
        $request = DayOffRequest::with('employee')->findOrFail($id);
        $request->status = 'rejected';
        $request->save();

        $emailSent = $this->sendStatusEmail($request, 'rejected');

        return response()->json([
            'success' => true,
            'message' => 'Day off request rejected',
            'email_sent' => $emailSent,
        ]);
    }

    /**
     * Send status update email to employee
     */
    private function sendStatusEmail(DayOffRequest $request, string $status): bool
    {
        try {
            $employeeEmail = $request->employee->email ?? null;
            if ($employeeEmail) {
                Mail::to($employeeEmail)->send(new RequestStatusUpdated(
                    'day_off',
                    $status,
                    $request->employee->name ?? '',
                    [
                        'start_date' => $request->start_date,
                        'end_date' => $request->end_date,
                        'days_count' => $request->days_count ?? null,
                        'reason' => $request->reason,
                    ]
                ));
                return true;
            }
        } catch (\Throwable $e) {
            Log::error('[Mail Error] ' . $e->getMessage());
        }
        return false;
    }
}