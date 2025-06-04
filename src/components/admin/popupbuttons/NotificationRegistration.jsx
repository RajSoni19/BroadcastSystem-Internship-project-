import ProfilePic1 from "../../../assets/icons/ProfilePic1.svg";
import ProfilePic2 from "../../../assets/icons/ProfilePic2.svg";
import { useState } from "react";
import closeicon from '../../../assets/icons/close.svg'

// ---------------------------------------------------------Data-------------------------------------------------------
const registrationNotifications = [
    {
        id: 1,
        name: "Martin Bator",
        employeeId: "MBS-10001",
        email: "martinb@gmail.com",
        type: "registration"
    },
    {
        id: 2,
        name: "Lincoln Vaccaro",
        employeeId: "MBS-10025",
        email: "lincoln@gmail.com",
        type: "registration"
    },
    {
        id: 3,
        name: "Giana Dowart",
        employeeId: "MBS-10016",
        email: "giana@gmail.com",
        type: "registration"
    },
];

const rechargeNotifications = [
    {
        id: 4,
        message: "Your current account balance is $ 10.00. Please recharge your account balance.",
        type: "recharge",
        action: "Add Balance",
        profImage1: ProfilePic1
    }
];

const otherNotifications = [
    {
        id: 5,
        user: "Jaydon Hervilz",
        message: "requests access to Test Broadcast List.",
        action: "Grant Access",
        type: "access",
        profImage: ProfilePic1
    },
    {
        id: 6,
        user: "Marley Saris",
        message: "requests access to WhatsApp Channel.",
        action: "Grant Access",
        type: "access",
        profImage: ProfilePic2
    },
    {
        id: 7,
        message: "Update on your Ticket ID: 001",
        action: "View Ticket",
        type: "ticket",
        profImage: ProfilePic1
    },
    {
        id: 8,
        user: "Martin Septimus",
        message: "requests access to SMS Channel.",
        type: "access",
        profImage: ProfilePic2
    },
    {
        id: 9,
        user: "Ashlynn George",
        message: "requests access to Email Channel.",
        type: "access",
        profImage: ProfilePic1
    },
    {
        id: 10,
        user: "Cooper Kenter",
        message: "requests access to WhatsApp Channel.",
        type: "access",
        profImage: ProfilePic2
    }
];

// ---------------------------------------------------------Onclick-------------------------------------------------------
const NotificationRegistration = ({ onClose }) => {
    const [activeTab, setActiveTab] = useState('registration');

    const handleTabClick = (tabName) => {
        setActiveTab(tabName);
    };
    // ----------------------------------------------------------------New Notification-----------------------------------------------------------
    const renderRegistrationNotifications = () => (
        <div className="overflow-y-auto h-[calc(100vh_-_110px)]">
            {registrationNotifications.map((notification, index) => (
                <div
                    key={notification.id}
                    className={`border rounded-lg p-4 mb-3 ${index === 0 ? "border-blue-400" : "border-gray-200"}`}
                >
                    <div className="font-medium text-lg mb-1">New Registration</div>
                    <div className="mb-1 text-base">Name: {notification.name}</div>
                    <div className="text-base mb-1">Employee ID: {notification.employeeId}</div>
                    <div className="text-base mb-2">Email: {notification.email}</div>
                    {index === 0 && (
                        <div className="flex gap-2">
                            <button className="bg-blue-500 text-white px-4 py-1 rounded ">Accept</button>
                            <button className="border border-blue-500 text-blue-500 px-4 py-1 rounded ">Reject</button>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
    // --------------------------------------------------------------Recharge Notification-----------------------------------------------------------
    const renderRechargeNotifications = () => (
        <div className="overflow-y-auto h-[calc(100vh_-_110px)]">
            {rechargeNotifications?.map((notification) => (
                <div key={notification.id} >
                    <div className="flex items-start gap-3">
                        <img
                            src={notification?.profImage1}
                            alt="Profile"
                            className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className="flex-1">
                            <div className=""></div>
                            <div className="text-base mb-3">{notification.message}</div>
                            <button className="bg-blue text-white px-4 py-2 rounded">
                                {notification.action}
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
    // -------------------------------------------------------------------Other Notification-----------------------------------------------------------
    const renderOtherNotifications = () => (
        <div className="overflow-y-auto h-[calc(100vh_-_110px)]">
            {otherNotifications.map((notification) => {
                return (

                    <div key={notification.id} className="border rounded-lg p-4 mb-3 border-bordercolor">
                        <div className="flex items-start gap-3">
                            <img
                                src={notification.profImage}
                                alt="Profile"
                                className="w-8 h-8 rounded-full object-cover "
                            />
                            <div className="flex-1">
                                <div className="text-base mb-2">
                                    {notification.user && (
                                        <span className="">{notification.user} </span>
                                    )}
                                    {notification.message}
                                </div>
                                {notification.action && (
                                    <button className="text-blue-500 text-sm cursor-pointer">
                                        {notification.action}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                )
            }
            )}
        </div>
    );

    const getNotificationCount = (type) => {
        switch (type) {
            case 'registration':
                return registrationNotifications.length;
            case 'recharge':
                return rechargeNotifications.length;
            case 'others':
                return otherNotifications.length;
            default:
                return 0;
        }
    };

    return (
        <div className="fixed inset-y-0 right-0 bg-black/30 flex justify-end  z-50 w-full" onClick={(e) => {
            {/*---------------------------------------------------------------------close modal when clicking outside---------------------------------------------*/ }
            if (e.target === e.currentTarget) {
                onClose();
            }
        }}>

            <div className="laptop:w-[30%] 768:w-[40%] mobile:w-[85%] bg-white h-screen font-Montserrat p-4">
                <div className="flex items-center justify-between border-b pb-2 mb-2">
                    <h2 className="text-2xl font-medium">Notifications</h2>
                    <img src={closeicon} onClick={onClose} className="cursor-pointer" />
                </div>

                <div className="flex text-xs gap-4 mb-4">
                    <span
                        className={`cursor-pointer pb-1 ${activeTab === 'registration'
                            ? 'text-blue border-b-2 border-blue'
                            : 'text-grey-font '
                            }`}
                        onClick={(e) => { handleTabClick('registration'); e.preventDefault() }}>
                        New Registration
                        <span className="bg-red text-white rounded-full px-2 ml-1">
                            {getNotificationCount('registration')}
                        </span>
                    </span>

                    <span
                        className={`cursor-pointer pb-1 ${activeTab === 'recharge'
                            ? 'text-blue border-b-2 border-blue'
                            : 'text-gray-500 '
                            }`}
                        onClick={() => handleTabClick('recharge')}
                    >
                        Recharge Reminder
                    </span>

                    <span
                        className={`cursor-pointer pb-1 ${activeTab === 'others'
                            ? 'text-blue-500 border-b-2 border-blue'
                            : 'text-grey-font '
                            }`}
                        onClick={() => handleTabClick('others')}
                    >
                        Others
                        <span className="bg-red text-white rounded-full px-2 ml-1">
                            {getNotificationCount('others')}
                        </span>
                    </span>
                </div>

                {activeTab === 'registration' && renderRegistrationNotifications()}
                {activeTab === 'recharge' && renderRechargeNotifications()}
                {activeTab === 'others' && renderOtherNotifications()}
            </div>
        </div>
    );
};

export default NotificationRegistration;
