import React from "react";


function H(Props){
    console.log(Props.x)
    // let [x, setX] = useState(0)

    // let UpdateX =()=>{
    //     setX(x+1)
    // }
    // console.log(x)
    console.log('render')
    return(
        <div>
            <h3>H: {Props.x} </h3>
                    {/* <button onClick={UpdateX}>Update x</button> */}
    
        </div>
    )
}

export default H