import React, { useEffect, useState } from 'react'

function Parent() {
    var [x,setX] = useState(0)
    var [y,setY] = useState(0)

    let updateState=(e)=>{
        console.log('State Updated')
        setX(e.clientX)
        setY(e.clientY)
    }

    useEffect(()=>{
        console.log('effect runs')
        window.addEventListener('click',updateState)
        return ()=>{
          console.log('cleaup task7373')
          window.removeEventListener('click',updateState)
        }
    },[])

  return (
    <div>
      <h3>X: {x}</h3>
      <h3>Y: {y}</h3>
    </div>
  )
}

export default Parent
