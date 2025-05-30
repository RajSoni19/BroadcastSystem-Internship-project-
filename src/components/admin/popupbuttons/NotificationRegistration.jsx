import { useState } from "react";
import React from "react";
// ---------------------------------------------------------Data-------------------------------------------------------
const notifications = [
    {
        name: "Martin Bator",
        employeeId: "MBS-10001",
        email: "martinb@gmail.com",
    },
    {
        name: "Lincoln Vaccaro",
        employeeId: "MBS-10025",
        email: "lincoln@gmail.com",
    },
    {
        name: "Giana Dowart",
        employeeId: "MBS-10016",
        email: "giana@gmail.com",
    },
];

const NotificationRegistration = ({ onClose }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div className='fixed inset-0 right-0 bg-black/30 flex justify-end w-full z-600'>

            <div className="w-[30%] bg-white h-screen font-Montserrat p-4 fixed right-0 top-0 z-500">
                <div className="flex items-center justify-between border-b pb-2 mb-2">
                    <h2 className="text-2xl font-medium">Notifications</h2>
                    <button onClick={onClose} className="text-grey-font text-xl">
                        &times;
                    </button>
                </div>
                <div className="flex text-xs gap-4 mb-4 ">
                    <span className="text-blue border-b-2 border-blue pb-1 cursor-pointer">
                        New Registration <span className="bg-red text-white rounded-full px-2 ml-1">3</span>
                    </span>
                    <span className="text-grey-font cursor-pointer">Recharge Reminder</span>
                    <span className="text-grey-font cursor-pointer">
                        Others <span className="bg-red text-white rounded-full px-2 ml-1">3</span>
                    </span>
                </div>
                <div className="overflow-y-auto h-[calc(100vh_-_110px)]">
                    {notifications.map((notification, index) => (
                        <div
                            key={notification.employeeId}
                            className={`border rounded-lg p-4 mb-3 ${index === 0 ? "border-blue-400" : "border-gray-200"}`}
                        >
                            <div className="font-medium text-lg mb-1">New Registration</div>
                            <div className=" mb-1 text-base">Name: {notification.name}</div>
                            <div className="text-base mb-1">Employee ID: {notification.employeeId}</div>
                            <div className="text-base mb-2">Email: {notification.email}</div>
                            {index === 0 && (
                                <div className="flex gap-2">
                                    <button className="bg-blue text-white px-4 py-1 rounded">Accept</button>
                                    <button className="border border-blue text-blue px-4 py-1 rounded">Reject</button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default NotificationRegistration;