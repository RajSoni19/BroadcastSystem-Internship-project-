import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ChatIcon from '../../../assets/icons/ChatIcon.svg';
import { Link } from 'react-router-dom';
import stoneOneImage from '../../../assets/images/Stone1.png';
import stoneTwoImage from '../../../assets/images/Stone2.png';

const MessageDetailsCard = ({ title = "Total Messages", value = 56, bgcolor = 'bg-gradient-to-br from-[#007FFF] to-[#456AB3]',
  linkto = '/', max = 100, }) => {
  const circleRef = useRef(null);
  const cardRef = useRef(null);
  const animationRef = useRef(null);
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
 useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power1.out' }
    );
  }, []);

  const handleMouseEnter = () => {
    animationRef.current = gsap.fromTo(
      circleRef.current,
      { strokeDashoffset: circumference },
      {
        strokeDashoffset: circumference * (1 - value / max),
        duration: 1.2,
        ease: 'power2.out',
      }
    );
  };
 const stoneOneStyle = {
    height: '100px',
    width: '170px',
    position: 'absolute',
    marginLeft: '30px',
    marginTop: '-10px',
    opacity: 0.4,
    filter: 'blur(40px)',
    animation: 'movingObjectOne 10s infinite',
  };

  const stoneTwoStyle = {
    height: '100px',
    width: '170px',
    position: 'absolute',
    marginLeft: '180px',
    opacity: 0.4,
    filter: 'blur(40px)',
    animation: 'movingObjectTwo 10s infinite',
  };
const keyframeStyles = `
    @keyframes movingObjectOne {
      0%   { left: 0px; top: 0px; }
      25%  { left: 175px; top: 0px; }
      50%  { left: 175px; top: 125px; }
      75%  { left: 0px; top: 0px; }
      100% { left: 0px; top: 0px; }
    }

    @keyframes movingObjectTwo {
      0%   { left: 0px; top: 0px; }
      25%  { left: -175px; top: 0px; }
      50%  { left: -175px; top: -120px; }
      75%  { left: 0px; top: 0px; }
      100% { left: 0px; top: 0px; }
    }`  ;
  

  return (
    <Link
      to={linkto}
      className={`font-Montserrat ${bgcolor}  768:w-[372px] mobile:w-[360px] max-w-[100%]  gap-6  rounded-lg p-4 text-white`}
      onMouseEnter={handleMouseEnter} ref={cardRef}
    >
      <style>{keyframeStyles}</style>
      <img src={stoneOneImage} alt="" style={stoneOneStyle} className="absolute" />
      <img src={stoneTwoImage} alt="" style={stoneTwoStyle} className="absolute" />
      <div className='flex gap-15'>
        <div className="flex w-full flex-col justify-center h-full pl-2 ">
          <img src={ChatIcon} alt="chaticon" className="h-[89.45px] w-[100px]" />
          <span className="text-[clamp(16px,1.5vw,24px)] font-ml w-[200px] pt-12">{title}</span>
        </div>

        <div className="flex items-center justify-center 768:-ml-25 mobile:-ml-32  z-10 relative" style={{ width: 200, height: 200 }}>
          <svg width="200" height="200" className="transform -rotate-90 ">
            <circle
              cx="100"
              cy="100"
              r={radius}
              stroke="#fff"
              strokeWidth="10"
              fill="none"
              opacity="0.2"
            />
            <circle
              ref={circleRef}
              cx="100"
              cy="100"
              r={radius}
              stroke="#fff"
              strokeWidth="10"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={circumference}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[clamp(30px,2vw,40px)] font-semibold">{value}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MessageDetailsCard; 
