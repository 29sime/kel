<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;

class ProductController extends Controller
{
    // SHOW ALL PRODUCTS
    public function index()
    {
        return Product::all();
    }

    // UPDATE PRODUCT
    public function update(Request $request, $id)
    {
        $product = Product::findOrFail($id);

        $product->update([
            'name' => $request->name,
            'price' => $request->price,
            'available' => $request->available,
        ]);

        return response()->json([
            'message' => 'Product updated successfully'
        ]);
    }
}