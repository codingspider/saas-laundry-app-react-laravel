<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BusinessSetting extends Model
{
    protected $table = "business";

    protected $guarded = ['id'];

    public function owner(): BelongsTo
    {
        return $this->belongsTo(BusinessOwner::class);
    }

    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'business_user')
                    ->withPivot('role')
                    ->withTimestamps();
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
