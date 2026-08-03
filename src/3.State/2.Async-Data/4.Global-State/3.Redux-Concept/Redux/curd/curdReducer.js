import { BUY_CURD } from "./curdType"





let initialState = {
    noofCurds: 50
}

export let curdReducer = (state= initialState,action)=>{
    switch(action.type){
        case BUY_CURD:
           return {
             noofCurds: state.noofCurds-1
           }
           break;       
        default:
            return state
    }
}