import React from 'react'

// {/*----------- MessageCard component displays an image and a title in a styled card for admin message UI -------------*/}
const MessageCard = ({ imgs, title, imgClass = "h-[190.97px] w-[258.29px]",border="border-2 border-white"  }) => {
    return (
        // {/*----------- Card container with image and title, uses Tailwind for layout and hover effects -------------*/}
        <div className='w-full'>
        <div className={`overflow-hidden bg-white py-12 rounded-xl shadow-2xl   hover:scale-120 hover:text-3xl hover:font-bold  1750:w-[300px] 
          ${border}`}>
            <img className= {` mx-auto  ${imgClass}`} src={imgs} />
            <span className='mx-auto flex justify-center  tablet:mt-7 mobile:mt-2  text-[clamp(18px,2.2vw,24px)] font-medium'>{title}</span>  
        </div>
        </div>
    )
}
// h-[29px] w-[53px]
// {/*----------- Export MessageCard for use in admin message UI -------------*/}
export default MessageCard


// laptop:h-[350px] laptop:w-[300px]  tablet:h-[330px] tablet:w-[230px] mobile:w-[210px] mobile:h-[300px]