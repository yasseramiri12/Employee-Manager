<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('employees', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->string('phone')->nullable();
            $table->string('position')->nullable();
            $table->decimal('salary', 10, 2)->nullable();
            $table->date('hire_date')->nullable();
            $table->string('department')->nullable();
            $table->string('status')->default('active'); // e.g., active, inactive, on leave
            $table->text('notes')->nullable();
            $table->string('profile_picture')->nullable(); // URL or path to the profile picture
            $table->string('address')->nullable(); // Optional address field
            $table->string('city')->nullable(); // Optional city field
            $table->string('username')->unique(); // New field for unique username
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('employees');
    }
};
