<?php

namespace App\Traits;

use Carbon\Carbon;
use App\Models\Plan;
use App\Models\Business;
use App\Models\PlanSubscription;
use Illuminate\Support\Facades\Hash;

trait BusinessTrait
{

    /**
     * Create a new business setting record.
     */
    public function businessCreate($owner, array $data)
    {
        return Business::create([
            'user_id'       => $owner->id,
            'name'          => $data['business_name'],
            'currency_id'   => $data['currency_id'],
            'tax_number_1'  => $data['tax_number_1'] ?? "",
            'phone'         => $data['phone'] ?? "",
        ]);
    }

    /**
     * Subscribe the business to a plan.
     */
    public function planSubscription($business, array $data)
    {
        $plan = Plan::findOrFail($data['plan_id']);
        $start_date = Carbon::today();

        $end_date = match ($plan->billing_cycle) {
            'days'   => $start_date->copy()->addDays($plan->duration),
            'months' => $start_date->copy()->addMonths($plan->duration),
            'years'  => $start_date->copy()->addYears($plan->duration),
            default  => $start_date->copy()->addMonth(),
        };

        return PlanSubscription::create([
            'business_id' => $business->id,
            'plan_id'     => $plan->id,
            'start_date'  => $start_date,
            'end_date'    => $end_date,
            'status'      => 'active',
        ]);
    }
}
