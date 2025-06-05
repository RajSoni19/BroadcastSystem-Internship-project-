import React from 'react'
import Plusicon from '../../assets/icons/Plus.svg'
import { Link } from 'react-router-dom'

const AddButton = ({content,to,onClick}) => {

    return (
        <div className=' font-Montserrat '>
            <button onClick={onClick} className=" w-full border !bg-blue px-6 py-2.5 text-white font-bold rounded-lg flex justify-center "  >
                
                <Link to={to} className="flex gap-2 ">
                <img src={Plusicon} alt='plus' className=' h-5 w-6 flex items-center justify-center' />
                {content}
                </Link>
            </button>
        </div>
    )
}

export default AddButton

