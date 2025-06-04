// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { useLocation, useNavigate } from 'react-router-dom';

// ---------------------------------------------------------------- Importing navItems from the new file ----------------------------------------------------------------

import { AdminNavItems } from '../../data/AdminNavItems';

// ---------------------------------------------------------------- Importing logo image ----------------------------------------------------------------

import uchatLogo from '../../assets/images/uchatLogo.png';

const SidebarComponent = ({ onClose }) => {

    // ---------------------------------------------------------------- Hooks ----------------------------------------------------------------

    const navigate = useNavigate();
    const location = useLocation();

    // ---------------------------------------------------------------- Function to Handle Navigation ----------------------------------------------------------------

    const handleNavigation = (path) => {
        navigate(path);      
        if (onClose) onClose(); 
    };

    return (
        <div className="w-[325px] h-full bg-gradient-to-b from-secondary to-primary text-white flex flex-col py-4">

            {/* ---------------------------------------------------------------- Logo ---------------------------------------------------------------- */}

            <div className="flex justify-center mb-6">
                <img src={uchatLogo} alt="UChat Logo" className="w-[91px] h-[98px]" />
            </div>

            {/* ---------------------------------------------------------------- Navigation ---------------------------------------------------------------- */}

            <nav className="flex flex-col gap-2 overflow-scroll no-scrollbar">

                {/* ---------------------------------------------------------------- Map Nav Items ---------------------------------------------------------------- */}

                {AdminNavItems.map((item, index) => {

                    const isActive = location.pathname.startsWith(item.path);

                    return (
                        <div
                            key={index}
                            onClick={() => handleNavigation(item.path)}
                            className={`flex items-center gap-4 px-8 py-4 cursor-pointer hover:bg-white/10 transition-all ${isActive ? 'bg-gradient-to-l from-[rgba(0, 32, 133, 0)] to-[#002085]' : ''}`}
                        >
                            <img src={item.icon} alt={`${item.label} icon`} />
                            <span className="text-xl font-Montserrat">{item.label}</span>
                        </div>
                    );
                })}
            </nav>
        </div>
    );
};

export default SidebarComponent;
