import { FETCH_POSTS_FAILURE, FETCH_POSTS_REQ, FETCH_POSTS_SUCCESS } from "./postsActionTypes"
import axios from 'axios'


var fetchPostsRequest = ()=>{
    return {
        type: FETCH_POSTS_REQ
    }
}

var fetchPostsSuccess = (posts)=>{
    return {
        type: FETCH_POSTS_SUCCESS,
        payload: posts
    }
}

var fetchPostsFailure = (err)=>{
    return {
        type: FETCH_POSTS_FAILURE,
        payload: err
    }
}


export var fetchPosts = ()=> {
    return(dispatch) =>{
        dispatch(fetchPostsRequest)
        axios.get('https://jsonplaceholder.typicode.com/posts')
            .then((res)=>{
                console.log(res.data)
                dispatch(fetchPostsSuccess(res.data))
            }).catch((err)=>{
                console.log(err)
                dispatch(fetchPostsFailure(err.message))
            })
    }
}