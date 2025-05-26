import React from 'react'

// {/*----------- MessageCard component displays an image and a title in a styled card for admin message UI -------------*/}
const MessageCard = ({ imgs, title, imgClass = "h-[190.97px] w-[258.29px]",border="border-2 border-white"  }) => {
    return (
        // {/*----------- Card container with image and title, uses Tailwind for layout and hover effects -------------*/}
        <div className={`bg-white py-12 rounded-xl shadow-2xl   hover:scale-120 hover:text-3xl hover:font-bold  h-[350px] w-[300px] ${border}`}>
            <img className={`mx-auto  ${imgClass}`} src={imgs} />
            <span className='mx-auto flex justify-center mt-8 h-[29px] w-[53px] text-2xl font-medium'>{title}</span>
        </div>
    )
}

// {/*----------- Export MessageCard for use in admin message UI -------------*/}
export default MessageCard
