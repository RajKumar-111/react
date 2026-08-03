import React from 'react'

function Child(props) {
    console.log(props)

    let {count} = props    //props destructuring
  return (
    <div>
      <h3>Child: {count}</h3>
    </div>
  )
}

export default Child
