// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { Route, Routes } from 'react-router-dom';

// ---------------------------------------------------------------- Auth Pages ----------------------------------------------------------------

import Login from '../pages/auth/Login.jsx';

// ---------------------------------------------------------------- Layouts ----------------------------------------------------------------

import AuthLayout from '../layouts/AuthLayout';
import VerifyLayout from '../layouts/VerifyLayout.jsx';
import TwoFactorAuth from '../pages/admin/auth/TwoFactorAuth.jsx';
import TwoFactorAuth1 from '../pages/admin/auth/TwoFactorAuth1.jsx';
import ForgotPassword from '../pages/auth/ForgotPassword.jsx';
import ForgotEmployeeID from '../pages/auth/ForgotEmployeeID.jsx';
import ResetPassword from '../pages/auth/ResetPassword.jsx';
import Dashboard from '../pages/admin/Dashboard.jsx';
import Signup from '../pages/auth/Signup.jsx';


const AuthRoutes = () => {
    return (
        <>
            <Routes>

                {/* ---------------------------------------------------------------- Auth Layout Routes ---------------------------------------------------------------- */}

                <Route element={<AuthLayout />}>
                    <Route path="login" element={<Login />} />
                    <Route path="forgotpassword" element={<ForgotPassword/>} />
                    <Route path="forgotemployeeid" element={<ForgotEmployeeID/>} />
                    <Route path="resetpassword" element={<ResetPassword/>} />
                    <Route path="signup" element={<Signup />} />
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
