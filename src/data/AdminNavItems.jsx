//---------------------------------------------------------------- Importing icons for the navigation items----------------------------------------------------------------

import BillingIcon from '../assets/icons/BillingIcon.svg';
import ContactUsIcon from '../assets/icons/ContactUs.svg';
import DashboardIcon from '../assets/icons/DashboardIcon.svg';
import HomeIcon from '../assets/icons/HomeIcon.svg';
import MessageIcon from '../assets/icons/MessageIcon.svg';
import QueryIcon from '../assets/icons/Query.svg';
import TemplateIcon from '../assets/icons/Template.svg';
import UserCogIcon from '../assets/icons/UserCogIcon.svg';
import UsersIcon from '../assets/icons/UsersIcon.svg';
import ManageAdmin from '../pages/admin/ManageAdmin';

//---------------------------------------------------------------- Navigation items array with their respective labels, icons, and paths----------------------------------------------------------------

export const AdminNavItems = [
    { label: 'Home', icon: HomeIcon, path: '/admin/homepage' },
    { label: 'Contacts', icon: UsersIcon, path: '/admin/contacts' },
    { label: 'Messages', icon: MessageIcon, path: '/admin/messages' },
    { label: 'Dashboard', icon: DashboardIcon, path: '/admin/dashboard' },
    { label: 'Billing', icon: BillingIcon, path: '/admin/billing' },
    { label: 'Users', icon: UserCogIcon, path: '/admin/manage_admin' },
    { label: 'Raise Query', icon: QueryIcon, path: '/admin/raise-query' },
    { label: 'Templates', icon: TemplateIcon, path: '/admin/templates' },
    { label: 'Contact Us', icon: ContactUsIcon, path: '/admin/contact-us' },
];
