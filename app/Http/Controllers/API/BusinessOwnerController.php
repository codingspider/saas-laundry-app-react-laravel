<?php

namespace App\Http\Controllers\API;

use App\Models\Plan;
use App\Models\User;
use Illuminate\Http\Request;
use App\Mail\OwnerCreateMail;
use App\Models\BusinessOwner;
use App\Traits\BusinessTrait;
use App\Services\OwnerService;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use App\Http\Requests\StoreOwnerRequest;
use App\Http\Requests\UpdateOwnerRequest;
use Illuminate\Support\Facades\Validator;
use App\Http\Controllers\API\BaseController;

class BusinessOwnerController extends BaseController
{
    use BusinessTrait;
    protected OwnerService $service;

    public function __construct(OwnerService $service)
    {
        $this->service = $service;
    }
    /**
     * Get Plan List.
     *
     * Retrieve a paginated list of owner with optional search filtering.
     *
     * @authenticated
     * @group owner
     * @queryParam search string (optional) Search term to filter owner by name. Example: "Basic"
     *
     * @response 200 {
     *   "success": true,
     *   "data": [],
     *   "message": "Plan retrieved successfully."
     * }
     */
    public function index(Request $request)
    {
        try {
            $owners = $this->service->getAll();
            return $this->sendResponse($owners, 'Owner retrived successfully.');

        } catch (\Exception $e) {
            return $this->sendError('Server Error.'.$e->getMessage());
        }
    }

    /**
     * Get all active onwer.
     *
     * Returns a list of all onwer with status "active".
     *
     * @authenticated
     * @group onwer
     *
     * @response 200 {
     *   "success": true,
     *   "data": [],
     *   "message": "Owner retrieved successfully."
     * }
     */
    public function getAllPlans(Request $request)
    {
        try {
            $plans = $this->service->getPlan();
            return $this->sendResponse($plans, 'Plan retrived successfully.');

        } catch (\Exception $e) {
            return $this->sendError('Server Error.'.$e->getMessage());
        }
    }
    
    public function getAllCurrencies(Request $request)
    {
        try {
            $plans = $this->service->getCurrency();
            return $this->sendResponse($plans, 'Currency retrived successfully.');

        } catch (\Exception $e) {
            return $this->sendError('Server Error.'.$e->getMessage());
        }
    }

    /**
     * Store a new owner.
     *
     * @authenticated
     * @group owners
     * @bodyParam owner_name string required The name of the owner. Example: "Basic owner"
     * @bodyParam price number required The price of the owner. Example: 100
     * @bodyParam duration integer required The duration in days. Example: 30
     * @bodyParam billing_cycle string required Billing cycle. Example: "monthly"
     * @bodyParam status string required Status of the owner. Example: "active"
     *
     * @response 200 {
     *   "success": true,
     *   "data": { "owner": {} },
     *   "message": "owner saved successfully."
     * }
     * @response 422 {
     *   "success": false,
     *   "data": { "owner_name": ["The owner name field is required."] },
     *   "message": "Validation Error."
     * }
     */
    public function store(StoreOwnerRequest $request)
    {
        DB::beginTransaction();
        try {
            $owner = $this->service->create($request->validated());

            if($request->send_email_notification == 1){
                $password = $request->password;
                $loginUrl = url('login');

                $data = [
                    'owner' => $owner,
                    'password' => $password,
                    'loginUrl' => $loginUrl
                ];
      
                Mail::to($owner->email)->queue(new OwnerCreateMail($data));
            }
            
            if($request->send_whatsapp_message == 1){
                $message = "Dear {$owner->first_name} {$owner->last_name},\n\n"
                . "Your account has been successfully registered in our system.\n"
                . "You can log in using the following credentials:\n"
                . "Email: {$owner->email}\n"
                . "Password: {$request->password}\n\n"
                . "Thank you for your business!";

                sendWhatsappMessage($owner->phone, $message);
            }
            
            DB::commit();
            return $this->sendResponse(['owner' => $owner], 'Owner saved successfully.', 500);

        } catch (\Exception $e) {
            return $this->sendError('Server Error: ' . $e->getMessage(), 500);
        }
    }

    /**
     * Edit a owner.
     *
     * Retrieve details of a specific owner by ID.
     *
     * @authenticated
     * @group owners
     * @urlParam id integer required The ID of the owner.
     *
     * @response 200 {
     *   "success": true,
     *   "data": {},
     *   "message": "owner retrieved successfully."
     * }
     */
    public function edit($id)
    {
        try {
            $user = User::with('business')->find($id);

            if ($user) {
                $nameParts = explode(' ', $user->name, 2);
                $user->first_name = $nameParts[0] ?? '';
                $user->last_name = $nameParts[1] ?? '';
            }

            return $this->sendResponse($user, 'Owner retrieved successfully.');


        } catch (\Exception $e) {
            return $this->sendError('Server Error.'.$e->getMessage());
        }
    }

    /**
     * Update an existing owner.
     *
     * @authenticated
     * @group owners
     * @urlParam id integer required The ID of the owner.
     * @bodyParam owner_name string required The name of the owner.
     * @bodyParam price number required The price of the owner.
     * @bodyParam duration integer required The duration in days.
     * @bodyParam billing_cycle string required Billing cycle. Example: "monthly"
     * @bodyParam status string required Status of the owner. Example: "active"
     *
     * @response 200 {
     *   "success": true,
     *   "data": { "owner": {} },
     *   "message": "owner saved successfully."
     * }
     * @response 422 {
     *   "success": false,
     *   "data": {},
     *   "message": "Validation Error."
     * }
     */
    public function update(UpdateOwnerRequest $request, $id)
    {
        DB::beginTransaction();

        try {
            // Find the existing owner
            $user = User::findOrFail($id);
            $updatedUser = $this->service->update($user, $request->validated());
            DB::commit();

            return $this->sendResponse(['user' => $updatedUser], 'Owner updated successfully.');
        } catch (\Exception $e) {
            DB::rollBack();
            return $this->sendError('Server Error: ' . $e->getMessage(), 500);
        }
    }

    /**
     * Delete a plan.
     *
     * @authenticated
     * @group Plans
     * @urlParam plan integer required The ID of the plan.
     *
     * @response 200 {
     *   "success": true,
     *   "data": [],
     *   "message": "Plan deleted successfully."
     * }
     * @response 404 {
     *   "success": false,
     *   "data": [],
     *   "message": "plan not found."
     * }
     */
    public function destroy(User $user)
    {
        try {
            $this->service->delete($user);
            return $this->sendResponse([], 'Owner deleted successfully.');
        } catch (\Exception $e) {
            return $this->sendError('Server Error: ' . $e->getMessage(), 500);
        }
    }
}
