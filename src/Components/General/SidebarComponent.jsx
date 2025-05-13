// ---------------------------------------------------------------- SidebarComponent ----------------------------------------------------------------
import React from 'react';
import BillingIcon from '../../assets/icons/BillingIcon.svg';
import ContcatUs from '../../assets/icons/ContactUs.svg';
import DashboardIcon from '../../assets/icons/DashboardIcon.svg';
import HomeIcon from '../../assets/icons/HomeIcon.svg';
import MessageIcon from '../../assets/icons/MessageIcon.svg';
import Query from '../../assets/icons/Query.svg';
import TemplateIcon from '../../assets/icons/Template.svg';
import UserCogIcon from '../../assets/icons/UserCogIcon.svg';
import UsersIcon from '../../assets/icons/UsersIcon.svg';
import uchatLogo from '../../assets/images/uchatLogo.png';

const navItems = [
    { label: 'Home', icon: HomeIcon, active: true },
    { label: 'Contacts', icon: UsersIcon },
    { label: 'Messages', icon: MessageIcon },
    { label: 'Dashboard', icon: DashboardIcon },
    { label: 'Billing', icon: BillingIcon },
    { label: 'Users', icon: UserCogIcon },
    { label: 'Raise Query', icon: Query },
    { label: 'Templates', icon: TemplateIcon },
    { label: 'Contact Us', icon: ContcatUs },
];
 

const SidebarComponent = () => {
    return (
        <div className="w-[325px] h-full bg-gradient-to-b from-[#00DCF0] to-[#3221A1] text-white flex flex-col py-4">
            <div className="flex justify-center mb-6">
                <img src={uchatLogo} alt="UChat Logo" className="w-[91px] h-[98px]" />
            </div>

            <nav className="flex flex-col gap-2 ">
                {navItems.map((item, index) => (
                    <div
                        key={index}
                        className={`flex items-center gap-4 px-8 py-4 cursor-pointer hover:bg-white/10 ${item.active ? 'bg-gradient-to-l from-[rgba(0, 32, 133, 0)] to-[#002085]' : ''
                            }`}
                    >
                        <img src={item.icon} alt={`${item.label} icon`} />
                        <span className="text-2xl">{item.label}</span>
                    </div>
                ))}
            </nav>
        </div>
    );
};

export default SidebarComponent;
