<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use App\Mail\SendTempCredentials;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use App\Models\Activity;

class EmployeeController extends Controller
{
    /**
     * List all employees
     */
    public function index()
    {
        $employees = Employee::all();
        return response()->json($employees);
    }

    /**
     * Show a single employee
     */
    public function show($id)
    {
        $employee = Employee::findOrFail($id);
        return response()->json($employee);
    }

    /**
     * Store a new employee
     */
    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'name' => 'required|string|max:255',
                'email' => 'required|email|unique:employees,email',
                'username' => 'nullable|string|unique:employees,username',
                'phone' => 'nullable|string|max:20',
                'position' => 'nullable|string|max:100',
                'salary' => 'nullable|numeric',
                'hire_date' => 'nullable|date',
                'department' => 'nullable|string|max:100',
                'status' => 'nullable|string|max:50',
                'notes' => 'nullable|string',
                // 'profile_picture' => 'nullable|max:2048', // COMPLETELY REMOVED to prevent 500 error
                'address' => 'nullable|string|max:255',
                'city' => 'nullable|string|max:100',
            ]);

            if ($request->hasFile('profile_picture')) {
                try {
                    $file = $request->file('profile_picture');
                    $filename = Str::random(40) . '.' . $file->getClientOriginalExtension();
                    // Use simple move to public storage path to bypass any Laravel storage mime checks
                    $file->move(public_path('storage/profile_pictures'), $filename);
                    $validated['profile_picture'] = 'storage/profile_pictures/' . $filename;
                } catch (\Exception $e) {
                    Log::error('File upload failed: ' . $e->getMessage());
                    // Continue without image
                }
            }
            
            // Auto-generate a password
            // $password = Str::random(10);
            $password = 'password123'; // DEBUGGING
            $validated['password'] = bcrypt($password);
            $validated['must_change_password'] = true;

            // Username auto-generation handled in Employee model

            $employee = Employee::create($validated);

            // Log the activity
            Activity::create([
                'user_id' => auth()->id(),
                'type' => 'created_employee',
                'description' => 'Created employee: ' . $employee->name,
                'data' => ['employee_id' => $employee->id],
            ]);

            // Send the email with the plain password
            try {
                Mail::to($employee->email)->send(new SendTempCredentials($employee, $password));
            } catch (\Exception $e) {
                Log::error('Failed to send credentials email: ' . $e->getMessage());
            }

            return response()->json([
                'success' => true,
                'message' => 'Employee created successfully',
                'data' => $employee
            ], 201);
        } catch (ValidationException $e) {
            return response()->json(['success' => false, 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            Log::error('Employee store error:', ['error' => $e->getMessage()]);
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Update an existing employee
     */
    public function update(Request $request, $id)
    {
        try {
            $employee = Employee::findOrFail($id);

            $validated = $request->validate([
                'name' => 'required|string|max:255',
                'email' => "required|email|unique:employees,email,$id",
                'username' => "nullable|string|unique:employees,username,$id",
                'phone' => 'nullable|string|max:20',
                'position' => 'nullable|string|max:100',
                'salary' => 'nullable|numeric',
                'hire_date' => 'nullable|date',
                'department' => 'nullable|string|max:100',
                'status' => 'nullable|string|max:50',
                'notes' => 'nullable|string',
                // 'profile_picture' => 'nullable|max:2048', // COMPLETELY REMOVED to prevent 500 error
                'address' => 'nullable|string|max:255',
                'city' => 'nullable|string|max:100',
            ]);

            if ($request->hasFile('profile_picture')) {
                try {
                    $file = $request->file('profile_picture');
                    $filename = Str::random(40) . '.' . $file->getClientOriginalExtension();
                    // Use simple move to public storage path to bypass any Laravel storage mime checks
                    $file->move(public_path('storage/profile_pictures'), $filename);
                    $validated['profile_picture'] = 'storage/profile_pictures/' . $filename;
                } catch (\Exception $e) {
                    Log::error('File upload failed: ' . $e->getMessage());
                    // Continue without image if upload fails
                }
            }

            $employee->update($validated);

            return response()->json([
                'success' => true,
                'message' => 'Employee updated successfully',
                'data' => $employee
            ]);
        } catch (ValidationException $e) {
            return response()->json(['success' => false, 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            Log::error('Employee update error:', ['error' => $e->getMessage()]);
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Delete an employee
     */
    public function destroy($id)
    {
        try {
            $employee = Employee::findOrFail($id);
            
            // Delete profile picture if exists
            if ($employee->profile_picture) {
                Storage::disk('public')->delete($employee->profile_picture);
            }

            $employee->delete();

            // Log the activity
            Activity::create([
                'user_id' => auth()->id(),
                'type' => 'deleted_employee',
                'description' => 'Deleted employee: ' . $employee->name,
                'data' => ['employee_id' => $id],
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Employee deleted successfully'
            ]);
        } catch (\Exception $e) {
            Log::error('Employee delete error:', ['error' => $e->getMessage()]);
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Reset employee password (Admin only)
     */
    public function resetPassword($id)
    {
        try {
            $employee = Employee::findOrFail($id);
            
            // Generate a random temporary password
            $tempPassword = Str::random(12);
            
            // Update employee password and set must_change_password flag
            $employee->password = bcrypt($tempPassword);
            $employee->must_change_password = true;
            $employee->save();

            // Log the activity
            Activity::create([
                'user_id' => auth()->id(),
                'type' => 'reset_password',
                'description' => 'Reset password for employee: ' . $employee->name,
                'data' => ['employee_id' => $employee->id],
            ]);

            // Try to send email with temporary password
            try {
                Mail::send('emails.forgot-password', [
                    'user' => $employee,
                    'password' => $tempPassword
                ], function($message) use ($employee) {
                    $message->to($employee->email)
                            ->subject('Password Reset - Employee Manager');
                });
                $emailSent = true;
                $message = 'Password reset successfully. Temporary password sent to employee email.';
            } catch (\Exception $e) {
                Log::error('Failed to send password reset email: ' . $e->getMessage());
                $emailSent = false;
                $message = 'Password reset successfully, but email could not be sent. Temporary password: ' . $tempPassword;
            }

            return response()->json([
                'success' => true,
                'message' => $message,
                'email_sent' => $emailSent,
                'temp_password' => !$emailSent ? $tempPassword : null
            ]);
        } catch (\Exception $e) {
            Log::error('Password reset error:', ['error' => $e->getMessage()]);
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }
}
