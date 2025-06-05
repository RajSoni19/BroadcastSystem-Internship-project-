// --------------------------------------------------------------- All imports ---------------------------------------------------------------

import { createSlice } from '@reduxjs/toolkit';

// --------------------------------------------------------------- initialState ---------------------------------------------------------------

const initialState = {
  ticketHistory: null,
};

// ---------------------------------------------------------------- Slice For Get All ticket history Data ----------------------------------------------------------------
const ticketHistorySlice = createSlice({
    name: 'tickethistory',
    initialState,
    reducers: {
      setTicketHistory(state, action) {
        state.ticketHistory = action.payload;
      },
    },
});



export const {setTicketHistory} = ticketHistorySlice.actions;

export default ticketHistorySlice.reducer;