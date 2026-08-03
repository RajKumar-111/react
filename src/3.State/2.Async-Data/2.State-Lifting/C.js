import React from "react";
import F from "./F";
import G from "./G";

function C(Props){
    console.log(Props.x)
    return(
        <div>
            <F x={Props.x}/>
            <G/>

        </div>
    )
}

export default C