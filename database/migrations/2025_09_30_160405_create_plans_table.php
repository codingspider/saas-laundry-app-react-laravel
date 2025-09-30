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
        Schema::create('plans', function (Blueprint $table) {
            $table->id();
            $table->string('plan_name');
            $table->decimal('price', 10, 2)->default(0);
            $table->integer('duration')->default(30)->comment('in days');
            $table->enum('billing_cycle', ['monthly', 'yearly'])->default('monthly');
            
            // Limits
            $table->integer('number_of_orders')->default(100);
            $table->integer('number_of_customers')->default(100);
            $table->integer('number_of_staff_user')->default(2);
            $table->integer('number_of_business_location')->default(2);

            // Feature toggles
            $table->boolean('pickup_delivery_enabled')->default(true);
            $table->boolean('sms_notification_enabled')->default(false);
            $table->boolean('email_notification_enabled')->default(true);
            $table->boolean('multi_branch_enabled')->default(false);
            $table->boolean('inventory_module_enabled')->default(false);
            $table->boolean('reporting_enabled')->default(true);

            // SaaS controls
            $table->integer('trial_days')->default(7);
            $table->enum('support_level', ['basic', 'priority', 'premium'])->default('basic');
            $table->enum('status', ['active', 'inactive'])->default('active');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('plans');
    }
};
