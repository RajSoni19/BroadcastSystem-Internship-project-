import React from 'react'

const HomePage = () => {
  return (
    <>
    <div className='flex justify-center p-[2%] w-full h-full mb-5'>
        <div className='bg-amber-200 w-full h-full mb-5 '>
            <div className='bg-white w-full h-[40%] rounded flex py-2'>
                <div className='bg-green-200 w-full'></div>
            </div>
            <div className='bg-white w-full h-[50%] rounded flex py-2'>
                <div className='bg-red-200 w-[65%]'></div>
                <div className='bg-red-300 w-[35%]'></div>
            </div>
            <div className='bg-white w-full h-[50%] rounded flex py-2'>
                <div className='bg-blue-200 w-[50%]'></div>
                <div className='bg-blue-300 w-[50%]'></div>
            </div>
            <div className='bg-white w-full h-[50%] rounded flex py-2'>
                <div className='bg-green-200 w-full flex flex-col p-4'>
                    <div>Title</div>
                    <div className='w-full gap-2 flex justify-center'>
                        <ul className='gap-5 flex'>
                            <li className='w-65 h-75 bg-white rounded-2xl'></li>
                            <li className='w-65 h-75 bg-white rounded-2xl'></li>
                            <li className='w-65 h-75 bg-white rounded-2xl'></li>
                            <li className='w-65 h-75 bg-white rounded-2xl'></li>
                            <li className='w-65 h-75 bg-white rounded-2xl'></li>
                        </ul>

                    </div>
                </div>

            </div>

        </div>

    </div>
    </>
    
  )
}

export default HomePage