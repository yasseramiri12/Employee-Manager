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
            // Add type column after reason column
            $table->string('type')->default('vacation')->after('reason');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('day_off_requests', function (Blueprint $table) {
            $table->dropColumn('type');
        });
    }
};