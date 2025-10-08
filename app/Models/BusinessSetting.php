<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BusinessSetting extends Model
{
    protected $table = "business";

    protected $guarded = ['id'];

    public function owner()
    {
        return $this->belongsTo(BusinessOwner::class, 'owner_id', 'id');
    }

    public function subscriptions()
    {
        return $this->hasMany(PlanSubscription::class, 'business_id', 'id');
    }

    public function currentSubscription()
    {
        return $this->hasOne(PlanSubscription::class, 'business_id', 'id')
            ->where('status', 'active')
            ->orWhere(function($query) {
                $query->where('start_date', '<=', now())
                      ->where('end_date', '>=', now());
            });
    }
}
