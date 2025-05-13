// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { useNavigate } from 'react-router-dom';

const NotFound = () => {

    // --------------------------------------------------------------- hooks & variables ---------------------------------------------------------------

    const navigate = useNavigate();

    return (
        <div className="h-full w-full flex items-center justify-center bg-gray-100 px-6">
            <div className="text-center max-w-md">
                <h1 className="text-[100px] font-family-montserrat font-extrabold text-primary">404</h1>
                <h2 className="text-2xl font-semibold text-black font-family-montserrat mb-2">Page Not Found</h2>
                <p className="text-gray-500 mb-6 font-family-montserrat">
                    Sorry, the page you're looking for doesn't exist or has been moved.
                </p>
                <button
                    onClick={() => navigate('/')}
                    className="px-6 py-3 bg-primary text-white rounded-md text-sm font-family-montserrat hover:bg-[#221186] transition-all"
                >
                    Back to Home
                </button>
            </div>
        </div>
    );
};

export default NotFound;
