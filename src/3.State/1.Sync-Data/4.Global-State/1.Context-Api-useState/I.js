import React, { useContext } from "react";
import { nameContext, countContext } from './A';

function I(Props){
    // let [x, setX] = useState(0)

    // let UpdateX =()=>{
    //     setX(x+1)
    // }
    // console.log(x)

    // var value = x._currentValue

    let {count,updateCount} = useContext(countContext)
    let {names,setName} = useContext(nameContext)  //How to consume
    
    return(
        <div style={{color :"blue"}}>
            <h3>I: {count}</h3>
            <h3>Name: {names.I}</h3>

            <button onClick={() => setName({...names,I:"Rohit"})}>
                Change I Name
            </button>
            <button onClick={updateCount}>Update</button>
            
    
        </div>
    )
}

export default I