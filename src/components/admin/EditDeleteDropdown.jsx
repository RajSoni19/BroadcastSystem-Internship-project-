import React from 'react'

const EditDeleteDropdown = (text) => {

    return (
        <div>
            {openDropdown === index && (
                <div className="absolute right-2 top-8 z-10 w-40 bg-[#ECF7FE] rounded shadow">
                    <Link to="/admin/EditContact"
                        className="block w-full text-left px-4 py-2 hover:bg-[#CCECFE]"
                    >
                        
                    </Link>
                    <button className="w-full text-left px-4 py-2 text-red-600 hover:bg-[#CCECFE]">
                        
                    </button>
                </div>
            )}
        </div>
    )
}

export default EditDeleteDropdown