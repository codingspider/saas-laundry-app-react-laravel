<?php

namespace App\Services;

use App\Models\Plan;
use App\Models\User;
use App\Models\BusinessOwner;
use App\Traits\BusinessTrait;
use Illuminate\Support\Facades\Hash;

class OwnerService
{
    use BusinessTrait;
    
    public function getAll()
    {
        return BusinessOwner::with('business')->latest()->paginate(10);
    }

    public function find($id)
    {
        return BusinessOwner::findOrFail($id);
    }

    public function create(array $data)
    {
        $name = $data['first_name'] . ' ' . $data['last_name'];
        $email = $data['email'];
        $pass = Hash::make($data['password']);
        $role = 'owner';

        $user = User::create([
            'name'     => $name,
            'email'    => $email,
            'role'     => $role,
            'password' => $pass,
        ]);

        $owner = $this->ownerCreate($user, $data);
        $business = $this->businessCreate($owner, $data);
        $subscribe = $this->planSubscription($business, $data);

        return $owner;
    }


    public function update(BusinessOwner $owner, array $data)
    {
        $owner->update($data);
        $business = $owner->business;
        if($business){
            $business->business_name = $data['business_name'];
            $business->email = $data['email'];
            $business->phone = $data['phone'];
            $business->address = $data['address'];
            $business->is_active = $data['is_active'] == 'active' ? 1 : 0;
            $business->save();
        }

        return $owner;
    }

    public function delete(BusinessOwner $owner)
    {
        return $owner->delete();
    }
    
    public function getPlan()
    {
        $plans = Plan::whereStatus('active')->get();
        return $plans;
    }
}
