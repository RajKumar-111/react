import React, { useState } from "react";
import B from './B';
import C from "./C";
import I from "./I";


export let countContext = React.createContext(0)
export let nameContext = React.createContext('Mahi')

// console.log(countContext._currentValue)

function A() {

    let [count, setCount] = useState(1)
    let [names, setName] = useState({A:"MSD",H:"Rohit",I:"Kohli"})
    // let [x,setX] = useState(0)

    // let updateX= ()=> {
    //     setX(x+1)
    // }

    let updateCount=()=>{
        setCount(count+1)
    }

    return (
        <div>
            <nameContext.Provider value={{names,setName}}>
            <countContext.Provider value ={{count,updateCount}}>
           
            <h3>Count: {count}</h3>
            <h3>Name: {names.A}</h3>

            <button onClick={() => setName({...names,A:"Dhoni"})}>
                Change A Name
            </button>
            <button onClick={updateCount}>Update</button>

            <B />
            <C />
            </countContext.Provider>
            </nameContext.Provider>
        </div>
    )
}


export default A