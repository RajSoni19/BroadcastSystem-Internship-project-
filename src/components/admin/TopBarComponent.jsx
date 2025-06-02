// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------
import { Link } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import bellicon from '../../assets/icons/bellicon.png';
import ProfileImage from '../../assets/images/profile.jpg';
import ProfileDropdown from './viewprofile/profiledropdown';
import hamburgerIcon from '../../assets/icons/hamburger.svg';
import NotificationPopup from './popupbuttons/NotificationRegistration';

// ---------------------------------------------------------------- Component: TopBarComponent ----------------------------------------------------------------

const TopBarComponent = ({ onToggleSidebar }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const notifRef = useRef();
  const profileRef = useRef();

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        notifRef.current &&
        !notifRef.current.contains(event.target) &&
        event.target.alt !== "Notifications"
      ) {
        setShowNotifications(false);
      }
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target) &&
        event.target.alt !== "Profile"
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="drop-shadow-xl w-full bg-white flex items-center justify-between px-4 lg:px-8 relative">
      {/* ---------------------------------------------------------------- Left Side: Hamburger + Balance Section ---------------------------------------------------------------- */}
      <div className="flex items-center gap-4">
        {/* -------- Hamburger Icon (Only for Tablet & Mobile) -------- */}
        <img
          src={hamburgerIcon}
          alt="Menu"
          className="h-[30px] w-[30px] cursor-pointer block lg:hidden"
          onClick={onToggleSidebar}
        />

        {/* -------- Balance Section (Visible on Large Screens) -------- */}
        <div className="bg-lightGreen font-Montserrat font-semibold items-center text-base py-2 px-4 rounded-[50px] hidden lg:flex">
          <div className='w-2 h-2 rounded-full bg-green mr-[5px]' />
          <p className='text-green'>Total Balance: $5.00</p>
          <Link to={"/"} className='ml-6 underline text-tertiary'>Add Balance</Link>
        </div>
      </div>

      {/* ---------------------------------------------------------------- Center Logo ---------------------------------------------------------------- */}
      <div className="flex justify-center flex-1 lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2">
        <p className='font-Montserrat font-semibold text-2xl md:text-3xl'>UChatGlobal</p>
      </div>

      {/* ---------------------------------------------------------------- Right Profile Section ---------------------------------------------------------------- */}
      <div className="flex items-center gap-4 relative">
        {/* -------- Notification Icon -------- */}
        <div ref={notifRef}> 
          <img
            src={bellicon}
            className="h-[30px] w-[30px] cursor-pointer"
            alt="Notifications"
            onClick={() => setShowNotifications((prev) => !prev)}
          />
          {/* -------- Notification Popup -------- */}
          {showNotifications && (
            <div className="absolute top-[60px] right-0 z-50">
              <NotificationPopup onClose={() => setShowNotifications(false)} isOpen={showNotifications} /> 
            </div>
          )}
        </div>

        {/* -------- Profile Image -------- */}
        <div ref={profileRef}> 
          <img
            src={ProfileImage}
            className="h-[50px] w-[50px] rounded-full object-cover object-top cursor-pointer"
            alt="Profile"
            onClick={() => setDropdownOpen((prev) => !prev)}
          />
          {/* -------- Profile Dropdown -------- */}
          {dropdownOpen && (
            <div className='absolute top-[73px] right-0 z-50'>
              <ProfileDropdown />
            </div>
          )}
        </div>

        {/* -------- User Info (Hidden on small screens) -------- */}
        <div className="text-left flex-col gap-0.5 hidden lg:flex">
          <p className="font-semibold font-Montserrat text-lg">Tiana Levin</p>
          <p className="text-gray-500 font-Montserrat text-sm">Super Admin</p>
          <p className="text-gray-400 font-Montserrat text-sm">ID: 1234</p>
        </div>
      </div>
    </div>
  );
};

export default TopBarComponent;