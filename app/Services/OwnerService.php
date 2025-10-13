<?php

namespace App\Services;

use App\Models\Plan;
use App\Models\User;
use App\Models\Currency;
use App\Models\BusinessOwner;
use App\Traits\BusinessTrait;
use Illuminate\Support\Facades\Hash;

class OwnerService
{
    use BusinessTrait;
    
    public function getAll()
    {
        return User::with('business')->whereNotIn('role', ['superadmin', 'admin'])->paginate(10);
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
            'status'   => $data['status'],
        ]);

        $business = $this->businessCreate($user, $data);
        $subscribe = $this->planSubscription($business, $data);

        return $user;
    }


    public function update(User $user, array $data)
    {
        $user->name = $data['first_name'] . ' ' . $data['last_name'];
        $user->email = $data['email'];
        $user->status = $data['status'];
        if (!empty($data['password'])) {
            $user->password = Hash::make($data['password']);
        }
        $user->save();
        
        $business = $user->business;
        if($business){
            $business->name = $data['business_name'];
            $business->phone = $data['phone'];
            $business->currency_id = $data['currency_id'];
            $business->save();
        }

        return $user;
    }

    public function delete(User $user)
    {
        return $user->delete();
    }
    
    public function getPlan()
    {
        $plans = Plan::whereStatus('active')->get();
        return $plans;
    }
    
    public function getCurrency()
    {
        $cur = Currency::all();
        return $cur;
    }
}
