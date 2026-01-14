<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddFieldsToDayOffRequestsTable extends Migration
{
    public function up()
    {
        Schema::table('day_off_requests', function (Blueprint $table) {
            $table->timestamp('approved_at')->nullable();
            $table->integer('days_count')->nullable();
        });
    }

    public function down()
    {
        Schema::table('day_off_requests', function (Blueprint $table) {
            $table->dropColumn(['approved_at', 'days_count']);
        });
    }
}