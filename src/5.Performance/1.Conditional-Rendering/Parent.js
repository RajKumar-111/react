import React, { useState } from 'react'
import Login from './Login'
import Profile from './Profile'

function Parent() {
    var [isLoggedIn, setIsLoggedIn] = useState(true)


    // if(isLoggedIn){
    //     return <Profile setIsLoggedIn = {setIsLoggedIn}/>
    // }else{
    //     return <Login isLoggedIn={isLoggedIn} setIsLoggedIn = {setIsLoggedIn}/>
    // }

//Element Variable

    // var element

    //  if(isLoggedIn){
    //     element =  <Profile setIsLoggedIn = {setIsLoggedIn}/>
    // }else{
    //     element =  <Login isLoggedIn={isLoggedIn} setIsLoggedIn = {setIsLoggedIn}/>
    // }

    // return element

     // Ternary Operator

        //  return isLoggedIn ? <Profile setIsLoggedIn = {setIsLoggedIn}/> : <Login isLoggedIn={isLoggedIn} setIsLoggedIn = {setIsLoggedIn}/>


        // Short Circuit

        return isLoggedIn &&  <Profile setIsLoggedIn = {setIsLoggedIn}/>
}

export default Parent
