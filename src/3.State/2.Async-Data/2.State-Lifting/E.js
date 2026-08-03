import React from "react";
import I from "./I";

function E(Props){
    console.log(Props.x)
    return(
        <div>
            <I x = {Props.x} updateX={Props.updateX}/>
            

        </div>
    )
}

export default E