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
        Schema::table('day_off_requests', function (Blueprint $table) {
            // Add employee_id column if it doesn't exist
            if (!Schema::hasColumn('day_off_requests', 'employee_id')) {
                $table->unsignedBigInteger('employee_id')->nullable()->after('id');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('day_off_requests', function (Blueprint $table) {
            // Drop the column if it exists
            if (Schema::hasColumn('day_off_requests', 'employee_id')) {
                $table->dropColumn('employee_id');
            }
        });
    }
};