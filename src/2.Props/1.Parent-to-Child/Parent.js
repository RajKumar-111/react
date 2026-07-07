import React, { useState } from "react";
import Child1 from "./Child1";
import Child2 from "./Child2";

function Parent(){

    var [x] = useState(100)


    return (
        <div>
            <h2>Parent: {x}</h2>
            <Child1 x= {x}/>
            <Child1 x= {'sachin'}/>

            <Child2 x = {x}/>
            <Child2 x = {'kohli'}/>

        </div>
    )
}

export default Parent