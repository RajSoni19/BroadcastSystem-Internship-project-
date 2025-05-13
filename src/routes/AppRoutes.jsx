// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';

// ---------------------------------------------------------------- Route Groups ---------------------------------------------------------------- 

import AdminRoutes from './AdminRoutes';
import AuthRoutes from './AuthRoutes';

// ---------------------------------------------------------------- Public Pages ----------------------------------------------------------------

import NotFound from '../pages/NotFound/NotFound';
import LandingPage from '../pages/landing/LandingPage';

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

            </Routes>
        </Router>
    );
};

export default AppRoutes;
