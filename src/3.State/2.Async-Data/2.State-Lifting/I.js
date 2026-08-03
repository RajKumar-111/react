import React from "react";


function I(Props){
    console.log(Props.x)
    // let [x, setX] = useState(0)

    // let UpdateX =()=>{
    //     setX(x+1)
    // }
    // console.log(x)
    console.log('render')
    return(
        <div>
            <h3>I : {Props.x}</h3>
            <button onClick={Props.UpdateX}>Update x</button>
    
        </div>
    )
}

export default I