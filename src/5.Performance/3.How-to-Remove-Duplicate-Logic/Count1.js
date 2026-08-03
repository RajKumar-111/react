import React, { useState } from 'react'
import useCount from './useCount'

function count1() {
//   var [count,setCount] = useState(0)

    // let updateCount = ()=>{
    //     setCount(count+1)
    // }

    let[count,updateCount] = useCount()

  return (
    <div>
      <h3>Count1: {count}</h3>
      <button onClick={updateCount}>update count1</button>
    </div>
  )
}

export default count1
