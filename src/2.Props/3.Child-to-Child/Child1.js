import React from "react";

function Child1(Props){
    console.log(Props)
    
    return (
        <div>
            <h3>Child1:</h3>
            <button onClick={() => {Props.getData('sachin')}}>From Child1</button>    
        </div>
    
    )
}


export default Child1