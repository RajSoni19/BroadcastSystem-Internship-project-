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
import ManageAdmin from '../pages/admin/ManageAdmin';
import ManageUserBroadcast from '../pages/admin/ManageUserBroadcast';
import SmsSent from '../pages/admin/SmsSent';
import SmsReceive from '../pages/admin/SmsReceive';
import SmsFailed from '../pages/admin/SmsFailed';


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
                
                {/* ----------------------------------------------------------------Manage Admin Route--------------------------------------------------------------------- */}
                <Route path="manage_admin" element={<ManageAdmin/>}/>

                {/* ----------------------------------------------------------------Manage User Broadcast--------------------------------------------------------------------- */}
                <Route path="manage_userbroadcast" element={<ManageUserBroadcast/>}/>

                {/* ----------------------------------------------------------------Sms Sent --------------------------------------------------------------------- */}
                <Route path='sms_sent' element={<SmsSent/>}/>
 
                {/* ----------------------------------------------------------------Sms Receive --------------------------------------------------------------------- */}
                <Route path='sms_receive' element={<SmsReceive/>}/>
 
                {/* ----------------------------------------------------------------Sms Failed--------------------------------------------------------------------- */}
                <Route path='sms_failed' element={<SmsFailed/>}/>
            </Route>
        </Routes>
    );
};

export default AdminRoutes;
