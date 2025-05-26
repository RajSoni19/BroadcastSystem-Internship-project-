import React from 'react';
import RaiseQueryForm from '../../components/admin/RaiseQueryForm';
import { Link } from 'react-router-dom';

const RaiseQuery = () => {
  return (
    <div className='w-full font-Montserrat'>
      {/* Code for Heading */}
      <div className="relative h-18">
        <p className="absolute text-2xl mt-7 font-medium text-black">
          Raise Query
        </p>
      </div>

      <div className="bg-white shadow-md px-[1.5%] py-[6%] mb-[2%] relative rounded-[16px] border border-white">
        
        {/* Code for View Ticket Button */}
        <Link to="/admin/ticket-history-user">
          <button className="absolute top-[26px] right-[1.5%] border border-blue text-blue font-medium px-4 py-2 rounded hover:bg-hoverblue transition-all">
            <p className='text-lg font-medium'>View Ticket History</p>
          </button>
        </Link>

        {/* Code for Form */}
        <div className="mt-[1%]">
          <RaiseQueryForm />
        </div>
      </div>
    </div>
  );
};

export default RaiseQuery;