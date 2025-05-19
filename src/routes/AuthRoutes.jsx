// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { Route, Routes } from 'react-router-dom';

// ---------------------------------------------------------------- Auth Pages ----------------------------------------------------------------

import Login from '../pages/auth/Login.jsx';

// ---------------------------------------------------------------- Layouts ----------------------------------------------------------------

import AuthLayout from '../layouts/AuthLayout';
import TwoFactorAuth from '../pages/admin/auth/TwoFactorAuth.jsx';
import TwoFactorAuth1 from '../pages/admin/auth/TwoFactorAuth1.jsx';


const AuthRoutes = () => {
    return (
        <AuthLayout>
            <Routes>

                {/* ---------------------------------------------------------------- Login Route ---------------------------------------------------------------- */}

                <Route path="login" element={<Login />} />
                <Route path="login" element={<Login />} />
                <Route path="signup" element={<Login />} />
               
                

            </Routes>
        </AuthLayout>
    );
};

export default AuthRoutes;
