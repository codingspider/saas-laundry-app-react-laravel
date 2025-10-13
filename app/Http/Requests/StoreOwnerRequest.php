<?php

namespace App\Http\Requests;

use Illuminate\Support\Facades\Auth;
use Illuminate\Foundation\Http\FormRequest;

class StoreOwnerRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return Auth::check();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'first_name' => 'required',
            'last_name' => 'required',
            'business_name' => 'required',
            'currency_id' => 'required',
            'email' => 'required',
            'phone' => 'required',
            'password' => 'required',
            'plan_id' => 'required',
            'status' => 'required'
        ];
    }

    public function messages(): array
    {
        return [
            'first_name.required' => 'First name is required.',
            'last_name.required' => 'Last name is required.',
            'business_name.required' => 'Business name is required.',
            'currency_id.required' => 'Currency is required.',
            'email.required' => 'Email is required.',
            'phone.required' => 'Phone is required.',
            'password.required' => 'Password is required.',
            'plan_id.required' => 'Plan is required.',
            'status.required' => 'Status is required.',
        ];
    }
}
