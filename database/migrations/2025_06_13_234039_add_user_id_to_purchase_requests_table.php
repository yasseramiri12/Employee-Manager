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
        Schema::table('purchase_requests', function (Blueprint $table) {
            // Check if column doesn't already exist before adding
            if (!Schema::hasColumn('purchase_requests', 'user_id')) {
                $table->unsignedBigInteger('user_id')->after('id')->default(1);
                
                // Add foreign key constraint if needed
                // $table->foreign('user_id')->references('id')->on('users');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('purchase_requests', function (Blueprint $table) {
            if (Schema::hasColumn('purchase_requests', 'user_id')) {
                // Drop foreign key first if it exists
                // $table->dropForeign(['user_id']);
                $table->dropColumn('user_id');
            }
        });
    }
};