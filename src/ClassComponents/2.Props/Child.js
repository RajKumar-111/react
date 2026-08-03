import React, { Component } from 'react'

export class Child extends Component {
  render() {
    console.log(this.props)
    return (
      <div>
        Child: {this.props.name}
      </div>
    )
  }
}

export default Child
