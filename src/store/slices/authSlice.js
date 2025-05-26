// --------------------------------------------------------------- All imports ---------------------------------------------------------------

import { createSlice } from '@reduxjs/toolkit';

// --------------------------------------------------------------- initialState ---------------------------------------------------------------

const initialState = {
    isAuthenticated: false,
    user: null,
};

// ---------------------------------------------------------------- Auth Slice ----------------------------------------------------------------

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser(state, action) {
            state.user = action.payload;
            console.log("---------------slice", state.user);
            state.isAuthenticated = true;
        },
        logout(state) {
            state.user = null;
            state.isAuthenticated = false;
        },
    },
});

// --------------------------------------------------------------- export --------------------------------------------------------------

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
