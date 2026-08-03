import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPosts } from '../toolkit/slices/postsSlice'

function I() {
    

    let {loading, posts, error} = useSelector(state => state.posts)


    let dispatch = useDispatch()

    useEffect(()=>{
        dispatch(fetchPosts())
    }, [dispatch])

    return (
        <div>
            <h3>Api Calls</h3>
            {
                loading ? <h3>Loading</h3>:
                error ? <h3>{error?.message || error}</h3>:
                posts.map((post)=>{
                    return (
                        <div key = {post.id} style={{border: '2px solid', margin: '8px'}}>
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

