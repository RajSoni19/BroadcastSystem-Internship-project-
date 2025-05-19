// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { Route, Routes } from 'react-router-dom';

// ---------------------------------------------------------------- Auth Pages ----------------------------------------------------------------

import Login from '../pages/auth/Login.jsx';

// ---------------------------------------------------------------- Layouts ----------------------------------------------------------------

import AuthLayout from '../layouts/AuthLayout';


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
