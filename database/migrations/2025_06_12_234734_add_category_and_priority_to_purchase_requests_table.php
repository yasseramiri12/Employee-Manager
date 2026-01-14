<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
{
    Schema::table('purchase_requests', function (Blueprint $table) {
        $table->string('category')->nullable();
        $table->enum('priority', ['low', 'medium', 'high'])->default('medium');
    });
}

public function down()
{
    Schema::table('purchase_requests', function (Blueprint $table) {
        $table->dropColumn(['category', 'priority']);
    });
}

};
