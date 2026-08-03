import React, { useEffect } from "react";
// import {store} from '../Redux/cake/store';
// import { buyCake } from "../Redux/cake/actionCreator";
import { useDispatch, useSelector } from "react-redux";
// import { buyCurd } from "../Redux/curd/curdAction";
import { fetchPosts } from "../Redux/posts/postsActionCreators";
// import { buyCake } from "../Redux/store";

function I() {
    // let value = store.getState()
    // console.log(value)

    // let noOfCakes = useSelector((state) => {
    //     return state.cake.noOfCakes
    // })

    // let noofCurds = useSelector((state) => {
    //     return state.curd.noofCurds
    // })

    let state = useSelector((state)=>{
        return state.posts
    })

    var dispatch = useDispatch()
    // console.log(x)

    useEffect(()=>{
        dispatch(fetchPosts())
    },[])

    return (
        <div>

            {
                state.loading? <h3>Loading</h3>: 
                state.error?<h3>
                    {state.error}</h3>:
                    state.posts.map((post)=>{
                        return (
                            <div key={post.id} style={{ border: '2px solid', margin: '8px' }}>
                                <h4>title: {post.title}</h4>
                                <h4>body: {post.body}</h4>
                            </div>
                        )
                    })
                
            }

        </div>
    )

}

export default I