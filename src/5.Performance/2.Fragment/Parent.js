import React from 'react'

function Parent() {
  return (
    // <div className='myDiv'>
    //     <p>Parent 1</p>
    //     <p>Parent 2</p>
    // </div>
    <React.Fragment>
        <p>Parent 1</p>
        <p>Parent 2</p>
    </React.Fragment>
  )
}

export default Parent
