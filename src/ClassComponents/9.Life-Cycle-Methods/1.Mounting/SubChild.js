import React, { Component } from 'react'

export class SubChild extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         count: 0
      }
      console.log('SubChild Constructor')
    }

     static getDerivedStateFromProps(props, state){
        console.log('SubChild get Derived')
        return null
    }
    
    componentDidMount(){
        console.log('SubChild didMount')
    }
    
  render() {
    console.log('SubChild rendered')
    return (
      <div>
        SubChild
      </div>
    )
  }
}

export default SubChild
