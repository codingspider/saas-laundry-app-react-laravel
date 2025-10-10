<?php

namespace App\Traits;

use App\Models\BusinessOwner;
use App\Models\BusinessSetting;
use App\Models\Plan;
use App\Models\PlanSubscription;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

trait BusinessTrait
{
    /**
     * Create a new business owner record.
     */
    public function ownerCreate($user, array $data)
    {
        $business = $owner->businesses()->create([
            'user_id' => $user->id,
            'name' => 'TechZone Ltd.',
            'industry' => 'IT Services',
        ]);
    }

    /**
     * Create a new business setting record.
     */
    public function businessCreate($owner, array $data)
    {
        return BusinessSetting::create([
            'owner_id'      => $owner->id,
            'business_name' => $data['business_name'],
            'email'         => $data['email'],
            'phone'         => $data['phone'] ?? null,
            'address'       => $data['address'] ?? null,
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
