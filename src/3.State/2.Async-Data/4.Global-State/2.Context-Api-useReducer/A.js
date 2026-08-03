import React, { useEffect, useReducer } from 'react';
import B from './B';
import C from './C';




export let postsContext = React.createContext()



var A = () => {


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
           <postsContext.Provider value = {state}>
            <B/>
            <C/>
           </postsContext.Provider>
        </div>
    )
}

export default A
