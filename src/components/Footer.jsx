import React from 'react'
import Icon from'../assets/icons/footerBg.svg'
import Logo from'../assets/icons/Logo.svg'
import FaceBook from'../assets/icons/facebook.svg'
import Instagram from'../assets/icons/instagram.svg'
import CallLogo from '../assets/icons/callIcon.svg'
import EmailLogo from'../assets/icons/Vector.svg'
import Dot1 from'../assets/icons/Ellipse.svg'
import CopyRight from'../assets/icons/CopyRightIcon.svg'
<assets></assets>
const Footer = () => {
  return (
    <>
    <div className='relative w-full flex items-center justify-center pb-[66px] pt-[97px]' >
        {/* <div className='w-full'> */}
            <img src={Icon} alt="" className='absolute right-0  top-0' />
        {/* </div> */}
        <div className='w-[calc(100%-240px)]'>
            <div className='mb-[32px]'>
                 <img src={Logo} alt="logo"  />
                 
            </div>
            <div className='flex justify-between gap-[89px]'>
                <div>
                    <div className='flex flex-col gap-[8px]'>
                        <p className='font-weight:500 text-[24px] font-Montserrat'>Empowering Your Future <br/>with Innovative IT Solutions</p>
                       
                        <p className='font-weight:400 text-[18px] font-Montserrat'>Uchat Global -Connecting You with<br/> Your Audience. Broadcast Your<br/> Messages, Engage with Clients, and <br/>Expand Your Impact effortlessly. Your<br/> platform for seamless <br/>communication and connection. </p>
                    </div>
                    <div className='mt-[32px] flex col gap-[24px]'>
                        <img src={FaceBook} alt="facebook" />  
                        <img src={Instagram} alt="instagram" />
                    </div>
                </div>
                <div className='flex gap-[100px] font-Montserrat'>
                     <div className='flex flex-col gap-[32px]'>
                        <p className='font-weight:600 text-[30px] font-Montserrat'>Platform</p>
                        <p className='font-weight:400 text-[20px]'>SMS</p>
                        <p className='font-weight:400 text-[20px]'>Email</p>
                        <p className='font-weight:400 text-[20px]'>Fax</p>
                        <p className='font-weight:400 text-[20px]'>Whatsapp</p>
                     </div>
                     <div className='flex flex-col gap-[32px] font-Montserrat'>
                        <p className='font-weight:600 text-[30px] font-Montserrat'>Information</p>
                        <p className='font-weight:400 text-[20px]'>About Us</p>
                        <p className='font-weight:400 text-[20px]'>Pricing</p>
                        <p className='font-weight:400 text-[20px]'>Getting Started</p>
                     </div>
                     <div className='flex flex-col gap-[32px] font-Montserrat'>
                        <p className='font-weight:600 text-[30px]'>Help</p>
                        <p className='font-weight:400 text-[20px]'>FAQ</p>
                        <p className='font-weight:400 text-[20px]'>Talk To Advisor</p>
                     </div>
                     <div className='flex flex-col gap-[32px] font-Montserrat'>
                        <p className='font-weight:600 text-[30px]'>Contact</p>
                        <p>200 Middlesex Turnpike #110, Iselin,<br/> NJ 08830, United States</p>
                        <div className='flex gap-[16px]'>
                            <img src={CallLogo} alt="calllogo" />
                            <p> +1 732-404-0466 </p>

                        </div>
                        <div className='flex gap-[16px]'>
                            <img src={EmailLogo} alt="email" />
                             <p> info@pcsionweb.com </p>
                        </div>
                     </div>
                </div>
            </div>
            <div>
            <hr className='mt-[40.5px] mb-[40.5px] color-litegray'/>
            <div className='flex justify-between gap-[682px] mt-152px' >
                <div className='flex flex-row gap-[8px]'>
                    <img src={CopyRight} alt="copyright" />
                    <p className='font-weight:400 text-[18px]'> 2023 Param Group of Companies</p>
                </div>
                <div className='flex flex-row gap-[24px] font-weight:400 text-[18px]'>
                    <p className='font-weight:400 text-[18px]'>Terms And Conditions</p>
                    <img src={Dot1} alt="" />
                    <p className='font-weight:400 text-[18px]'>Privacy Policy</p>
                    <img src={Dot1} alt="" />
                    <p className='font-weight:400 text-[18px] underline'>Images by storyset on Freepik</p>
                </div>
            </div>
                </div>
           
        </div>
    </div>
    </>
  )
}

export default Footer
