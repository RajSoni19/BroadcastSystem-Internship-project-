import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ChatIcon from '../../../assets/icons/ChatIcon.svg';
import { Link } from 'react-router-dom';

const MessageDetailsCard = ({
  title = "Total Messages",
  value = 56,
  bgcolor = 'bg-gradient-to-br from-[#007FFF] to-[#456AB3]',
  linkto = '#',
  max = 100,
}) => {
  const circleRef = useRef(null);
  const shineRef = useRef(null);
  const animationRef = useRef(null);

   
  const radius = 32;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    gsap.set(shineRef.current, { left: '-60%' });
    gsap.to(shineRef.current, {
      left: '110%',
      duration: 2.2,
      ease: 'power1.inOut',
      repeat: -1,
      yoyo: false,
    });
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

  return (
    <Link
      to={linkto}
      className={`relative overflow-hidden font-Montserrat ${bgcolor} rounded-lg p-4 text-white grid tablet:grid-cols-4 mobile:grid-cols-2`}
      onMouseEnter={handleMouseEnter}
      style={{ minHeight: 120 }}
    >
      <div
        ref={shineRef}
        style={{
          position: 'absolute',
          top: 0,
          left: '-60%',
          width: '60%',
          height: '100%',
          background: 'linear-gradient(120deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.45) 50%, rgba(255,255,255,0.05) 100%)',
          filter: 'blur(2px)',
          zIndex: 2,
          pointerEvents: 'none',
          borderRadius: 'inherit',
        }}
      />
      <div className='flex gap-30'>
        <div className="flex flex-col justify-center h-full pl-2 z-10">
          <img src={ChatIcon} alt="chaticon" className="h-[89.45px] w-[100px]" />
          <span className="text-[clamp(16px,1.5vw,24px)] w-full pt-12">{title}</span>
        </div>

        <div className="flex items-center justify-center z-10 relative" style={{ width: 150, height: 150 }}>
          <svg width="150" height="150" className="transform -rotate-90">
            <circle
              cx="75"
              cy="75"
              r={radius}
              stroke="#fff"
              strokeWidth="7"
              fill="none"
              opacity="0.2"
            />
            <circle
              ref={circleRef}
              cx="75"
              cy="75"
              r={radius}
              stroke="#fff"
              strokeWidth="7"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={circumference}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-semibold">{value}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MessageDetailsCard; 