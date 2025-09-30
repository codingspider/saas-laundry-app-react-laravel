<?php

namespace App\Http\Controllers\API;

use App\Models\Plan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use App\Http\Controllers\API\BaseController;


/**
 * @group Plan management
 *
 * APIs for managing Plans
 * 
 */
class PLanController extends BaseController
{
        /**
     * Get Plan List.
     *
     * Retrieve a paginated list of plans with optional search filtering.
     *
     * @authenticated
     * @group Plans
     * @queryParam search string (optional) Search term to filter plans by name. Example: "Basic"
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
            $search = $request->input('search');
            $query = Plan::query();
            if ($search) {
                $query->where('plan_name', 'like', "%{$search}%");
            }
            $plans = $query->paginate(10);
            return $this->sendResponse($plans, 'Plan retrived successfully.');

        } catch (\Exception $e) {
            return $this->sendError('Server Error.'.$e->getMessage());
        }
    }

    /**
     * Get all active plans.
     *
     * Returns a list of all plans with status "active".
     *
     * @authenticated
     * @group Plans
     *
     * @response 200 {
     *   "success": true,
     *   "data": [],
     *   "message": "Plan retrieved successfully."
     * }
     */
    public function getAllPlans(Request $request)
    {
        try {
            $plans = Plan::whereStatus('active')->get();
            return $this->sendResponse($plans, 'Plan retrived successfully.');

        } catch (\Exception $e) {
            return $this->sendError('Server Error.'.$e->getMessage());
        }
    }

    /**
     * Store a new plan.
     *
     * @authenticated
     * @group Plans
     * @bodyParam plan_name string required The name of the plan. Example: "Basic Plan"
     * @bodyParam price number required The price of the plan. Example: 100
     * @bodyParam duration integer required The duration in days. Example: 30
     * @bodyParam billing_cycle string required Billing cycle. Example: "monthly"
     * @bodyParam status string required Status of the plan. Example: "active"
     *
     * @response 200 {
     *   "success": true,
     *   "data": { "plan": {} },
     *   "message": "Plan saved successfully."
     * }
     * @response 422 {
     *   "success": false,
     *   "data": { "plan_name": ["The plan name field is required."] },
     *   "message": "Validation Error."
     * }
     */
    public function store(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'plan_name' => 'required',
                'price' => 'required',
                'duration' => 'required',
                'billing_cycle' => 'required',
                'status' => 'required'
            ]);

            if ($validator->fails()) {
                return $this->sendError('Validation Error.'. $validator->errors());
            }

            $data = $request->all();
            $plan = Plan::create($data);
            return $this->sendResponse(['plan' => $plan], 'Plan saved successfully.');

        } catch (\Exception $e) {
            return $this->sendError('Server Error: ' . $e->getMessage(), 500);
        }
    }

    /**
     * Edit a plan.
     *
     * Retrieve details of a specific plan by ID.
     *
     * @authenticated
     * @group Plans
     * @urlParam id integer required The ID of the plan.
     *
     * @response 200 {
     *   "success": true,
     *   "data": {},
     *   "message": "Plan retrieved successfully."
     * }
     */
    public function edit($id)
    {
        try {
            $plan = Plan::find($id);
            return $this->sendResponse($plan, 'Plan retrived successfully.');

        } catch (\Exception $e) {
            return $this->sendError('Server Error.'.$e->getMessage());
        }
    }

    /**
     * Update an existing plan.
     *
     * @authenticated
     * @group Plans
     * @urlParam id integer required The ID of the plan.
     * @bodyParam plan_name string required The name of the plan.
     * @bodyParam price number required The price of the plan.
     * @bodyParam duration integer required The duration in days.
     * @bodyParam billing_cycle string required Billing cycle. Example: "monthly"
     * @bodyParam status string required Status of the plan. Example: "active"
     *
     * @response 200 {
     *   "success": true,
     *   "data": { "plan": {} },
     *   "message": "Plan saved successfully."
     * }
     * @response 422 {
     *   "success": false,
     *   "data": {},
     *   "message": "Validation Error."
     * }
     */
    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'plan_name' => 'required',
            'price' => 'required',
            'duration' => 'required',
            'billing_cycle' => 'required',
            'status' => 'required'
        ]);

        if ($validator->fails()) {
            return $this->sendError('Validation Error.', $validator->errors(), 422);
        }

        DB::beginTransaction();

        try {
            $planData = $request->except(['id']);
            $plan = Plan::where('id', $request->id)->update($planData);
            DB::commit();
            
            return $this->sendResponse(['plan' => $plan], 'Plan saved successfully.');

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
    public function destroy(Plan $plan)
    {
        try {
            if (!$plan) {
                return $this->sendError('plan not found.', 404);
            }
            $plan->delete();
            return $this->sendResponse([], 'plan deleted successfully.');
        } catch (\Exception $e) {
            return $this->sendError('Server Error: ' . $e->getMessage(), 500);
        }
    }

}
