import React from "react";
// import {store} from '../Redux/cake/store';
import { buyCake } from "../Redux/cake/actionCreator";
import { useDispatch, useSelector } from "react-redux";
import { buyCurd } from "../Redux/curd/curdAction";
// import { buyCake } from "../Redux/store";

function I() {
    // let value = store.getState()
    // console.log(value)

    let noOfCakes = useSelector((state) => {
        return state.cake.noOfCakes
    })

    let noofCurds = useSelector((state) => {
        return state.curd.noofCurds
    })

    var dispatch = useDispatch()
    // console.log(x)

    return (
        <div>
            <h3>Cakes: {noOfCakes}</h3>

            <button onClick={() => dispatch(buyCake())}>Buy Cake</button>
           
            <h3>Curds: {noofCurds}</h3>

            <button onClick={() => dispatch(buyCurd())}>Buy Curd</button>

        </div>
    )

}

export default I