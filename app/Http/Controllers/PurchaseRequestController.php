<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\PurchaseRequest;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use App\Mail\RequestStatusUpdated;

class PurchaseRequestController extends Controller
{
    /**
     * List all purchase requests
     */
    public function index(Request $request)
    {
        $status = $request->query('status', 'pending');
        $requests = PurchaseRequest::with('employee')
            ->where('status', $status)
            ->get();
        return response()->json($requests);
    }

    /**
     * Store a new purchase request
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string|max:1000',
            'amount' => 'required|numeric|min:0',
            'category' => 'nullable|string|max:100',
            'priority' => 'nullable|string|in:low,medium,high,urgent',
            'needed_by' => 'nullable|date',
            'reason' => 'nullable|string|max:500',
        ]);

        try {
            $validated['employee_id'] = Auth::id() ?? 1;
            $validated['user_id'] = Auth::id() ?? 1;
            $validated['status'] = 'pending';
            $validated['item_name'] = $validated['title'];
            
            // Ensure reason is not null
            if (!isset($validated['reason']) || empty($validated['reason'])) {
                $validated['reason'] = $validated['description'] ?? $validated['title'] ?? 'No reason provided';
            }

            Log::info('Attempting to create purchase request', ['data' => $validated]);
            $purchaseRequest = PurchaseRequest::create($validated);
            Log::info('Purchase request created successfully', ['id' => $purchaseRequest->id]);

            return response()->json([
                'success' => true,
                'message' => 'Purchase request submitted successfully',
                'data' => $purchaseRequest
            ], 201);
        } catch (\Exception $e) {
            Log::error('Error creating purchase request: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to submit purchase request: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update a purchase request
     */
    public function update(Request $request, $id)
    {
        $purchaseRequest = PurchaseRequest::findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'nullable|string|max:1000',
            'amount' => 'sometimes|numeric|min:0',
            'category' => 'nullable|string|max:100',
            'priority' => 'nullable|string|in:low,medium,high,urgent',
            'needed_by' => 'nullable|date',
            'reason' => 'nullable|string|max:500',
        ]);

        if (isset($validated['title'])) {
            $validated['item_name'] = $validated['title'];
        }

        $purchaseRequest->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Purchase request updated successfully',
            'data' => $purchaseRequest
        ]);
    }

    /**
     * Delete a purchase request
     */
    public function destroy($id)
    {
        $purchaseRequest = PurchaseRequest::findOrFail($id);
        $purchaseRequest->delete();

        return response()->json([
            'success' => true,
            'message' => 'Purchase request deleted successfully'
        ]);
    }

    /**
     * Approve a purchase request
     */
    public function approve($id)
    {
        $request = PurchaseRequest::with('employee')->findOrFail($id);
        $request->status = 'approved';
        $request->approved_at = now();
        $request->save();

        $emailSent = $this->sendStatusEmail($request, 'approved');

        return response()->json([
            'success' => true,
            'message' => 'Purchase request approved',
            'email_sent' => $emailSent,
        ]);
    }

    /**
     * Reject a purchase request
     */
    public function reject($id)
    {
        $request = PurchaseRequest::with('employee')->findOrFail($id);
        $request->status = 'rejected';
        $request->rejected_at = now();
        $request->save();

        $emailSent = $this->sendStatusEmail($request, 'rejected');

        return response()->json([
            'success' => true,
            'message' => 'Purchase request rejected',
            'email_sent' => $emailSent,
        ]);
    }

    /**
     * Send status update email to employee
     */
    private function sendStatusEmail(PurchaseRequest $request, string $status): bool
    {
        try {
            $employeeEmail = $request->employee->email ?? null;
            if ($employeeEmail) {
                Mail::to($employeeEmail)->send(new RequestStatusUpdated(
                    'purchase',
                    $status,
                    $request->employee->name ?? '',
                    [
                        'item_name'   => $request->title ?? $request->item_name ?? '',
                        'amount'      => $request->amount,
                        'description' => $request->description,
                        'priority'    => $request->priority,
                        'category'    => $request->category,
                        'needed_by'   => $request->needed_by,
                        'reason'      => $request->reason ?? '',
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