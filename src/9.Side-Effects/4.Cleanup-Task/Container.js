import React, { useState } from 'react'
import Parent from './Parent.js'

function Container() {
    let [display, setDisplay] = useState(true)

    return (
        <div>
            <button onClick={() => setDisplay(!display)}>toggle display</button>
            {
                display && <Parent/>
            }
        </div>
    )
}

export default Container
