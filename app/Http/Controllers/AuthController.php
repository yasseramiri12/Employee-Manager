<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Employee;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function login(Request $request): JsonResponse
    {
        try {
            $validated = $request->validate([
                'username' => 'required|string',
                'password' => 'required|string'
            ]);
            $user = User::where('username', $validated['username'])->first();

            if ($user && Hash::check($validated['password'], $user->password)) {
                $token = $user->createToken('auth_token')->plainTextToken;
                return response()->json([
                    'user' => $user,
                    'token' => $token,
                ]);
            }

            $employee = Employee::where('username', $validated['username'])->first();

            if (!$employee || !Hash::check($validated['password'], $employee->password)) {
                return response()->json([
                    'message' => 'Invalid credentials'
                ], 401);
            }

            $token = $employee->createToken('auth_token')->plainTextToken;
            return response()->json([
                'user' => $employee,
                'token' => $token,
            ]);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            Log::error('Login error: ' . $e->getMessage());
            return response()->json([
                'message' => 'An error occurred during login'
            ], 500);
        }
    }

    public function changePassword(Request $request): JsonResponse
{
    try {
        $validated = $request->validate([
            'id' => 'required|exists:employees,id',
            'password' => 'required|string|min:6|confirmed',
            'password_confirmation' => 'required'
        ]);

        $employee = Employee::find($validated['id']);

        $employee->password = Hash::make($validated['password']);
        $employee->must_change_password = false;
        $employee->save();

        return response()->json([
            'message' => 'Password changed successfully'
        ]);
    } catch (ValidationException $e) {
        return response()->json([
            'message' => 'Validation failed',
            'errors' => $e->errors()
        ], 422);
    }
}


    public function forgotPassword(Request $request): JsonResponse
{
    try {
        $validated = $request->validate([
            'username' => 'required|string|exists:employees,username'
        ]);

        Log::info('Forgot password triggered for: ' . $validated['username']);

        $employee = Employee::where('username', $validated['username'])->first();

        if (!$employee) {
            Log::warning('Employee not found!');
            return response()->json(['message' => 'Employee not found'], 404);
        }

        $newPassword = Str::random(10);
        $employee->password = Hash::make($newPassword);
        $employee->must_change_password = true;
        $employee->save();

        try {
            Mail::send('emails.forgot-password', [
    'user' => $employee,
    'password' => $newPassword
], function($message) use ($employee) {
    $message->to($employee->email)
            ->subject('Password Reset Request');
});


            Log::info('Password reset email sent to: ' . $employee->email);
        } catch (\Exception $e) {
            Log::error('Failed to send password reset email: ' . $e->getMessage());
        }

        return response()->json([
            'message' => 'If a matching account was found, we have sent a new password to the email address on file.'
        ]);
    } catch (ValidationException $e) {
        return response()->json([
            'message' => 'Validation failed',
            'errors' => $e->errors()
        ], 422);
    }
}

}