// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './rootReducer';

// ---------------------------------------------------------------- Redux Store ----------------------------------------------------------------

const store = configureStore({
    reducer: rootReducer,
});

export default store;
