import React, { useRef } from 'react'

function Uncontrolled() {
    var inputRef = useRef()

    let getValue=(e)=>{
        console.log(inputRef.current.value)
        e.preventDefault()
    }
  return (
    <div>
      <form>
        <input type='text' ref={inputRef} />
        <button onClick={getValue}>get value</button>
      </form>
    </div>
  )
}

export default Uncontrolled
