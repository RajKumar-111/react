
import {configureStore} from '@reduxjs/toolkit';
import cakeReducer from './slices/cakeSlice.js'
import curdReducer from './slices/curdSlice.js';
import postsReducer from './slices/postsSlice.js';

export let store = configureStore({
    reducer:{
        cake: cakeReducer,
        curd: curdReducer,
        posts: postsReducer
    }
})

