// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { Link } from 'react-router-dom';
import bellicon from '../../assets/icons/bellicon.png';
import ProfileImage from '../../assets/images/profile.jpg';

// ---------------------------------------------------------------- Component: TopBarComponent ----------------------------------------------------------------

const TopBarComponent = () => {
    return (
        <div className="h-[100px] drop-shadow-xl w-full bg-white flex justify-center items-center">
            <div className="w-[95%] flex justify-between items-center">

                {/* ---------------------------------------------------------------- Div for Total Balance & Add Balance ---------------------------------------------------------------- */}

                <div className='bg-lightGreen flex font-family-montserrat font-semibold items-center text-base py-2 px-4 rounded-[50px]'>
                    <div className='w-2 h-2 rounded-full bg-green mr-[5px]' />
                    <p className='text-green'>Total Balance: $5.00</p>
                    <Link to={"/"} className='ml-6 underline text-tertiary'>Add Balance</Link>
                </div>

                {/* ---------------------------------------------------------------- Center Logo ---------------------------------------------------------------- */}

                <div className="flex items-center">
                    <p className='font-family-montserrat font-semibold text-4xl'>UChatGlobal</p>
                </div>

                {/* ---------------------------------------------------------------- Right Profile Section ---------------------------------------------------------------- */}

                <div className="flex items-center gap-4">

                    {/*---------------------------------------------------------------- Notification Icon ----------------------------------------------------------------*/}

                    <img src={bellicon} className="h-[30px] w-[30px]" alt="Notifications" />

                    {/* ---------------------------------------------------------------- Profile Image ---------------------------------------------------------------- */}

                    <img src={ProfileImage} className="h-[60px] w-[60px] rounded-full object-cover object-top" alt="Profile" />

                    {/*---------------------------------------------------------------- User Info ----------------------------------------------------------------*/}

                    <div className="text-left flex flex-col gap-1">
                        <p className="font-semibold font-family-montserrat text-lg">Tiana Levin</p>
                        <p className="text-gray-500  font-family-montserrat text-sm">Super Admin</p>
                        <p className="text-gray-400 font-family-montserrat text-sm">ID: 1234</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopBarComponent;
