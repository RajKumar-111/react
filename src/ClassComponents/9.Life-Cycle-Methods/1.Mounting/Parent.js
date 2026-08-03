import React, { Component } from 'react'
import Child from './Child'

export class Parent extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         count: 0
      }
      console.log('Parent Constructor')
    }

    static getDerivedStateFromProps(props, state){
        console.log('parent get Derived')
        return null
    }
    
    componentDidMount(){
        console.log('Parent didMount')
    }
  render() {
    console.log('Parent renderd')
    return (
      <div>
        <h2>Count:{this.state.count}</h2>
        <Child/>
        Parent
      </div>
    )
  }
}

export default Parent
