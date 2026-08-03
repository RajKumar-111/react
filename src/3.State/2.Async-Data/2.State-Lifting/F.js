import React from "react";
import H from "./H";

function F(Props){
    console.log(Props.x)
    return(
        <div>
            <H x ={Props}/>
            

        </div>
    )
}

export default F