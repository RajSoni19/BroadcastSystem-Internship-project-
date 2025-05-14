// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { Navigate, Route, Routes } from 'react-router-dom';

// ---------------------------------------------------------------- Layouts ----------------------------------------------------------------

import AdminLayout from '../layouts/AdminLayout';

// ---------------------------------------------------------------- Pages ----------------------------------------------------------------

import Dashboard from '../pages/admin/Dashboard';
import NotFound from '../pages/NotFound/NotFound';
import ContactUs from '../pages/admin/ContactUs';
import ManageUser from '../pages/admin/ManageUser';
import RaiseQuery from '../pages/admin/RaiseQuery';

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
                <Route path='raise-query' element={<RaiseQuery/>}/>

                {/* ---------------------------------------------------------------- Catch-All / 404 Route ---------------------------------------------------------------- */}

                <Route path="*" element={<NotFound />} />

                {/* ---------------------------------------------------------------- Contact Us Route ---------------------------------------------------------------- */}

                <Route path="contact-us" element={<ContactUs />} />

                {/* ----------------------------------------------------------------Manage Users Route--------------------------------------------------------------------- */}
                
                <Route path="manage_users" element={<ManageUser/>}/>

            </Route>
        </Routes>
    );
};

export default AdminRoutes;
