import React, { useContext } from 'react'
import { countContext } from './A'


function I() {
    var {state, dispatch}= useContext(countContext)
    // console.log(x)
    
    return (
        <div>
            <h3>I: count: {state.count}</h3>
            <button onClick={()=>dispatch({type:'INCREASE'})}>increase</button>
            <button onClick={()=>dispatch({type:'DECREASE'})}>DECREASE</button>
            <button onClick={()=>dispatch({type:'RESET'})}>RESET</button>

        </div>
    )
}

export default I
