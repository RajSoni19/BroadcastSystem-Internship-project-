import React from "react";
import ContactUsForm from "../../components/admin/ContactUs/ContactUsForm";
import ContactUsAddress from "../../components/admin/ContactUs/ContactUsAddress";
import Map from "../../assets/images/Map.png";
import LocationIcon from "../../assets/images/Vector.png";

const ContactUs = () => {
    return (
        <>
            <div className="flex flex-col md:flex-row p-10 h-[90%] shadow-xl w-full bg-white border-gray-400 justify-center items-start gap-6">
                <div className="w-full md:w-1/2 z-10">
                    <ContactUsForm />
                </div>

                <div className="relative w-full md:w-1/2 flex justify-center items-center">
                    <div className="absolute top-[-4%] right-[3%] w-[50%] h-[50%] bg-gradient-to-br from-[#00DCF0] to-[#3221A1]  z-0"></div>

                    <div className="relative w-full h-full p-4 z-10">
                        <div className="w-[100%]  ">
                            <img src={Map} className="h-[50%]"></img>
                        </div>
                    </div>
                </div>
                <div className="">
                    <div className="flex flex-col md:flex-row justify-center items-center gap-4 w-full">
                        <ContactUsAddress
                            img={LocationIcon}
                            title="Param Consulting Services Inc. (USA) - Headquarters"
                            details="200 MIDDLESEX ESSEX TPK., SUITE 110, ISELIN, NJ. 08830
                                    Telephone: +1 732 404 0466
                                    FAX: +1 732 404 0422
                                    Email: info@pcsionweb.com"
                         />
                    </div>
                    <div className="flex flex-col md:flex-row justify-center items-center gap-4 w-full">
                        <ContactUsAddress
                            img={LocationIcon}
                            title="Param Consulting Services Inc. (INDIA)"
                            details="707-710 Everest Onyx, Nr. Sterling Hospital, Opp.
                                    INOX Multiplex, Race Course, Vadodara - 390 007
                                    Telephone: +91-265-2466950
                                    Email: info@pcsionweb.com"
                        />
                    </div>
                    <div className="flex flex-col md:flex-row justify-center items-center gap-4 w-full">
                        <ContactUsAddress
                            img={LocationIcon}
                            title="Param Consulting Services Inc. (Canada)"
                            details="84 REDKEY DR. , MARKHAM, ONTARIO
                                    CANADA, L3S 4R6
                                    Telephone:(C) : 647-833-7205
                                    Telephone:(R) : 905-604-0647
                                    Email: info@pcsionweb.com"
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

export default ContactUs;
