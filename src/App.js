
import React from "react";
// import Child from "./Child";
// import Jsx from "./1.JSX/jsx";
// import Parent from "./3.State/Parent";
// import Parent from "./2.Props/1.Parent-to-Child/Parent"
// import Parent from "./2.Props/2.Child-to-Parent/Parent";
import Parent from "./2.Props/3.Child-to-Child/Parent";

// function App(){
//   var data = "sachin"
//   var data2 = "Kohli"

//   return  <div>
//     <h1>App Component: {data}</h1>
//     {
//       Child(data)
//     }
//     {
//       Child(data2)
//     }
//     </div>
  
// }

// export default App

// ES-6

class App extends React.Component{
  constructor(){
    super()
    this.state = {
      name:"sachin"
    }
  }
  render(){
    return <div>
    {/* <h2>App Com : {this.state.name}</h2>
    {{new Child().render()}}
    {<Child name={this.state.name}/>}} */}
    {/* <Jsx/> */}
    {/* <Parent/> */}
    <Parent/>

    </div>
    
  }
}

export default App