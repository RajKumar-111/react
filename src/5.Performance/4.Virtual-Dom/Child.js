import React from 'react'

function Child() {
    console.log('Child render')
  return (
    <div>
    Child
    </div>
  )
}

export default React.memo(Child)
