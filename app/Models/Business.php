<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Business extends Model
{
    protected $guarded = ['id'];
    
    // Business belongs to a User (owner)
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    // Business has many branches
    public function branches(): HasMany
    {
        return $this->hasMany(Branch::class);
    }
}
