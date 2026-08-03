import React from "react";
import B from './B';
import C from "./C";

import {store} from '../toolkit/store.js'
import { Provider } from "react-redux";

function A(){
    return(
        <div>
            <Provider store={store}>
                <B/>
                <C/> 
            </Provider>
            
        </div>
    )
}


export default A