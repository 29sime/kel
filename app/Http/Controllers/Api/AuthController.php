<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    /**
     * Handle user login authentication.
     */
    public function login(Request $request)
    {
        $fields = $request->validate([
            'email' => 'required|string|email',
            'password' => 'required|string'
        ]);

        // 1. Check if the user exists in the database
        $user = User::where('email', $fields['email'])->first();

        // 2. Verify the password matches the hashed password in database
        if (!$user || !Hash::check($fields['password'], $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Sipyat gamay brad log in balik hahhaa' // Invalid credentials message
            ], 401);
        }

        // 3. Generate a fresh Sanctum token
        $token = $user->createToken('pamasoulToken')->plainTextToken;

        // 4. Return user data and role so Next.js can handle redirection
        return response()->json([
            'success' => true,
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role // This is what redirects admins to port 3001
            ]
        ], 200);
    }

    /**
     * Handle user registration.
     */
    public function register(Request $request)
    {
        $fields = $request->validate([
            'name' => 'required|string',
            'email' => 'required|string|email|unique:users,email',
            'password' => 'required|string'
        ]);

        $user = User::create([
            'name' => $fields['name'],
            'email' => $fields['email'],
            'password' => bcrypt($fields['password']),
            'role' => 'user' // Default to normal user
        ]);

        $token = $user->createToken('pamasoulToken')->plainTextToken;

        return response()->json([
            'success' => true,
            'token' => $token,
            'user' => $user
        ], 201);
    }
}