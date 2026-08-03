import React, { useState } from 'react'

function Controlled() {

    var [data,setData]=useState('')
    console.log(data)

    let handleSubmit=(e)=>{
        console.log('handle submit')
        e.preventDefault()
        console.log(data)
    }

  return (
    <div>
    <form onSubmit={handleSubmit}>
      <input type="text"  value={data} onChange={(e)=>setData(e.target.value)}/>
      <button type='submit'>submit</button>
      <h2>{data}</h2>
    </form>
    </div>
  )
}

export default Controlled
