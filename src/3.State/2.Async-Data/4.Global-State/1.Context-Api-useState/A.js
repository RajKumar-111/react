import React, { useEffect, useState } from "react";
import B from './B';
import C from "./C";
// import I from "./I";


export let postsContext = React.createContext(0)

// console.log(countContext._currentValue)

function A() {

    let [loading, setLoading] = useState(false)
    let [posts, setPosts] = useState([])
    let [error, setError] = useState(null)

    useEffect(() => {

        console.log('effect')
        setLoading(true)

        fetch('https://jsonplaceholder.typicode.com/posts')
            .then((res) => {
                return res.json()
            }).then((data) => {
                // console.log(data)
                setPosts(data)
                setLoading(false)
            }).catch((error) => {
                setLoading(false)
                setError(error)
            })
    }, [])

    return (
        <div>
            <postsContext.Provider value={{loading,posts,error}}>


            <B/>
            <C/> 
            </postsContext.Provider>
            
        </div>
    )
}


export default A