
// Higher Order Componenet(HOC)

// Hoc is a function, it receives original component as input
// and it returns new Component as output
// In that new Component we will maintain common logic
// By using HOC we can share common Logic btn React Comps
import React from "react"

export var HOC = (OriginalComponent)=>{
    class NewComponent extends React.Component{
        constructor(props) {
          super(props)
        
          this.state = {
             count: 0
          }
        }
        changeCount = ()=>{
            this.setState({
                count: this.state.count+1
            })
        }
        render(){
            return <OriginalComponent count={this.state.count} changeCount={this.changeCount}/>
        }
        
    }
    return NewComponent
}

export default HOC