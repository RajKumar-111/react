
//linking file


import App from "./App";

import ReactDOM from 'react-dom/client'

// import { BrowserRouter } from 'react-router-dom'
// import Parent from "./5.Performance/4.Virtual-Dom/Parent";

let div = document.getElementById('root')

let root = ReactDOM.createRoot(div)

root.render(
    // <BrowserRouter>
    <App/>
    // </BrowserRouter>
    // <Parent/>
)