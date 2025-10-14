import { createBrowserRouter } from "react-router-dom";

import Login from "./components/auth/Login";
import Welcome from "./components/pages/Welcome";
import Unauthorized from "./components/auth/Unauthorized";
import Forgot from "./components/auth/Forgot";
import ResetPassword from "./components/auth/ResetPassword";
import Dashboard from "./components/superadmin/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "./components/layouts/MainLayout";
import ErrorPage from "./components/pages/ErrorPage";
import MasterSetting from "./components/superadmin/MasterSetting";
import SaveOrder from "./components/order/SaveOrder";
import UserList from "./components/user/UserList";
import UserCreate from "./components/user/UserCreate";
import UserEdit from "./components/user/UserEdit";
import PlanList from "./components/plan/PlanList";
import PlanCreate from "./components/plan/PlanCreate";
import PlanEdit from "./components/plan/PlanEdit";
import OwnerList from "./components/owner/List";
import OwnerCreate from "./components/owner/Create";
import OwnerEdit from "./components/owner/Edit";
import BusinessSetting from "./components/business/Setting";

// ✅ Public Routes
export const ROOT = "/";
export const LOGIN = "/login";
export const FORGOT = "/forgot/password";
export const RESET_PASSWORD = "/reset/password/:reset_token";
export const UNAUTHORIZED = "/unauthorized";

// ✅ Role-based base paths
export const SUPER_ADMIN_BASE = "/super/admin";
export const ADMIN_BASE = "/admin";
export const USER_BASE = "/user";
export const STAFF_BASE = "/staff";
export const OWNER_BASE = "/owner";
export const DASHBOARD = "dashboard";

export const MASTER_SETTING = `${SUPER_ADMIN_BASE}/settings`;
export const DASHBOARD_PATH = `${SUPER_ADMIN_BASE}/dashboard`;
export const OWNER_DASHBOARD_PATH = `${OWNER_BASE}/dashboard`;
export const OWNER_BUSINESS_SETTING_PATH = `${OWNER_BASE}/business/settings`;


export const SAVE_ORDER = `${SUPER_ADMIN_BASE}/save/order`;

export const USER_LIST = "user/list";
export const USER_ADD = "user/create";
export const USER_EDIT = "user/edit/:id";

export const PLAN_LIST = "plan/list";
export const PLAN_ADD = "plan/create";
export const PLAN_EDIT = "plan/edit/:id";

export const OWNER_LIST = "owner/list";
export const OWNER_ADD = "owner/create";
export const OWNER_EDIT = "owner/edit/:id";

export const USER_LIST_PATH = `${SUPER_ADMIN_BASE}/user/list`;
export const USER_ADD_PATH = `${SUPER_ADMIN_BASE}/user/create`;
export const USER_EDIT_PATH = (id) => `${SUPER_ADMIN_BASE}/user/edit/${id}`;

export const PLAN_LIST_PATH = `${SUPER_ADMIN_BASE}/plan/list`;
export const PLAN_ADD_PATH = `${SUPER_ADMIN_BASE}/plan/create`;
export const PLAN_EDIT_PATH = (id) => `${SUPER_ADMIN_BASE}/plan/edit/${id}`;

export const OWNER_LIST_PATH = `${SUPER_ADMIN_BASE}/owner/list`;
export const OWNER_ADD_PATH = `${SUPER_ADMIN_BASE}/owner/create`;
export const OWNER_EDIT_PATH = (id) => `${SUPER_ADMIN_BASE}/owner/edit/${id}`;

const router = createBrowserRouter([
    {
        path: LOGIN,
        element: <Login />,
    },
    {
        path: ROOT,
        element: <Welcome />,
    },
    {
        path: UNAUTHORIZED,
        element: <Unauthorized />,
    },
    {
        path: FORGOT,
        element: <Forgot />,
    },
    {
        path: RESET_PASSWORD,
        element: <ResetPassword />,
    },

    // 🔐 SUPER ADMIN ROUTES
    {
        path: SUPER_ADMIN_BASE,
        element: <MainLayout />,
        errorElement: <ErrorPage />,
        children: [
            {
                path: DASHBOARD,
                element: (
                    <ProtectedRoute role="superadmin">
                        <Dashboard />
                    </ProtectedRoute>
                ),
            },
            {
                path: MASTER_SETTING,
                element: (
                    <ProtectedRoute role="superadmin">
                        <MasterSetting />
                    </ProtectedRoute>
                ),
            },
            {
                path: SAVE_ORDER,
                element: (
                    <ProtectedRoute role="superadmin">
                        <SaveOrder />
                    </ProtectedRoute>
                ),
            },
            {
                path: USER_LIST,
                element: (
                    <ProtectedRoute role="superadmin">
                        <UserList />
                    </ProtectedRoute>
                ),
            },
            {
                path: USER_ADD,
                element: (
                    <ProtectedRoute role="superadmin">
                        <UserCreate />
                    </ProtectedRoute>
                ),
            },
            {
                path: USER_EDIT,
                element: (
                    <ProtectedRoute role="superadmin">
                        <UserEdit />
                    </ProtectedRoute>
                ),
            },
            {
                path: PLAN_LIST,
                element: (
                    <ProtectedRoute role="superadmin">
                        <PlanList />
                    </ProtectedRoute>
                ),
            },
            {
                path: PLAN_ADD,
                element: (
                    <ProtectedRoute role="superadmin">
                        <PlanCreate />
                    </ProtectedRoute>
                ),
            },
            {
                path: PLAN_EDIT,
                element: (
                    <ProtectedRoute role="superadmin">
                        <PlanEdit />
                    </ProtectedRoute>
                ),
            },
            {
                path: OWNER_LIST,
                element: (
                    <ProtectedRoute role="superadmin">
                        <OwnerList />
                    </ProtectedRoute>
                ),
            },
            {
                path: OWNER_ADD,
                element: (
                    <ProtectedRoute role="superadmin">
                        <OwnerCreate />
                    </ProtectedRoute>
                ),
            },
            {
                path: OWNER_EDIT,
                element: (
                    <ProtectedRoute role="superadmin">
                        <OwnerEdit />
                    </ProtectedRoute>
                ),
            },
        ],
    },
    
    
    // 🔐 BUSINESS OWNER ROUTES
    {
        path: OWNER_BASE,
        element: <MainLayout />,
        errorElement: <ErrorPage />,
        children: [
        { path: DASHBOARD, element: <ProtectedRoute role="owner"><Dashboard /></ProtectedRoute> },
        { path: OWNER_BUSINESS_SETTING_PATH, element: <ProtectedRoute role="owner"><BusinessSetting /></ProtectedRoute> },
        ],
    },

    // 🔐 STAFF ROUTES
    {
        path: STAFF_BASE,
        element: <MainLayout />,
        errorElement: <ErrorPage />,
        children: [
        { path: DASHBOARD, element: <ProtectedRoute role="staff"><Dashboard /></ProtectedRoute> },
        ],
    },
]);

export default router;
