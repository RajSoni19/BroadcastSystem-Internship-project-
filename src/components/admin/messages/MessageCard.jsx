import React from 'react'

const MessageCard = ({ imgs, title, imgClass = "h-[190.97px] w-[258.29px]", isSelected, onClick }) => {
    const border = isSelected ? 'border-2 border-blue' : 'border-2 border-white'

    return (
        <div
            onClick={onClick}
            className={` cursor-pointer overflow-hidden bg-white py-12 rounded-xl shadow-2xl hover:scale-105 transition-transform
        laptop:h-[350px] laptop:w-[300px] tablet:h-[330px] tablet:w-[230px] mobile:w-[210px] mobile:h-[300px] ${border}`}>
            <img className={`mx-auto ${imgClass}`} src={imgs} alt={title} />
            <span className='mx-auto flex justify-center tablet:mt-7 mobile:mt-2 text-[clamp(18px,2.1vw,24px)]  font-medium'>{title}</span>
        </div>
    )
}

export default MessageCard
