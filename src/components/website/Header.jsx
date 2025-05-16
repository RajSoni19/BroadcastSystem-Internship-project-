import React from 'react'
import Logo from '../../assets/icons/logo.svg'

const Header = () => {
  return (
    <>
    {/* ----------------- main section -------------------- */}
        <div className="flex w-full justify-center  py-[15px]">
          <div className='w-[calc(100%-240px)] flex justify-between items-center'>
    {/* ----------------- logo section -------------------- */}
            <div>
                <a href="#"><img src={Logo} alt="" className='h-10' /></a>
            </div>
            <div>2</div>
            <div>3</div>
          </div>
        </div>
    </>
  )
}

export default Header