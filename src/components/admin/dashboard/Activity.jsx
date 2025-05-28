import React from "react";
import ActivityCard from "./ActivityCard";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const areaData = [
    { month: "Jan", sent: 30, received: 20 },
    { month: "Feb", sent: 70, received: 40 },
    { month: "Mar", sent: 40, received: 45 },
    { month: "Apr", sent: 35, received: 35 },
    { month: "May", sent: 40, received: 30 },
    { month: "Jun", sent: 60, received: 35 },
    { month: "Jul", sent: 70, received: 45 },
    { month: "Aug", sent: 65, received: 35 },
    { month: "Sep", sent: 55, received: 30 },
    { month: "Oct", sent: 40, received: 35 },
    { month: "Nov", sent: 20, received: 40 },
    { month: "Dec", sent: 30, received: 30 },
];

const pieData = [
    { name: "Sent", value: 10 },
    { name: "Received", value: 75 },
    { name: "Failed", value: 15 },
    { name: "Scheduled", value: 20 },
];
const SubData = [
    { name: "Subscribed", value: 80 },
    { name: "Unsubscribed", value: 20 },
]

const Activity = () => {
    return (
        <div className="pt-10 grid laptop:grid-cols-2 768:grid-cols-1 gap-6 rounded-lg font-Montserrat">
            {/* --------------------------------------------------------- Activity Chart ------------------------------------------------- */}
            <div className="bg-white flex-1 h-full rounded-lg pl-4 pb-6 pr-4 ">

                <h2 className="text-xl font-medium p-4 pb-16" >Activities</h2>

                <ResponsiveContainer width="100%" height="70%">
                    <AreaChart data={areaData}>
                        <defs>
                            <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="10%" stopColor="#73079D" stopOpacity={1} />
                                <stop offset="90%" stopColor="#73079D" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorReceived" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="10%" stopColor="#007B72" stopOpacity={1} />
                                <stop offset="90%" stopColor="#007B72" stopOpacity={0} />
                            </linearGradient>
                        </defs>

                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />

                        <Area
                            type="monotone"
                            dataKey="sent"
                            stroke="#73079D"
                            fillOpacity={1}
                            fill="url(#colorSent)"
                            name="Messages Sent"
                        />
                        <Area
                            type="monotone"
                            dataKey="received"
                            stroke="#007B72"
                            fillOpacity={1}
                            fill="url(#colorReceived)"
                            name="Messages Received"
                        />
                    </AreaChart>
                </ResponsiveContainer>
                <ActivityCard

                    legends={[
                        { label: "Messages Sent", color: "#73079D" },
                        { label: "Messages Received", color: "#007B72" },
                    ]}
                />
            </div>

            {/* ----------------------------------------------- Pie Chart Cards ------------------------------------- */}
            <div className="grid laptop:grid-cols-1 768:grid-cols-2 mobile:grid-cols-1 gap-6">
                {/* ---------------------------------------------SMS Sent/Received--------------------------------------*/}
                <div className="w-full bg-white rounded-lg p-4">
                    <h2 className="text-xl font-medium p-4 pb-16" >SMS Sent/Received</h2>



                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <defs>
                                <linearGradient id="gradSent" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0%" stopColor="#D7B9FF" />
                                    <stop offset="100%" stopColor="#651086" />
                                </linearGradient>
                                <linearGradient id="gradReceived" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0%" stopColor="#BCE372" />
                                    <stop offset="100%" stopColor="#007B72" />
                                </linearGradient>
                                <linearGradient id="gradFailed" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0%" stopColor="#FF8986" />
                                    <stop offset="100%" stopColor="#9F2D28" />
                                </linearGradient>
                                <linearGradient id="gradScheduled" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0%" stopColor="#F9F871" />
                                    <stop offset="100%" stopColor="#FF7700" />
                                </linearGradient>
                            </defs>

                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                innerRadius={0}
                                outerRadius={100}
                                paddingAngle={0}
                                dataKey="value"
                                stroke=""
                            >
                                <Cell key="Sent" fill="url(#gradSent)" />
                                <Cell key="Received" fill="url(#gradReceived)" />
                                <Cell key="Failed" fill="url(#gradFailed)" />
                                <Cell key="Scheduled" fill="url(#gradScheduled)" />
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                    <ActivityCard
                        legends={[
                            { label: "Sent", color: "#651086" },
                            { label: "Received", color: "#007B72" },
                            { label: "Failed", color: "#9F2D28" },
                            { label: "Scheduled", color: "#FF7700" },

                        ]} />

                </div>

                {/*-------------------------------------------------- SMS Subscribe/Unsubscribe-------------------------------------------- */}
                <div className="w-full bg-white rounded-lg p-4">
                    <h2 className="text-xl font-medium p-4 pb-16" >SMS Subscribe/Unsubscribe</h2>

                    <ResponsiveContainer width='100%' height={250}>
                        <PieChart >
                            <defs>
                                <linearGradient id="Subed" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0%" stopColor="#00DCF0" />
                                    <stop offset="100%" stopColor="#3221A1" />
                                </linearGradient>
                                <linearGradient id="unsubed" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0%" stopColor="#F9F871" />
                                    <stop offset="100%" stopColor="#FF7700" />
                                </linearGradient>

                            </defs>
                            <Pie
                                data={SubData}
                                cx="50%"
                                cy="50%"
                                innerRadius={0}
                                outerRadius={100}
                                paddingAngle={0}
                                dataKey="value"
                                stroke=""
                            >
                                <Cell key="Subscribed" fill="url(#Subed)" />
                                <Cell key="Unsubscribed" fill="url(#unsubed)" />
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                    <ActivityCard
                        legends={[
                            { label: "Subscribe", color: "#FF7700" },
                            { label: "Unsubscribe", color: "#3221A1" },
                        ]} />
                </div>
            </div>
        </div>
    );
};

export default Activity;
