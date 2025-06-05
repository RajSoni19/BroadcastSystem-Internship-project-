// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { Navigate, Route, Routes } from 'react-router-dom';


// ---------------------------------------------------------------- Layouts ----------------------------------------------------------------

import AdminLayout from '../layouts/AdminLayout';

// ----------------------------------------------- Pages ----------------------------------------------------------

import BillingOverview from '../pages/admin/billing/BillingOverview';
import BillingPricing from '../pages/admin/billing/BillingPricing';
import BillingPaymentHistory from '../pages/admin/billing/BillingPaymentHistory';
import ContactUs from '../pages/admin/contactus/ContactUs';
import ContactUsInquiry from '../pages/admin/contactus/ContactUsInquiry';
import Dashboard from '../pages/admin/Dashboard';
import ManageUser from '../pages/admin/ManageUser';
import RaiseQuery from '../pages/admin/RaiseQuery';
import Templates from '../pages/admin/Templates';
import NotFound from '../pages/NotFound/NotFound';
import BillingUsageSummary from '../pages/admin/billing/BillingUsageSummary';
import AddUser from '../pages/admin/AddUsers';
import UserGrantPermission from '../pages/admin/UserGrantPermission';
import ManageAdmin from '../pages/admin/ManageAdmin';
import ManageUserBroadcast from '../pages/admin/ManageUserBroadcast';
import SubsUnsun from '../pages/admin/subsunsun';
import ViewProfile from '../components/admin/viewprofile/ViewProfile';
import RequestPermision from '../components/admin/viewprofile/requestPermision';
import SmsSent from '../pages/admin/SmsSent';
import SmsReceive from '../pages/admin/SmsReceive';
import SmsFailed from '../pages/admin/SmsFailed';
import SmsSchedule from '../pages/admin/SmsSchedule';
import Contacts from '../components/admin/contactpages/Contacts';
import ManageContactsTest1 from '../components/admin/contactpages/ManageContactsTest1';
import EditContact from '../components/admin/contactpages/EditContact';
import AddContact from '../components/admin/contactpages/AddContact';
import OtherListContact from '../components/admin/contactpages/OtherListContact';
import TwoFactorAuth from '../pages/admin/auth/TwoFactorAuth';
import TwoFactorAuth1 from '../pages/admin/auth/TwoFactorAuth1';
import TicketHistoryUser from '../pages/admin/ticket_history/TicketHistoryUser';
import TicketHistorySuperAdmin from "../pages/admin/ticket_history/TicketHistorySuperAdmin";
import TicketHistoryChatSuperAdmin from '../pages/admin/ticket_history/TicketHistoryChatSuperAdmin';
import Unsubscribe from '../pages/admin/Unsubscribe';
import MessageEmail from '../pages/admin/MessageEmail';
import SmsDashboard from '../components/admin/dashboard/SmsDashboard';
import Message1 from '../pages/messages/Message1';
import Message2 from '../pages/messages/Message2';
import TemplatesEmail from '../components/admin/templetes/TemplatesEmail';
import UnauthorizedAccess from '../pages/admin/UnauthorizedAccess';
import ProgressBar from '../pages/admin/ProgressBar';
import MessEmailSelDraf from '../pages/admin/MessEmailSelDraf';
import HomePage from '../pages/admin/HomePage';
import SmsDashboard3Cards from '../components/admin/dashboard/SmsDashboard3Cards';
import ManageChannelPermission from '../pages/messages/ManageChannelPermission';

