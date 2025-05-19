// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { Route, Routes } from 'react-router-dom';

// ---------------------------------------------------------------- Auth Pages ----------------------------------------------------------------

import Login from '../pages/auth/Login.jsx';

// ---------------------------------------------------------------- Layouts ----------------------------------------------------------------

import AuthLayout from '../layouts/AuthLayout';
import AdminLayout from '../layouts/AdminLayout.jsx';
import Dashboard from '../pages/admin/Dashboard.jsx';
import VerifyLayout from '../layouts/VerifyLayout.jsx';


const AuthRoutes = () => {
    return (
        <>
            <Routes>

                {/* ---------------------------------------------------------------- Auth Layout Routes ---------------------------------------------------------------- */}

                <Route element={<AuthLayout />}>
                    <Route path="login" element={<Login />} />
                </Route>

                {/* ---------------------------------------------------------------- verification screens ---------------------------------------------------------------- */}
               
                <Route element={<VerifyLayout />}>
                    <Route path="dashboard" element={<Dashboard />} />
                </Route>


            </Routes>
        </>
    );
};

export default AuthRoutes;
