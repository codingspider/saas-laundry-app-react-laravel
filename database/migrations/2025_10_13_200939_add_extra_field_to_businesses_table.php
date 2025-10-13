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
        Schema::table('businesses', function (Blueprint $table) {
            $table->string('favicon')->nullable()->after('name');
            $table->string('email')->nullable()->after('name');
            $table->string('address')->nullable()->after('phone');
            $table->string('city')->nullable()->after('address');
            $table->string('state')->nullable()->after('city');
            $table->string('zip_code')->nullable()->after('state');
            $table->string('tax_percent')->nullable()->after('zip_code');
            $table->string('default_thanks_message')->nullable()->after('currency_id');
            $table->string('tax_type')->nullable()->after('tax_number_1');
            $table->string('terms')->nullable();
            $table->string('round_number')->nullable();
            $table->string('service_select_type')->nullable();
            $table->string('default_delivey_days')->nullable()->comment('in 2 days');
            $table->string('mark_auto_delivery')->nullable();
            $table->string('select_salesman')->nullable();
            $table->string('invoice_type')->nullable();
            $table->unsignedBigInteger('country_id')->nullable()->after('zip_code');
            $table->foreign('country_id')
                ->references('id')
                ->on('countries')
                ->onDelete('set null');


        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('businesses', function (Blueprint $table) {
            //
        });
    }
};
