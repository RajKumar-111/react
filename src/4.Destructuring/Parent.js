import React, { useState } from 'react'
import Child from './Child.js'

function Parent() {
//  var [count] = useState({value: 10})
 var [count] = useState([1,2,3])

//  let {value} = count
let [c1,c2,c3] = count
  return (
    <div>
      {/* <h3>Parent: {value}</h3>
      <Child count= {value}/> */}
      <h3>Parent: {c1}</h3>
      <Child count= {[c2,c3]}/>
    </div>
  )
}

export default Parent
