import React from 'react'
import Buttons from '../../components/admin/billing_components/Buttons';
import { Link } from 'react-router-dom';

const ProgressBar = ({ percentage = 70 }) => {
  const degree = (percentage / 100) * 360;
  return (
    <div className="bg-white h-[calc(100%-17vh)] w-full mt-[40px] rounded-2xl drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)]">
      <div className="flex flex-col justify-center items-center gap-[108px] mt-[80px]">
        <div className="relative h-[400px] w-[400px] flex items-center justify-center">
          {/* -------------------------- Circle  ----------------------------- */}
          <svg
            className="absolute top-0 left-0"
            width="400"
            height="400"
            viewBox="0 0 400 400"
          >
            <circle
              cx="200"
              cy="200"
              r="180"
              stroke="#CCECFE80"
              strokeWidth="40"
              fill="none"
            />
            <circle
              cx="200"
              cy="200"
              r="180"
              stroke="#2563eb"
              strokeWidth="40"
              fill="none"
              strokeDasharray={2 * Math.PI * 180}
              strokeDashoffset={2 * Math.PI * 180 * (1 - percentage / 100)}
              strokeLinecap="round"
              transform="rotate(-90 200 200)"
            />
          </svg>

          {/* ----------------------------- Inner Circle Content --------------------------- */}
          <div className="h-[300px] w-[300px] bg-white rounded-full flex items-center justify-center z-10 font-Montserrat">
            <span className="text-[120px] font-semibold text-black">
              {percentage}%
            </span>
          </div>
        </div>

        <div>
         <Link to="/admin/message-1">
          <button className="bg-tertiary text-white rounded border border-tertiary h-[50px] w-[132px] font-Montserrat text-lg font-bold">
            Close
          </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
