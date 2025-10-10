<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Branch extends Model
{
    protected $guarded = ['id'];
    
    // Branch belongs to a Business
    public function business(): BelongsTo
    {
        return $this->belongsTo(Business::class);
    }

    // Branch has many Users (staff/managers)
    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'branch_user')
                    ->withPivot('role')
                    ->withTimestamps();
    }
}
