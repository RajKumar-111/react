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

    shouldComponentUpdate(){
      console.log('Parent shouldUpdate')
      return true
    }

    getSnapshotBeforeUpdate(){
      console.log('Parent snapChat')
      return null
    }

    componentDidUpdate(){
      console.log('Parent did Update')
    }
    
    componentDidMount(){
        console.log('Parent didMount')
    }

    updateCount=()=>{
      this.setState({
        count: this.state.count+1
      })
    }
  render() {
    console.log('Parent renderd')
    return (
      <div>
        <h2>Count:{this.state.count}</h2>
        <button onClick={this.updateCount}>updateCount</button>
        <Child/>
        Parent
      </div>
    )
  }
}

export default Parent
