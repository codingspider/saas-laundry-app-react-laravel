<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateOwnerRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'first_name'     => 'required|string|max:100',
            'last_name'      => 'required|string|max:100',
            'email'          => 'required',
            'phone'          => 'nullable|string|max:20',
            'business_name'  => 'required|string|max:150',
            'address'        => 'nullable|string|max:255',
            'is_active'      => 'nullable',
        ];
    }
}
