import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'

let initialState={
    loading: false,
    posts: [],
    error: null
}


export let fetchPosts = createAsyncThunk('posts',
    async()=>{
        let res = await axios.get('https://jsonplaceholder.typicode.com/posts')
        return res.data
})


let postsSlice = createSlice({
    name: 'posts',
    initialState: initialState,
    reducers: {},
    extraReducers: (builder)=>{
        builder.addCase(fetchPosts.pending, (state)=>{
            state.loading = true
        });
        builder.addCase(fetchPosts.fulfilled,(state,action)=>{
            state.loading = false;
            state.posts = action.payload

        });
        builder.addCase(fetchPosts.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.error.message

        });

    }
})


export default postsSlice.reducer