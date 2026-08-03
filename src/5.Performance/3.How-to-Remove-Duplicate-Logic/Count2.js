import React, { useState } from 'react'
import useCount from './useCount'

function Count2() {
//   var [count,setCount] = useState(0)

 // let updateCount = ()=>{
    //     setCount(count+1)
    // }
    var[count,updateCount] = useCount()
  return (
    <div>
      <h3>Count2: {count}</h3>
      <button onMouseOver={updateCount}>update C2</button>
    </div>
  )
}

export default Count2
