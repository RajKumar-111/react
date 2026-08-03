import React, { Component } from 'react'
// import Count2 from './Count2'
// import Count3 from './Count3'
// import HOC from './HOC'

export class Count1 extends Component {
  constructor(props) {
    super(props)
  
    // this.state = {
    //    count: 0
    // }
  }

  // updateCount=()=>{
  //   this.setState({
  //     count: this.state.count+1
  //   })
  // }
  
  render() {
    // let {count} = this.state
    return (
      <div>
        <h2>Count1: {this.props.count}</h2>
        <button onClick={this.props.updateCount}>update Count1</button>
        {/* <Count2/>
        <Count3/> */}
      </div>
    )
  }
}

export default Count1
