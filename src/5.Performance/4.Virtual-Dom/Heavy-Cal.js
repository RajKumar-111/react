import React, { useMemo, useState } from 'react'

function HeavyCal() {

    console.log('Heavy-render')

 var [count, setCount] = useState(0)
 var [num,setNum] = useState(50)

 var res = useMemo(()=>factorialFun(num),[num])
console.log(res)

//  var res = factorialFun(num)

 let updateCount =()=>{
    setCount(count+1)
 }

 function factorialFun(num){
    console.log('factorial calculation')
    var factRes = 1
    for(var i =num; i>=1; i--){
        factRes = factRes*i
    }
    return factRes
 }

 let updateNum=()=>{
    setNum(num+1)
 }
  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={updateCount}>updateCount</button>
      <h2>Fact res: {res}</h2>
      <button onClick={updateNum}>update Num</button>
    </div>
  )
}

export default HeavyCal
