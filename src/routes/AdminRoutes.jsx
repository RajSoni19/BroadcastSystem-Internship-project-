// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { Navigate, Route, Routes } from 'react-router-dom';

// ---------------------------------------------------------------- Layouts ----------------------------------------------------------------

import AdminLayout from '../layouts/AdminLayout';

// ---------------------------------------------------------------- Pages ----------------------------------------------------------------

import BillingOverview from '../pages/admin/Billing/BillingOverview';
import BillingPricing from '../pages/admin/Billing/BillingPricing';
import BillingPaymentHistory from '../pages/admin/Billing/BillingPaymentHistory';
import ContactUs from '../pages/admin/ContactUs';
import Dashboard from '../pages/admin/Dashboard';
import ManageUser from '../pages/admin/ManageUser';
import RaiseQuery from '../pages/admin/RaiseQuery';
import Templates from '../pages/admin/Templates';
import NotFound from '../pages/NotFound/NotFound';
import TicketHistoryUser from '../pages/admin/TicketHistory/TicketHistoryUser';
import TicketHistorySuperAdmin from "../pages/admin/TicketHistory/TicketHistorySuperAdmin";
import TicketHistoryChatSuperAdmin from '../pages/admin/TicketHistory/TicketHistoryChatSuperAdmin';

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

                {/* ---------------------------Billing-Overview Route-------------------------- */}

                <Route path="billing-pricing" element={<BillingPricing />} />

                {/* ---------------------------Billing-Paymeny-History Route-------------------------- */}

                <Route path="billing-payment-history" element={<BillingPaymentHistory />} />

                {/* ---------------------------Ticket-History-User Route-------------------------- */}

                <Route path="ticket-history-user" element={<TicketHistoryUser />} />

                {/* ---------------------------Ticket-History-Super-Admin Route-------------------------- */}

                <Route path="ticket-history-super-admin" element={<TicketHistorySuperAdmin />} />

                {/* ---------------------------Ticket-History-Super-Admin Route-------------------------- */}

                <Route path="ticket-history-chat-super-admin" element={<TicketHistoryChatSuperAdmin/>} />

                {/* ---------------------------------------------------------------- Catch-All / 404 Route ---------------------------------------------------------------- */}

                <Route path="*" element={<NotFound />} />

                {/*---------------------------------------------------------------------Templates--------------------------------------------------------------------------------------*/}

                <Route path="templates" element={<Templates />} />

                {/* ---------------------------------------------------------------- Contact Us Route ---------------------------------------------------------------- */}

                <Route path="contact-us" element={<ContactUs />} />

                {/* ----------------------------------------------------------------Manage Users Route--------------------------------------------------------------------- */}

                <Route path="manage_users" element={<ManageUser />} />

            </Route>
        </Routes>
    );
};

export default AdminRoutes;
