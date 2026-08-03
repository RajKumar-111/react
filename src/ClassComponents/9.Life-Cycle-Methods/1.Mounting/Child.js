import React, { Component } from 'react'
import SubChild from './SubChild'

export class Child extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         count: 0
      }
      console.log('Child Construcot')
    }
    static getDerivedStateFromProps(props, state){
        console.log('Child get Derived')
        return null
    }
    
    componentDidMount(){
        console.log('Child didMount')
    }
    
  render() {
    console.log('Child rendered')
    return (
      <div>
        <SubChild/>
        Child
      </div>
    )
  }
}

export default Child
