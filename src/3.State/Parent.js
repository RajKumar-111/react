// import React from "react";
// import Child from "./Child";

// function Parent() {

//     // State

//     // var x = []     //Stores data in memory
//     // var changeX=(data)=>{
//     //     x = data
//     //     console.log(x)
//     // }

// console.log('render')

//     // API call
//     fetch('https://jsonplaceholder.typicode.com/posts')
//         .then((res) => {
//             // console.log(res)
//             return res.json()
//         }).then((data) => {
//             console.log(data);
//             // changeX(data)
//         }).catch((err) => {
//             console.log(err)
//         })
//     return (
//         <div>
//             {/* <p>X:{x}</p> */}
//             {/* <button onClick={changeX}>Update x</button> */}
//             <Child />
//         </div>
//     )
// }


// export default Parent