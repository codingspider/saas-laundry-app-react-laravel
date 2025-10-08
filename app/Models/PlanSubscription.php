<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PlanSubscription extends Model
{
    protected $guarded = ['id'];

    // Each subscription belongs to a business
    public function business()
    {
        return $this->belongsTo(BusinessSetting::class, 'business_id', 'id');
    }

    // Optional: get owner directly through business
    public function owner()
    {
        return $this->hasOneThrough(
            BusinessOwner::class,
            BusinessSetting::class,
            'id',          // Foreign key on BusinessSetting
            'id',          // Foreign key on BusinessOwner (primary key)
            'business_id', // Local key on PlanSubscription
            'owner_id'     // Local key on BusinessSetting
        );
    }
}
