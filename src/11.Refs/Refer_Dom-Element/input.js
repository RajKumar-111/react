import React, { useEffect, useRef, useState } from 'react'

function Input() {

    var [value,setValue] = useState()

    var inputRef = useRef(0)
    console.log(inputRef)

    useEffect(()=>{
        inputRef.current.focus()
    })

    let getValue=()=>{
        // alert(inputRef.current.value)
        setValue(inputRef.current.value)

    }
    
    console.log('render')

  return (
    <div>
      <input type='text' ref={inputRef}/>
      <h3>value:{value}</h3>
      <button onClick={getValue}>getValue</button>
    </div>
  )
}

export default Input
