<?php

namespace App\Http\Controllers;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;
use App\Mail\SendTempCredentials;
use Illuminate\Support\Facades\Mail;
use App\Models\User;

use Illuminate\Http\Request;

class UserController extends Controller
{
public function store(Request $request)
{
    $request->validate([
        'name' => 'required|string',
        'email' => 'required|email|unique:users,email',
    ]);

    $tempPassword = Str::random(10); // temporary password

    $user = User::create([
        'name' => $request->name,
        'email' => $request->email,
        'password' => Hash::make($tempPassword),
        'must_change_password' => true
    ]);

    Mail::to($user->email)->send(new SendTempCredentials($user, $tempPassword));

    return response()->json(['message' => 'Employee added & email sent']);
}}
