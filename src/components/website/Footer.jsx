import React from "react";
import logo from "../../assets/icons/logo.svg";
import facebook from "../../assets/icons/facebook.svg";
import { Link } from "react-router";
import instagram from "../../assets/icons/instagram.svg";
import callIcon from "../../assets/icons/callIcon.svg";
import mailicon from "../../assets/icons/mailicon.svg";

const Footer = () => {
  return (
    //-------------------Main Section------------------------//
    <div className="w-full">
      <div className="w-[calc(100%-240px)] ">
        {/* ------------------------------- logo ------------------------ */}
        <Link>
          <img src={logo} alt="logo" />
        </Link>
        {/* ------------------------Section 1---------------------- */}
        <div className="">
          <p>Empowering Your Future with Innovative IT Solutions</p>
          <p>
            Uchat Global -Connecting You with Your Audience. Broadcast Your
            Messages, Engage with Clients, and Expand Your Impact effortlessly.
            Your platform for seamless communication and connection.{" "}
          </p>
          {/* ------------------------Icon Display---------------------- */}
          <div className="flex">
            <Link>
              <img src={facebook} alt="facebook-icon" />
            </Link>
            <Link>
              <img src={instagram} alt="instagram-icon" />
            </Link>
          </div>
        </div>
        {/* ----------------------------Section 2--------------------- */}
        <div className="">
          <p>Platform</p>
          <p>SMS</p>
          <p>Email</p>
          <p>Fax</p>
          <p>WhatsApp</p>
        </div>
        {/* ----------------------------Section 3-------------------------- */}
        <div className="">
          <p>Information</p>
          <p>About Us</p>
          <p>Pricing</p>
          <p>Getting Started</p>
        </div>
        {/* -------------------------Section 4-------------------------- */}
        <div className="">
          <p>Help</p>
          <p>FAQ</p>
          <p>Talk to Advisor</p>
        </div>
        {/* --------------------------Section 5-------------------------- */}
        <div className="">
          <p>Contact</p>
          <p>200 Middlesex Turnpike #110, Iselin, NJ 08830, United States</p>
          <div className="flex">
            <img src={callIcon} alt="calling-symbol" />
            <p>+1 732-404-0466</p>
          </div>
          <div className="flex">
            <img src={mailicon} alt="Email-symbol" />
            <p>info@pcsionweb.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
