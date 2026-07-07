import React from "react";

function Child1(props){
    console.log(props.x)
    return (
        <div>Child1 :{props.x}</div>
    )
}


export default Child1