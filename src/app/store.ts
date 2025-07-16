import { configureStore } from '@reduxjs/toolkit'
import { api } from '../features/api/apiSlice.ts'
import counterReducer from '../features/api/counterSlice';
import snackbarReducer from 'features/api/snackbarReducer.js';
import { externalApi } from 'features/api/externalSlice.ts';



export const store = configureStore({
  reducer: {
    [api.reducerPath]:api.reducer,
    [externalApi.reducerPath]:externalApi.reducer,
    counter:counterReducer,
    snackbar:snackbarReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware).concat(externalApi.middleware),
    
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
