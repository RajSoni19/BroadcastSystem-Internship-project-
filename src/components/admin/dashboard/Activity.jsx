import React from "react";
import ActivityCard from "./ActivityCard";
import { Link } from "react-router-dom";

const Activity = () => {
    return (
        <>
            <div className=" pt-10 flex laptop:flex-row 426:flex-col gap-6 rounded-lg font-Montserrat">
                <div className="bg-white flex-1 rounded-lg">
                    
                    <ActivityCard title="Activities"
                        legends={[
                            { label: "Messages Sent", color: "#5D0084" },
                            { label: "Messages Received", color: "#007E80" },
                        ]}
                    />
                    
                </div>

                <div className="flex laptop:flex-col mobile:flex-col gap-6 ">
                    <div className="h-[] w-full bg-white  rounded-lg">
                        <ActivityCard title="SMS Sent/Received"
                            legends={[
                                { label: "Sent", color: "#7E22CE" },
                                { label: "Received", color: "#0F766E" },
                                { label: "Failed", color: "#DC2626" },
                                { label: "Scheduled", color: "#FBBF24" },
                            ]}
                        />
                    </div>
                    <div className="h-[] w-full bg-white  rounded-lg">
                        <ActivityCard title="SMS Subscribe/Unsubscribe"
                            legends={[
                                { label: "Subscribe", color: "#F59E0B" },
                                { label: "Unsubscribe", color: "#2563EB" },
                            ]}
                        />
                    </div>
                </div>
            </div>

        </>
    );
};

export default Activity;
