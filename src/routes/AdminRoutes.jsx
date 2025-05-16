// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { Navigate, Route, Routes } from 'react-router-dom';

// ---------------------------------------------------------------- Layouts ----------------------------------------------------------------

import AdminLayout from '../layouts/AdminLayout';

// ---------------------------------------------------------------- Pages ----------------------------------------------------------------

import BillingOverview from '../pages/admin/BillingOverview';
import ContactUs from '../pages/admin/ContactUs';
import Dashboard from '../pages/admin/Dashboard';
import ManageUser from '../pages/admin/ManageUser';
import RaiseQuery from '../pages/admin/RaiseQuery';
import Templates from '../pages/admin/Templates';
import NotFound from '../pages/NotFound/NotFound';
import AddUser from '../pages/admin/AddUsers';
import UserGrantPermission from '../pages/admin/UserGrantPermission';
import SubsUnsun from '../pages/admin/subsunsun';
import SmsSchedule from '../pages/admin/SmsSchedule';


// ---------------------------------------------------------------- AdminRoutes ----------------------------------------------------------------


const AdminRoutes = () => {
    return (
        <Routes>
            {/* ---------------------------------------------------------------- Admin Layout Wrapper ---------------------------------------------------------------- */}

            <Route path="/" element={<AdminLayout />}>

                {/* ---------------------------------------------------------------- Default Route (Redirect to /dashboard) ---------------------------------------------------------------- */}

                <Route index element={<Navigate to="home" replace />} />

                {/* ---------------------------------------------------------------- Dashboard Route ---------------------------------------------------------------- */}

                <Route path="dashboard" element={<Dashboard />} />

                {/* ---------------------------------------------------------------- Raise Query  Route ---------------------------------------------------------------- */}

                <Route path='raise-query' element={<RaiseQuery />} />

                {/* ---------------------------Billing-Overview Route-------------------------- */}

                <Route path="billing" element={<BillingOverview />} />

                {/* ---------------------------------------------------------------- Catch-All / 404 Route ---------------------------------------------------------------- */}

                <Route path="*" element={<NotFound />} />

                {/*---------------------------------------------------------------------Templates--------------------------------------------------------------------------------------*/}

                <Route path="templates" element={<Templates />} />

                {/* ---------------------------------------------------------------- Contact Us Route ---------------------------------------------------------------- */}

                <Route path="contact-us" element={<ContactUs />} />

                {/* ----------------------------------------------------------------Manage Users Route--------------------------------------------------------------------- */}

                <Route path="manage_users" element={<ManageUser />} />

                {/* -----------------------------------------------------------------Add Users Route---------------------------------------------------------------------- */}
                <Route path='add_users' element={<AddUser/>}/>

                {/*-------------------------------------------------------------------User Grant Permission Route------------------------------------------------------------*/}
                <Route path='user_grant' element={<UserGrantPermission/>}/>

                {/* --------------------------------------------------------------------Subscribe Unsubscribe Route---------------------------------------------------------- */}
                <Route path='sub_uns' element={<SubsUnsun/>}/>

                {/* ---------------------------------------------------------------------SMS Schedule ----------------------------------------------------------------------- */}
                <Route path='sms_schedule' element={<SmsSchedule/>}/>
            </Route>
        </Routes>
    );
};

export default AdminRoutes;
