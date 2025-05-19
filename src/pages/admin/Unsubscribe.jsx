import React from 'react';
import unsubscr from '../../assets/images/Unsub.png';

const Unsubscribe = () => {
    return (
        // {/*-----------------------------------------------------------------Main wrapper covering full screen------------------------------------*/}
        <div className='w-full min-h-screen bg-white flex flex-col items-center justify-center p-6 align-middle'>

            {/*-----------------------------------------------------------------Container for unsubscribe content------------------------------------*/}
            <div className='flex flex-col items-center'>

                {/*-----------------------------------------------------------------Unsubscribe image------------------------------------*/}
                <img src={unsubscr} alt="unsubscribe" className="w-[calc(100%-300px)]  mb-6" />

                {/*-----------------------------------------------------------------Text content container------------------------------------*/}
                <div className='p-6 text-center'>

                    {/*-----------------------------------------------------------------Main heading------------------------------------*/}
                    <p className='font-extrabold text-black font-Montserrat mb-4' style={{ fontSize: "clamp(20px, 3vw, 48px)" }}>
                        We’re Sorry to see you go!
                    </p>

                    {/*-----------------------------------------------------------------Description and info message------------------------------------*/}
                    <p className='text-grey-font text-2xl font-normal mb-6'>
                        If you unsubscribe, you will stop getting our emails. If you changed your mind, <br />
                        simply click the button to keep subscribed.
                    </p>

                    {/*-----------------------------------------------------------------Action buttons (Keep Subscribed / Unsubscribe)------------------------------------*/}
                    <div className='flex justify-center gap-4 flex-wrap'>
                        <button className="bg-tertiary text-white text-lg px-6 py-2 rounded-md font-bold">
                            Keep me Subscribed
                        </button>
                        <button className="border border-tertiary text-tertiary text-lg px-6 py-2 rounded-md font-medium">
                            Unsubscribe
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Unsubscribe;
