import React from "react";
import logo from "../../assets/icons/logo.svg";
import facebook from "../../assets/icons/facebook.svg";
import { Link } from "react-router";
import instagram from '../../assets/icons/instagram.svg';

const Footer = () => {
  return (
    //-------------------Main Section------------------------//
    <div className="w-full">
      
      <div className="w-[calc(100%-240px)]">
        {/* ------------------------------- logo ------------------------ */}
        <Link>
        <img src={logo} alt="logo"/>
        </Link>
        <div className="">
          <p>Empowering Your Future with Innovative IT Solutions</p>
          <p>Uchat Global -Connecting You with Your Audience. Broadcast Your Messages, Engage with Clients, and Expand Your Impact effortlessly. Your platform for seamless communication and connection. </p>
          <div className="">
            <Link>
            <img src={facebook} alt="facebook-icon"/>
            </Link>
            <Link>
            <img src={instagram} alt="instagram-icon"/>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer;
