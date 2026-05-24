<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id(); // Auto-incrementing primary key
            $table->string('name'); // Varchar string for product name
            $table->text('description')->nullable(); // Text column that can be left blank
            $table->decimal('price', 8, 2); // Decimal column for currency (e.g., 999999.99)
            $table->integer('stock')->default(0); // Integer column defaulting to 0
            $table->timestamps(); // Automatically creates 'created_at' and 'updated_at' columns
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};