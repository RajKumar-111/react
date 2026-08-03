import React, { useEffect, useReducer } from 'react'

var I = () => {


let initialState = {
        loading: false,
        posts: [],
        error: null
    }

let postReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'FETCH_POSTS_REQ':
            return {
                    ...state,
                    loading: true
            }
            break
        case 'FETCH_POSTS_SUCCESS':
            return {
                ...state,
                posts: action.payload,
                loading: false
            }
            break
        case 'FETCH_POSTS_FAILURE':
            return {
                ...state,
                error: action.payload,
                loading: false
            }
            break
        default:
            return state
        }
    }

let [state, dispatch] = useReducer(postReducer, initialState)

useEffect(()=>{

    console.log('effect')

    dispatch({type: 'FETCH_POSTS_REQ'})

    fetch('https://jsonplaceholder.typicode.com/posts')
    .then((res)=>{
        return res.json()
    }).then((data)=>{
        // console.log(data)
        dispatch({type:'FETCH_POSTS_SUCCESS',payload: data})
        
    }).catch((error)=>{
        dispatch({type:'FETCH_POSTS_FAILURE',payload: error})

    })
},[])


    return (
        <div>
            <h3>Reducer</h3>
            {
                state.loading ? <h3>Loading</h3> : state.error ? <h3>{state.error.message}</h3> :

                    state.posts.map((post) => {
                        return <div key={post.id} style={{ border: '2px solid', margin: '8px' }}>
                            <h4>title: {post.title}</h4>
                            <h4>body: {post.body}</h4>
                        </div>
                    })


            }
        </div>
    )
}

export default I
