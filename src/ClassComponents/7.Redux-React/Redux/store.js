import { combineReducers, createStore } from 'redux';
import { cakereducer } from './cake/cakeReducer';
import { curdReducer } from './curd/curdReducer';



let rootReducer = combineReducers({
    cake: cakereducer,
    curd: curdReducer
})

export var store = createStore(rootReducer)

console.log(store)

