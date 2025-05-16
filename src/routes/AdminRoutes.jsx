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
import ViewProfile from '../components/admin/viewprofile/ViewProfile';
import RequestPermision from '../components/admin/viewprofile/requestPermision';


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
                
                {/* ----------------------------------------------------------------------View Profile-------------------------------------------------------------------   */}

                <Route path="view_profile" element={<ViewProfile/>}  />

                {/* ---------------------------------------------------------------------------Request Permision---------------------------------------------------------------------   */}
                
                <Route path="RequestPermision" element={<RequestPermision/> } />                
            </Route>
        </Routes>
    );
};

export default AdminRoutes;
