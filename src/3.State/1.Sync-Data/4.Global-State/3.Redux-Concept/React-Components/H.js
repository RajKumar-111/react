import React from "react";
import { useSelector } from "react-redux";

function H(){

    
    let noofCurds = useSelector((state) => {
        return state.curd.noofCurds
    })
    return(
        <div>
            <h3>Curds: {noofCurds}</h3>
        </div>
    )
}


export default H