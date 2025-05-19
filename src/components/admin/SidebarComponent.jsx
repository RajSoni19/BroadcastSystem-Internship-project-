// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { useLocation, useNavigate } from 'react-router-dom';

// ---------------------------------------------------------------- Importing navItems from the new file ----------------------------------------------------------------

import { AdminNavItems } from '../../data/AdminNavItems';

//---------------------------------------------------------------- Importing logo image ----------------------------------------------------------------

import uchatLogo from '../../assets/images/uchatLogo.png';
import hamburgerIcon from '../../assets/icons/hamburger.svg';

const SidebarComponent = () => {

    //---------------------------------------------------------------- Hooks ----------------------------------------------------------------

    const navigate = useNavigate();
    const location = useLocation();

    return (
        <div className="w-[325px] h-full bg-gradient-to-b from-secondary to-primary text-white flex flex-col py-4">

            {/* ---------------------------------------------------------------- Logo ---------------------------------------------------------------- */}

            <div className="flex justify-center mb-6">
                <img src={uchatLogo} alt="UChat Logo" className="w-[91px] h-[98px]" />
            </div>

            {/* ---------------------------------------------------------------- Navigation ---------------------------------------------------------------- */}

            <nav className="flex flex-col gap-2">

                {/*---------------------------------------------------------------- Iterating through navItems and rendering each navigation item ----------------------------------------------------------------*/}

                {AdminNavItems.map((item, index) => {

                    //---------------------------------------------------------------- Check if the current path starts with the item's path to highlight the active item----------------------------------------------------------------

                    const isActive = location.pathname.startsWith(item.path);

                    return (
                        <div
                            key={index}
                            onClick={() => navigate(item.path)}
                            className={`flex items-center gap-4 px-8 py-4 cursor-pointer hover:bg-white/10 transition-all ${isActive ? 'bg-gradient-to-l from-[rgba(0, 32, 133, 0)] to-[#002085]' : ''}`}
                        >

                            {/* ---------------------------------------------------------------- Icon for the navigation item ----------------------------------------------------------------  */}

                            <img src={item.icon} alt={`${item.label} icon`} />

                            {/*---------------------------------------------------------------- Label for the navigation item ----------------------------------------------------------------*/}

                            <span className="text-xl font-Montserrat">{item.label}</span>
                        </div>
                    );
                })}
            </nav>
        </div>
    );
};

export default SidebarComponent;
