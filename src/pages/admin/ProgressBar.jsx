import React from 'react';
import { Link } from 'react-router-dom';

const ProgressBar = ({ percentage = 70 }) => {
  const radius = 180;
  const strokeWidth = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - percentage / 100);

  return (
    <div className="bg-white mt-10 h-[calc(100vh-18vh)] w-full laptop:rounded-2xl flex items-center justify-center px-4 drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)]">
      <div className="flex flex-col items-center justify-center gap-16 py-10">
        {/* ------------------------------Progress Circle------------------------------ */}
        <div className="relative mobile:h-[250px] mobile:w-[250px] 440:h-[346px] 440:w-[346apx] tablet:h-[400px] tablet:w-[400px] flex items-center justify-center">
          <svg
            className="absolute top-0 left-0"
            width="100%"
            height="100%"
            viewBox="0 0 400 400"
          >
            <circle
              cx="200"
              cy="200"
              r="180"
              stroke="#CCECFE80"
              strokeWidth={strokeWidth}
              fill="none"
            />
            <circle
              cx="200"
              cy="200"
              r="180"
              stroke="#2563eb"
              strokeWidth={strokeWidth}
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              transform="rotate(-90 200 200)"
            />
          </svg>

          {/* -------------------------------------------Inner Circle----------------------------------------- */}
          <div className="mobile:h-[160px] mobile:w-[160px] 440:h-[220px] 440:w-[220px] tablet:h-[300px] tablet:w-[300px] bg-white rounded-full flex items-center justify-center z-10 font-Montserrat">
            <span className="mobile:text-[40px] 440:text-[64px] tablet:text-[120px] font-ml text-black">
              {percentage}%
            </span>
          </div>
        </div>

        {/* -------------------------------------------Close Button----------------------------- */}
        <Link to="/admin/messages">
          <button className="bg-tertiary text-white rounded border border-tertiary mobile:h-[36px] mobile:w-[100px] 440:h-[50px] 440:w-[132px] font-Montserrat text-[clamp(16px,2.5vw,18px)] 440:text-lg font-bold">
            Close
          </button>
        </Link>
      </div>
    </div>
  );
};

export default ProgressBar;

