// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import ticketHistoryReducer from './slices/raiseQuerySlice';

const rootReducer = combineReducers({
    auth: authReducer,
    tickethistory: ticketHistoryReducer,
});

export default rootReducer;
