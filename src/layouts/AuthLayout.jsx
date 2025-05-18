// ---------------------------------------------------------------- AuthLayout.jsx ----------------------------------------------------------------
import Logo from '../assets/icons/Logo.png';
import AuthImage from '../assets/icons/authImage.svg';
import FacebookIcon from '../assets/icons/facebook.svg';
import InstaIcon from '../assets/icons/instagram.svg';

const AuthLayout = ({ children }) => (
    <div className="h-screen  w-full desktop:flex flex flex-col items-center bg-gray-100 ">
        <div className='bg-[#ffffff] desktop:w-[40%] h-full  w-full flex flex-col items-center' >
            <img src={Logo} className='w-[100%] h-auto max-w-[17%] max-h-[15%]' />
            <img src={AuthImage} className='w-[75%] h-auto ' />
            <div className='flex flex-col'>
                <p className='text-[#767676] text-[20px] font-[600] font-Montserrat'>Contact Us</p>
                <div className='flex items-center justify-center gap-[16px] py-[16px]'>
                    <img src={InstaIcon} />
                    <img src={FacebookIcon} />
                </div>
            </div>
        </div>

        <div className="desktop:w-[60%] w-full p-6 h-full bg-linear-to-t from-[#2464E4] to-[#00D3B0] flex justify-center ">
            <div className='w-[100%] flex justify-center'>

                <div className='w-[90%] flex flex-col items-center'>
                    <p className='text-[#FFFFFF] desktop:text-[50px] font-Montserrat font-[700]'>UCHATGLOBAL</p>

                    {children}
                </div>
            </div>
        </div>
    </div>
);

export default AuthLayout;
