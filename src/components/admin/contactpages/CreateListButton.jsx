import React from 'react'
import PlusIcon from '../../../assets/icons/Plus.svg'

const CreateListButton = () => {
  return (
    <div>
      <div className="py-[34px] w-full flex justify-end pr-4">
        <button className="flex items-center gap-2 border bg-blue-600 px-[24px] py-[10px] text-white font-bold text-[16px] rounded-[5px]">
          <img src={PlusIcon} alt='plus' className="w-4 h-4" />
          Create List
        </button>
      </div>
    </div>
  )
}

export default CreateListButton
