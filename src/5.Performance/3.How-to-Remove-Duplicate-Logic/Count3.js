import React, { useState } from 'react'
import useCount from './useCount'

function Count3() {
//   var [count,setCount] = useState(0)
 // let updateCount = ()=>{
    //     setCount(count+1)
    // }

    var[count,updateCount]= useCount()

  return (
    <div>
      <h3>Count3: {count}</h3>
      <button onDoubleClick={updateCount}>update C3</button>
    </div>
  )
}

export default Count3
