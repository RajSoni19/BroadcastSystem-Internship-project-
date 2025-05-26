import React from 'react'
import Plusicon from '../../assets/icons/Plus.svg'
import { Link } from 'react-router-dom'

const AddButton = ({content,to,onClick}) => {

    return (
        <div className='font-Montserrat'>
            <button onClick={onClick} className="border bg-blue px-6 py-2.5 text-white font-bold text-[16px] rounded-lg flex"  >
                
                <Link to={to} className="flex">
                <img src={Plusicon} alt='plus' className=' pr-5 ' />
                {content}
                </Link>
            </button>
        </div>
    )
}

export default AddButton

