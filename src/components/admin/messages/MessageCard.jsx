import React from 'react'

// {/*----------- MessageCard component displays an image and a title in a styled card for admin message UI -------------*/}
const MessageCard = ({ imgs, title, imgClass = "h-40 w-40"  }) => {
    return (
        // {/*----------- Card container with image and title, uses Tailwind for layout and hover effects -------------*/}
        <div className="bg-white rounded-xl shadow-md overflow-auto p-6 hover:scale-120 hover:text-1xl hover:font-bold  ">
            <img className={`mx-auto ${imgClass}`} src={imgs} />
            <span className='flex justify-center mt-2'>{title}</span>
        </div>
    )
}

// {/*----------- Export MessageCard for use in admin message UI -------------*/}
export default MessageCard
