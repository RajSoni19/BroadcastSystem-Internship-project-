import React from 'react';
import RaiseQueryForm from '../../components/admin/RaiseQueryForm';
import { Link } from 'react-router-dom';
import Header from '../../components/admin/header';

const RaiseQuery = () => {
  return (
    <div className='w-full font-Montserrat'>


       <div className='relative h-20'>

        <p className="absolute desktop:px-1 tablet:px-3.5 mobile:px-3.5 text-2xl mt-[24px]  font-medium text-black">
          Raise Query
          </p>
        
         <header left="Raise Query"></header>
         </div>
          
      
      

      <div className="bg-white drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] px-[1.5%] py-[6%] mb-[2%] relative rounded-lg border border-white">
        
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