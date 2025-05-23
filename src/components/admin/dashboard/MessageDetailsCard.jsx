// import React, { useRef } from 'react';
// import gsap from 'gsap';
// import ChatIcon from '../../../assets/icons/ChatIcon.svg';
// import { Link } from 'react-router-dom';

// const MessageDetailsCard = ({
//   title = "Total Messages",
//   value = 56,
//   bgcolor = 'bg-gradient-to-br from-[#007FFF] to-[#456AB3]',
//   linkto = '#',
//   max = 100,
// }) => {
//   const circleRef = useRef(null);
//   const shineRef = useRef(null);
//   const animationRef = useRef(null);

//   const radius = 32;
//   const circumference = 2 * Math.PI * radius;

//   //------------------------------------------------------------------------------------ Hover Animation-----------------------------------------------------------------
//   const handleMouseEnter = () => {
//     // ----------------------------------------------------------------------------------Progress Bar--------------------------------------------------------------------
//     animationRef.current = gsap.fromTo(
//       circleRef.current,
//       { strokeDashoffset: circumference },
//       {
//         strokeDashoffset: circumference * (1 - value / max),
//         duration: 1.2,
//         ease: 'power2.out',
//       }
//     );
//     // ------------------------------------------------------------------------------------Animatation----------------------------------------------------------------------
//     gsap.fromTo(
//       shineRef.current,
//       { left: '-60%' },
//       {
//         left: '110%',
//         duration: 1.3,
//         ease: 'power1.inOut',
//         clearProps: 'left'
//       }
//     );
//   };

//   return (
//     <Link
//       to={linkto}
//       className={`relative overflow-hidden font-Montserrat ${bgcolor} rounded-lg p-4 text-white flex items-center justify-between w-full transition-shadow`}
//       onMouseEnter={handleMouseEnter}
//       style={{ minHeight: 120 }}
//     >
//       {/*--------------------------------------------------------------Animation Effect--------------------------------------------------------------------------- */}
//       <div
//         ref={shineRef}
//         style={{
//           position: 'absolute',
//           top: 0,
//           left: '100%',
//           width: '100%',
//           height: '100%',
//           background: 'linear-gradient(120deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.45) 150%, rgba(255,255,255,0.05) 100%)',
//           filter: '',
//           zIndex: 2,
//           pointerEvents: 'none',
//           // borderRadius: 'inherit',
//         }}
//       />
//       {/* -------------------------------------------------------------------Left: Icon and Title ----------------------------------------------------------------------*/}
//       <div className="flex flex-col justify-center h-full pl-2 z-10">
//         <img src={ChatIcon} alt="chaticon" className="h-[89.45px] w-[100px] " />
//         <span className="text-2xl pt-12 ">{title}</span>
//       </div>
//       {/* --------------------------------------------------------------Right: Number and Animated Circle --------------------------------------------------------------*/}
//       <div className="relative flex items-center justify-center z-10 " style={{ width: 80, height: 80 }}>
//         <svg width="80" height="80" className="absolute top-0 left-0">
//           <circle
//             cx="40"
//             cy="40"
//             r={radius}
//             stroke="#fff"
//             strokeWidth="7"
//             fill="none"
//             opacity="0.2"
//           />
//           <circle
//             ref={circleRef}
//             cx="40"
//             cy="40"
//             r={radius}
//             stroke="#fff"
//             strokeWidth="7"
//             fill="none"
//             strokeDasharray={circumference}
//             strokeDashoffset={circumference}
//             strokeLinecap="round"
//           />
//         </svg>
//         <span className="absolute text-2xl ">{value}</span>
//       </div>
//     </Link>
//   );
// };

// export default MessageDetailsCard;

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

  // const handleMouseLeave = () => {
  //   if (animationRef.current) animationRef.current.kill();
  //   gsap.set(circleRef.current, { strokeDashoffset: circumference });
  // };

  return (
    <Link
      to={linkto}
      className={`relative overflow-hidden font-Montserrat ${bgcolor} rounded-lg p-4 text-white flex items-center justify-between w-full transition-shadow`}
      onMouseEnter={handleMouseEnter}
      // onMouseLeave={handleMouseLeave}
      style={{ minHeight: 120 }}
    >
      {/*--------------------------------------------------------------Animation Effect--------------------------------------------------------------------------- */}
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
      {/* -------------------------------------------------------------------Left: Icon and Title ----------------------------------------------------------------------*/}
      <div className="flex flex-col justify-center h-full pl-2 z-10">
        <img src={ChatIcon} alt="chaticon" className="h-[89.45px] w-[100px] " />
        <span className="text-2xl pt-12 ">{title}</span>
      </div>
      {/* --------------------------------------------------------------Right: Number and Animated Circle --------------------------------------------------------------*/}
      <div className="relative flex items-center justify-center z-10 " style={{ width: 80, height: 80 }}>
        <svg width="80" height="80" className="absolute top-0 left-0">
          <circle
            cx="40"
            cy="40"
            r={radius}
            stroke="#fff"
            strokeWidth="7"
            fill="none"
            opacity="0.2"
          />
          <circle
            ref={circleRef}
            cx="40"
            cy="40"
            r={radius}
            stroke="#fff"
            strokeWidth="7"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute text-2xl ">{value}</span>
      </div>
    </Link>
  );
};

export default MessageDetailsCard;