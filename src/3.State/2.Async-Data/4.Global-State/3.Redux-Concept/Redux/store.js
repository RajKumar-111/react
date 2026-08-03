import { applyMiddleware, combineReducers, createStore } from 'redux';
import { cakereducer } from './cake/cakeReducer';
import { curdReducer } from './curd/curdReducer';
import { postsReducer } from './posts/postsReducer';
import { composeWithDevTools } from '@redux-devtools/extension'
import reduxlogger from 'redux-logger'
import {thunk} from 'redux-thunk'

let rootReducer = combineReducers({
    cake: cakereducer,
    curd: curdReducer,
    posts: postsReducer
})

export var store = createStore(rootReducer, composeWithDevTools(applyMiddleware(reduxlogger,thunk)))

console.log(store)

