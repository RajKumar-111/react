import React, { useCallback, useMemo, useState } from 'react'
import Child from './Child'
import HeavyCal from './Heavy-Cal'
import ListRendering from './ListRendering'

function Parent() {

    // State Values

    // var [count,setCount] = useState(0)
    // var [num,setNum] = useState(0)
    // var [name,setName] = useState({value: 'Dhoni'})
    // var [nums,setNums] = useState([1,2,3])
    // var [fun,setFun] = useState(()=>{})

    // var [names,setNames] = useState([{name:'Kohli', age:30},{name:'Sachin',age:40},{name:'Dhoni',age:50}])
    


        // Inline Values
    // var num = 100   
    // var obj = {value:100} 
    // var arr = [1,2,3]
    // var fun = (()=>{})

        // Computed Values

    // var computedNum = num +1

    // var computedObj = {id: 1, name: name.value}
    // var computedArr = [...nums,'Dhoni']
    // var computedFun = ()=>{console.log('computed fun',name.value)}


    // Memorized values (preserve reference)
    // var memoObj = useMemo(()=>( {id: 1, name: name.value}), [name.value])
    // var memoArr = useMemo(()=> [...nums], [nums])
    // var memoFun = useCallback(()=> console.log('computed fun',name.value),[name.value])

    // var filterRes = useMemo(()=>names.filter((obj)=>{
    //     return obj.age <= 40
    // }))

    // var memoRes = useMemo(()=>names.filter((obj)=>{
    //     return obj.age <= 40}),[names[1].age])

    console.log('Parent render')
    // let updateCount = ()=>{
    //     setCount(count+1)
    // }
    // let updateNum = ()=>{
    //     setNum(num+1)
    // }

    // let updateName =()=>{
    //     setName((preValue)=>({
    //         ...preValue,
    //         age: 40
    //     }))
    // }

    // let updateNums =()=>{
    //     setNums([...nums,4,5])
    // }

    // var momoize = useCallback(()=>{
    //     setNums([...nums,4,5])
    // },nums)

  return (
    <div>
        {/* <h2>Count: {count}</h2>
        <button onClick={updateCount}>Update Count</button> */}
      {/* <Child num={num}/> */}
      {/* <Child name = {name}/> */}
      {/* <Child nums = {nums}/> */}
      {/* <Child Fun = {fun}/> */}
      {/* <Child num = {num}/> */}
      {/* <Child arr = {arr}/> */}
      {/* <Child fun = {fun}/> */}
        {/* <Child computedNum = {computedNum}/> */}
        {/* <Child computedObj = {computedObj}/> */}
        {/* <Child computedArr = {computedArr}/> */}
        {/* <Child computedFun = {computedFun}/> */}
        {/* <Child obj ={memoObj}/> */}
        {/* <Child arr ={memoArr}/> */}
        {/* <Child Fun ={memoFun}/> */}
        {/* <Child res ={filterRes}/> */}
        {/* <Child res ={memoRes}/> */}
        {/* <h2>Num:{num}</h2>
        <button onClick={updateNum}>Update Num</button>         */}
        {/* <h2>Name:{name.value}</h2>
        <button onClick={updateName}>Update Name</button>         */}

        {/* <Child num ={num}/>
        <Child obj ={name}/> */}

        {/* <h2>Nums: {nums}</h2>
        <button onClick={updateNums}>update nums</button>
        <Child nums = {nums}/> */}
        {/* <Child nums = {updateNums}/> */}
        {/* <Child nums = {momoize}/> */}
        {/* <HeavyCal/> */}
        <ListRendering/>
    </div>
  )
}

export default Parent
