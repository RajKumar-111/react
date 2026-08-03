import React, { useContext } from "react";
import { countContext, nameContext} from "./A";

function H(){
    // let [x, setX] = useState(0)

    // let UpdateX =()=>{
    //     setX(x+1)
    // }
    // console.log(x)
    // var value = x._currentValue

    var {count, updateCount} = useContext(countContext)
    var {names,setName} = useContext(nameContext)
    
    return(
        <div style={{color:"Red"}}>
            <h3>H: {count}</h3>
            <h3>Name: {names.H}</h3>
             <button onClick={() => setName({...names,H:"Rohit"})}>
                Change H Name
            </button>
            <button onClick={updateCount} >Update </button>
    
        </div>
    )
}

export default H