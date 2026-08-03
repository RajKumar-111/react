
import {configureStore} from '@reduxjs/toolkit';
import cakeReducer from './slices/cakeSlice.js'
import curdReducer from './slices/curdSlice.js';

export let store = configureStore({
    reducer:{
        cake: cakeReducer,
        curd: curdReducer
    }
})

