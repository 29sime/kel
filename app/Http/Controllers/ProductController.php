<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index()
{
    return Product::all();
}

public function update(Request $request, $id)
{
    $product = Product::findOrFail($id);

    $product->update($request->all());

    return response()->json([
        'message' => 'Product updated'
    ]);
}

}