// -------------------------------------------- AdminRoutes --------------------------------------------------------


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
                <Route path="billing-usage-summary" element={<BillingUsageSummary />} />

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
                <Route path="templates-email" element={<TemplatesEmail/>} />

                {/* ---------------------------------------------------------------- Contact Us Route ---------------------------------------------------------------- */}

                <Route path="contact-us" element={<ContactUs />} />

                {/* ---------------------------------------------------------------- Contact Us Route ---------------------------------------------------------------- */}

                <Route path="contact-us-all-inquiry" element={<ContactUsInquiry />} />

                {/* ----------------------------------------------------------------Manage Users Route--------------------------------------------------------------------- */}

                <Route path="manage_users" element={<ManageUser />} />
                
                {/* ----------------------------------------------------------------Manage Admin Route--------------------------------------------------------------------- */}
                <Route path="manage_admin" element={<ManageAdmin/>}/>

                {/* ----------------------------------------------------------------Manage User Broadcast--------------------------------------------------------------------- */}
                <Route path="manage_userbroadcast" element={<ManageUserBroadcast/>}/>

                {/* -----------------------------------------------------------------Add Users Route---------------------------------------------------------------------- */}
                <Route path='add_users' element={<AddUser/>}/>

                {/*-------------------------------------------------------------------User Grant Permission Route------------------------------------------------------------*/}
                <Route path='user_grant' element={<UserGrantPermission/>}/>

                {/* --------------------------------------------------------------------Subscribe Unsubscribe Route---------------------------------------------------------- */}
                <Route path='sub_uns' element={<SubsUnsun/>}/>
                {/* ----------------------------------------------------------------------View Profile-------------------------------------------------------------------   */}

                <Route path="view_profile" element={<ViewProfile/>}  />

                {/* ---------------------------------------------------------------------------Request Permision---------------------------------------------------------------------   */}
                
                <Route path="RequestPermision" element={<RequestPermision/> } />                
                {/* ----------------------------------------------------------------Sms Sent --------------------------------------------------------------------- */}
                <Route path='sms_sent' element={<SmsSent/>}/>
 
                {/* ----------------------------------------------------------------Sms Receive --------------------------------------------------------------------- */}
                <Route path='sms_receive' element={<SmsReceive/>}/>
 
                {/* ----------------------------------------------------------------Sms Failed--------------------------------------------------------------------- */}
                <Route path='sms_failed' element={<SmsFailed/>}/>
                {/* ---------------------------------------------------------------------SMS Schedule ----------------------------------------------------------------------- */}
                <Route path='sms_schedule' element={<SmsSchedule/>}/>
                <Route path="RequestPermision" element={<RequestPermision/> } />     

                {/* --------------------------------------------------------------------------Contacts-------------------------------------------------------------------------- */}
                <Route path='Contacts' element={<Contacts/> } /> 

                {/* ------------------------------------------------------------------------Manage Contact test1------------------------------------------------------------------- */}
                <Route path='ManageContactsTest1' element={<ManageContactsTest1 />} /> 

                {/* ----------------------------------------------------------------------------Edit Contact Form----------------------------------------------------------------------------- */}
                <Route path='EditContact' element={<EditContact />} /> 
                {/* ---------------------------------------------------------------------------------Add Contact-------------------------------------------------------------------------------------- */}
                <Route path='AddContact' element={<AddContact/>} /> 
                {/* ----------------------------------------------------------------------------Other List Contact-----------------------------------------------------------*/}
                <Route path='OtherListContact' element={<OtherListContact />} />

                {/* -----------------------------------------------------------------------------------Unsubscribe----------------------------------------------------------------- */}
                <Route path='unsubscribe' element={<Unsubscribe/>}/>

                {/* ---------------------------------------------------------------------------------Message-2 Email No Category Route--------------------------------------------------- */}
                <Route path='mess_email' element={<MessageEmail/>}/>

                {/* ------------------------------------------------------------------------------SMS Dashboard------------------------------------------------------------------------- */}
                <Route path='SmsDashboard' element={<SmsDashboard/> } />
                <Route path='SmsDashboard3Cards' element ={<SmsDashboard3Cards/>} /> 
                  {/* -----------------------------------------------------------------------------------Mesasage 1-----------------------------------------------------------*/}
                <Route path="messages" element={<Message1/>} />

                {/* -----------------------------Unauthorized Access------------------------------------- */}
                 <Route path='unauthorizedaccess' element={<UnauthorizedAccess/>} />

                {/* ------------------------------------Progress Bar--------------------------------------- */}
                 <Route path='progressbar' element={<ProgressBar/>} />

 
                  {/* -----------------------------------------------------------------------------------Mesasage 1-----------------------------------------------------------*/}
                <Route path="message-2" element={<Message2/>} />


                  {/* -----------------------------------------------------------------------------Message Email Select Drat------------------------------------------------- */}
                  <Route path='sel_draft' element={<MessEmailSelDraf />} />

                {/* -----------------------------------------------------------------------------------Home Page -----------------------------------------------------------*/}

                <Route path='homepage' element={<HomePage />} />
                
                 
                  {/* -----------------------------------------------------------------------------------Manage Channel permission-----------------------------------------------------------*/}
                  <Route path="manage-channelpermit" element={<ManageChannelPermission/>}/>
               
            </Route>
        </Routes>
    );
};

export default AdminRoutes;
    