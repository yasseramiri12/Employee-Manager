<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::table('purchase_requests', function (Blueprint $table) {
            if (!Schema::hasColumn('purchase_requests', 'title')) {
                $table->string('title')->nullable();
            }
            if (!Schema::hasColumn('purchase_requests', 'description')) {
                $table->text('description')->nullable();
            }
            if (!Schema::hasColumn('purchase_requests', 'amount')) {
                $table->decimal('amount', 10, 2)->nullable();
            }
            if (!Schema::hasColumn('purchase_requests', 'needed_by')) {
                $table->date('needed_by')->nullable();
            }
        });
    }

public function down()
{
    Schema::table('purchase_requests', function (Blueprint $table) {
        $table->dropColumn(['title', 'description', 'amount', 'needed_by']);
    });
}

};
