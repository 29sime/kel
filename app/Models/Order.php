<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    // This array tells Laravel it's safe to insert these fields from your Next.js frontend
    protected $fillable = [
        'user_id',
        'product_name',
        'price',
        'payment_id',
        'status',
    ];

    /**
     * Get the user that owns the order.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}