import React, { useReducer} from 'react'

var Parent = () => {
//  var [count, setCount] = useState(0)

//  let increase=()=>{
//     setCount(count+1)
//  }
//  let decrease=()=>{
//     setCount(count-1)
//  }

//  let reset=()=>{
//     setCount(0)
//  }

let initialState = {count:0}

let reducer = (state=initialState, action) =>{
    console.log(action.type)
    console.log(action.payload)
    switch(action.type){
        case 'INCREASE':
            return {
                count: state.count + action.payload
            }
            break
        case 'DECREASE':
            return {
                count:state.count - action.payload
            }
            break
        case 'RESET':
            return {
                count:state.count=0
            }
            break
        default:
            return state 
    }
}

let [state, dispatch] = useReducer(reducer,initialState)


  return (
    <div>
      <h3>Count: {state.count}</h3>
      <button style={{color: 'green'}} onClick={()=>dispatch({type: 'INCREASE',payload:10})}>increase</button>
      <button style={{color: 'red'}} onClick={()=>dispatch({type: 'DECREASE',payload:10})}>decrease</button>
      <button style={{color:'blue'}} onClick={()=>dispatch({type: 'RESET'})}>resest</button>
    </div>
  )
}

export default Parent
