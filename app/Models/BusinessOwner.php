<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BusinessOwner extends Model
{
    protected $guarded = ['id'];

    public function business()
    {
        return $this->hasOne(BusinessSetting::class, 'owner_id', 'id');
    }

    public function subscription()
    {
        return $this->hasOneThrough(
            PlanSubscription::class,      // Final model
            BusinessSetting::class,       // Intermediate model
            'owner_id',                   // Foreign key on BusinessSetting table
            'business_id',                // Foreign key on PlanSubscription table
            'id',                         // Local key on Owner table
            'id'                          // Local key on BusinessSetting table
        );
    }

    public function currentSubscription()
    {
        return $this->hasOneThrough(
            PlanSubscription::class,
            BusinessSetting::class,
            'owner_id',   // FK on BusinessSetting
            'business_id', // FK on PlanSubscription
            'id',          // Local key on Owner
            'id'           // Local key on BusinessSetting
        )->where('status', 'active');
    }
    
    
}
