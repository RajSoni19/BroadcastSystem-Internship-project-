import React from 'react'
// import Buttons from '../../components/admin/billing_components/Buttons';

const ProgressBar = ({percentage = 70}) => {
     const degree = (percentage / 100) * 360;
  return (
    <div className='bg-white h-[calc(100%-17vh)] w-full mt-[40px] rounded-2xl drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)]'>
        <div className='flex flex-col justify-center items-center gap-[108px] mt-[80px]'>
            <div className="flex items-center justify-center h-[400px] w-[400px] rounded-full bg-white relative">
      {/* -----------------------------Outer Circle with Conic Gradient----------------------------------- */}
      <div
        className="absolute top-0 left-0 h-full w-full rounded-full"
        style={{
          background: `conic-gradient(#2563eb ${degree}deg, #CCECFE80 ${degree}deg)`,
        }}
      ></div>
      {/*---------------------------- Inner white circle to create ring effect----------------------------------- */}
      <div className="h-[300px] w-[300px] bg-white rounded-full flex items-center justify-center z-10 font-Montserrat">
        <span className="text-[120px] font-semibold text-black">{percentage}%</span>
      </div>
    </div>
     <div> <button className='bg-tertiary text-white rounded border border-tertiary h-[50px] w-[132px] font-Montserrat text-lg font-bold'>Close</button></div>
    </div>
        </div>
      
  

  )
}

export default ProgressBar
