// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------
import { configureStore } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage';
import { persistReducer, persistStore } from 'redux-persist';
import rootReducer from './rootReducer';

// ---------------------------------------------------------------- Persist Config ----------------------------------------------------------------
const persistConfig = {
  key: 'root',
  storage,
//   whitelist: ['auth'], // persist only the auth slice
};

// Wrap the root reducer with persistReducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// ---------------------------------------------------------------- Redux Store ----------------------------------------------------------------
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // required by redux-persist
    }),
});

// Export both store and persistor
export const persistor = persistStore(store);
export default store;
