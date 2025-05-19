// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';

// ---------------------------------------------------------------- Route Groups ---------------------------------------------------------------- 

import AdminRoutes from './AdminRoutes';
import AuthRoutes from './AuthRoutes';

// ---------------------------------------------------------------- Public Pages ----------------------------------------------------------------

import NotFound from '../pages/NotFound/NotFound';
import LandingPage from '../pages/landing/LandingPage';
import TwoFactorAuth from '../pages/admin/auth/TwoFactorAuth';
import TwoFactorAuth1 from '../pages/admin/auth/TwoFactorAuth1';

const AppRoutes = () => {
    return (
        <Router>
            <Routes>

                {/* ---------------------------------------------------------------- Public Routes ---------------------------------------------------------------- */}

                <Route path="/" element={<LandingPage />} />

                {/* ---------------------------------------------------------------- Auth Routes (/auth/*) ---------------------------------------------------------------- */}

                <Route path="/auth/*" element={<AuthRoutes />} />

                {/* ---------------------------------------------------------------- Admin Routes (/admin/*) ---------------------------------------------------------------- */}

                <Route path="/admin/*" element={<AdminRoutes />} />

                {/* ---------------------------------------------------------------- Fallback Route ---------------------------------------------------------------- */}

                <Route path="*" element={<NotFound />} />
                <Route path="twofactorauth" element={<TwoFactorAuth />} />
                <Route path="twofactorauth1" element={<TwoFactorAuth1 />} />

            </Routes>
        </Router>
    );
};

export default AppRoutes;
