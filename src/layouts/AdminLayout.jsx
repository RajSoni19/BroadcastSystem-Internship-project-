// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import SidebarComponent from '../components/admin/SidebarComponent.jsx';
import TopBarComponent from '../components/admin/TopBarComponent';

// ---------------------------------------------------------------- Admin Layout Component ----------------------------------------------------------------

const AdminLayout = (onClose) => {

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const closeSidebar = () => {
        setIsSidebarOpen(false);
    };
    return (
        <div className="w-full h-screen bg-[#F5F5F5] flex overflow-hidden relative">

            {/* ---------------------------------------------------------------- Sidebar Section  (Desktop: always visible, Mobile/Tablet: toggle ) ---------------------------------------------------------------- */}

            <div className="hidden lg:block fixed top-0 left-0 h-full z-30">
                <SidebarComponent />
            </div>

            {/* ---------------------------------------------------------------- Sidebar Drawer for Mobile/Tablet ---------------------------------------------------------------- */}
            {isSidebarOpen && (
                <>
                    <div className="fixed top-0 left-0 z-50 w-[260px] h-full bg-gradient-to-b from-secondary to-primary text-white lg:hidden transition-transform duration-300">
                        <SidebarComponent />
                    </div>

                    {/* ---------------------------------------------------------------- Overlay to Close Sidebar ---------------------------------------------------------------- */}
                    <div
                        className="fixed inset-0 bg-black opacity-50 z-40 lg:hidden"
                        onClick={closeSidebar}
                    />
                </>
            )}

            {/* ---------------------------------------------------------------- Main Content Area ---------------------------------------------------------------- */}

            <main className="flex-1 flex flex-col lg:ml-[325px] h-full overflow-hidden">

                {/* ---------------------------------------------------------------- Top Bar Section ---------------------------------------------------------------- */}

                <header className="flex items-center justify-between h-[70px] w-full mobile:h-[80px] desktop:h-[100px]  shrink-0">
                    <TopBarComponent onToggleSidebar={toggleSidebar} />
                </header>

                {/* ---------------------------------------------------------------- Page Content Outlet ---------------------------------------------------------------- */}

                <div className="flex-1 laptop:px-6  overflow-y-auto min-h-0 w-full flex flex-col items-center pb-4 mobile:pb-6">
                    <Outlet />
                </div>

            </main>
        </div>
    );
};

// ---------------------------------------------------------------- Export ----------------------------------------------------------------

export default AdminLayout;
