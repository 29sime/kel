<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;

class OrderController extends Controller
{
    // 1. Save a new checkout from the Next.js frontend
    public function store(Request $request)
    {
        $request->validate([
            'product_name' => 'required|string',
            'price' => 'required|numeric',
        ]);

        $order = Order::create([
            'user_id' => $request->user()->id, // Automatically links the authenticated user's ID
            'product_name' => $request->product_name,
            'price' => $request->price,
            'payment_id' => $request->payment_id,
            'status' => $request->status ?? 'paid',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Order recorded successfully!',
            'order' => $order
        ], 201);
    }

    // 2. Fetch all orders for your Admin Dashboard
    public function index(Request $request)
    {
        // Simple role check: ensure the logged-in user is an admin
        if ($request->user()->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized access.'], 403);
        }

        // Get all orders alongside the name and email of the customer who bought them
        $orders = Order::with('user')->latest()->get();

        return response()->json([
            'success' => true,
            'orders' => $orders
        ]);
    }
}