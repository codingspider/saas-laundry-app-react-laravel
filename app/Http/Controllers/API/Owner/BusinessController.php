<?php

namespace App\Http\Controllers\API\Owner;

use App\Models\Country;
use App\Models\Currency;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\Controller;
use App\Http\Controllers\API\BaseController;

class BusinessController extends BaseController
{
    /**
     * Get Business data.
     * @param  \Illuminate\Http\Request  $request
     * @response 200 {
     *   "success": true,
     *   "data": [],
     *   "message": "Business retrieved successfully."
     * }
     */
    public function index(Request $request)
    {
        try {
            $user = auth()->user();
            if (!$user) {
                return $this->sendError('User not found.');
            }

            $business = $user->business;
            return $this->sendResponse($business, 'Business retrived successfully.');

        } catch (\Exception $e) {
            return $this->sendError('Server Error.'.$e->getMessage());
        }
    }

    public function getAllCurrencies()
    {
        $cur = Currency::all();
        return $cur;
    }
    
    public function getAllCountries()
    {
        $cur = Country::all();
        return $cur;
    }

    public function saveBusinessSetting(Request $request)
    {
        $user = auth()->user();
        if (!$user) {
            return $this->sendError('User not found.');
        }

        $business = $user->business;
        if (!$business) {
            return $this->sendError('Business not found.');
        }

        $request->validate([
            'name' => 'required|string|max:100',
            'email' => 'required|email|max:100',
            'phone' => 'required|string|max:20',
            'address' => 'required|string|max:255',
            'city' => 'required|string|max:100',
            'state' => 'nullable|string|max:100',
            'zip_code' => 'nullable|string|max:20',
            'country_id' => 'required|integer',
            'currency_id' => 'required|integer',
            'invoice_type' => 'required|string|max:50',
            'service_select_type' => 'required|string|max:50',
            'terms' => 'required|string',
            'default_thanks_message' => 'nullable|string|max:255',
            'tax_percent' => 'nullable|numeric',
            'tax_number_1' => 'nullable|string|max:100',
            'tax_type' => 'nullable|string|max:50',
            'default_profit_percent' => 'nullable|numeric',
            'default_sales_discount' => 'nullable|numeric',
            'round_number' => 'nullable',
            'default_delivey_days' => 'nullable|integer',
            'mark_auto_delivery' => 'nullable',
            'select_salesman' => 'nullable',
            'logo' => 'nullable|image|mimes:jpg,jpeg,png,svg|max:2048',
            'favicon' => 'nullable|image|mimes:jpg,jpeg,png,ico|max:1024',
        ]);

        DB::beginTransaction();

        try {
            // Handle logo upload
            if ($request->hasFile('logo')) {
                $logoPath = $request->file('logo')->store('uploads/business/logo', 'public');
                $business->logo = $logoPath;
            }

            // Handle favicon upload
            if ($request->hasFile('favicon')) {
                $faviconPath = $request->file('favicon')->store('uploads/business/favicon', 'public');
                $business->favicon = $faviconPath;
            }

            // Update fields
            $business->fill([
                'user_id' => $user->id,
                'currency_id' => $request->currency_id,
                'default_thanks_message' => $request->default_thanks_message,
                'name' => $request->name,
                'email' => $request->email,
                'phone' => $request->phone,
                'address' => $request->address,
                'city' => $request->city,
                'state' => $request->state,
                'zip_code' => $request->zip_code,
                'country_id' => $request->country_id,
                'tax_percent' => $request->tax_percent,
                'start_date' => $request->start_date,
                'tax_number_1' => $request->tax_number_1,
                'tax_type' => $request->tax_type,
                'default_profit_percent' => $request->default_profit_percent,
                'default_sales_discount' => $request->default_sales_discount,
                'terms' => $request->terms,
                'round_number' => $request->round_number,
                'service_select_type' => $request->service_select_type,
                'default_delivey_days' => $request->default_delivey_days,
                'in_2_days' => $request->in_2_days,
                'mark_auto_delivery' => $request->mark_auto_delivery,
                'select_salesman' => $request->select_salesman,
                'invoice_type' => $request->invoice_type,
            ]);

            $business->save();

            DB::commit();

            return $this->sendResponse($business, 'Business settings updated successfully.');
        } catch (\Exception $e) {
            DB::rollBack();
            return $this->sendError('Server Error: ' . $e->getMessage());
        }
    }
}
