import React, { useEffect, useState } from 'react'

function Parent() {
    let [loading,setLoading] = useState(false)
    let [posts,setPosts] = useState([])
    let [error,setError] = useState(null)

useEffect(()=>{

    console.log('effect')
    setLoading(true)

    fetch('https://jsonplaceholder.typicode.com/posts')
    .then((res)=>{
        return res.json()
    }).then((data)=>{
        console.log(data)
        setPosts(data)
        setLoading(false)
    }).catch((error)=>{
        setLoading(false)
        setError(error)
    })
},[])


//Without using UseEffect

// let getData=()=>{
//    setLoading(true)

//     fetch('https://jsonplaceholder.typicode.com/posts')
//     .then((res)=>{
//         return res.json()
//     }).then((data)=>{
//         console.log(data)
//         setPosts(data)
//         setLoading(false)
//     }).catch((error)=>{
//         setLoading(false)
//         setError(error)
//     }) 
// }

    return (
    <div>
        <h3>posts</h3>
        {/* <button onClick={getData}>GetData</button> */}
        {
            loading? <h2>loading</h2>: error? <h3>{error.message}</h3> :
            posts.map((post)=>{
                return<div key= {post.id} style={{border: '2px solid', margin: "5px"}}>
                <h4>title: {post.title}</h4>
                <h4>body: {post.body}</h4>
                </div>
            })
        }
    </div>
  )
}

export default Parent
