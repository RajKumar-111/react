import React from "react";
import D from "./D"
import E from "./E";

function B(Props){
    console.log(Props.x)
    return (
        <div>
            <D/>
            <E x ={Props.x} updateX={Props.updateX}/>
        </div>
    )
}









export default B