
import React from "react";
// import Parent from "./ClassComponents/5.State/Parent";
// import Parent from "./ClassComponents/4.Events-Binding/Parent";
// import Child from "./Child";
// import Jsx from "./1.JSX/jsx";
// import Parent from "./3.State/Parent";
// import Parent from "./2.Props/1.Parent-to-Child/Parent"
// import Parent from "./2.Props/2.Child-to-Parent/Parent";
// import Parent from "./2.Props/3.Child-to-Child/Parent";
// import A from "./3.State/2.State-Lifting/A";
// import A from "./3.State/4.Global-State/1.Context-Api/A";
// import A from "./3.State/4.Global-State/2.Redux-Concept/React-Components/A";
// import A from "./3.State/4.Global-State/3.Redux-Toolkit/React-Components/A";
// import Parent from "./3.State/1.Local-State/2.Complex-Data/parent";
// import A from "./3.State/4.Global-State/2.Context-Api-useReducer/A";
// import Parent from "./4.Destructuring/Parent";
// import Parent from "./5.Performance/2.Fragment/Parent";
// import Parent from "./5.Performance/1.Conditional-Rendering/Parent.js";
// import Parent from "./6.Map/Parent";
// import Inline from "./7.CSS/1.Inline/Inline";
// import Login from "./7.CSS/2.Style-Sheets/Login";
// import SignUp from "./7.CSS/2.Style-Sheets/SignUp";
// import Login from "./7.CSS/3.Modules/Login";
// import SignUp from "./7.CSS/3.Modules/SignUp";
// import Parent from "./7.CSS/CSS-BasedOn-Condition/Parent";
// import Parent from "./8.Portals/Parent";
// import Parent from "./9.Side-Effects/1.Default-Behavior/Parent";
// import Parent from "./9.Side-Effects/2.Runs-Conditionally/Parent";
// import Parent from "./9.Side-Effects/3.Runs-Only-Once/Parent";
// import Container from "./9.Side-Effects/4.Cleanup-Task/Container";
// import Parent from "./9.Side-Effects/5.Api-Calls(get)/Parent";
// import A from './3.State/2.Async-Data/1.Local-State/1.Simple-Data/A'
// import A from "./3.State/2.Async-Data/1.Local-State/2.Complex-Data/A";
// import A from "./3.State/2.Async-Data/4.Global-State/1.Context-Api-useState/A";
// import A from "./3.State/2.Async-Data/4.Global-State/2.Context-Api-useReducer/A";
// import A from "./3.State/2.Async-Data/4.Global-State/3.Redux-Concept/React-Components/A"
// import A from "./3.State/2.Async-Data/4.Global-State/4.Redux-Toolkit/React-Components/A";
// import Variables from "./10.Nv vs Sv vs Rv/Variables";
// import Input from "./11.Refs/Refer_Dom-Element/input";
// import Timer from "./11.Refs/Refer_Value/Timer";
// import Count1 from "./5.Performance/3.How-to-Remove-Duplicate-Logic/Count1";
// import Count2 from "./5.Performance/3.How-to-Remove-Duplicate-Logic/Count2";
// import Count3 from "./5.Performance/3.How-to-Remove-Duplicate-Logic/Count3";
// import Parent from "./12.Routing/Parent";
// import Controlled from "./11.Refs/Controlled";
// import Uncontrolled from "./11.Refs/Uncontrolled";
// import Parent from "./ClassComponents/Component/Parent";
// import Parent from "./ClassComponents/Props/Parent";
// import Parent from "./ClassComponents/3.Destructuring/Parent";
// import A from "./ClassComponents/6.Context-Api/A";
// import A from './ClassComponents/7.Redux-React/React-Components/A'
// import Count1 from "./ClassComponents/8.Performance/3.How-to-Remove-Duplicate-Logic/Count1";
// import Render from "./ClassComponents/8.Performance/3.How-to-Remove-Duplicate-Logic/Render-props/Render";
// import Count1 from './ClassComponents/8.Performance/3.How-to-Remove-Duplicate-Logic/Render-props/Count1'
// import Count2 from './ClassComponents/8.Performance/3.How-to-Remove-Duplicate-Logic/Render-props/Count2'
// import Count3 from "./ClassComponents/8.Performance/3.How-to-Remove-Duplicate-Logic/Render-props/Count3";
// import Parent from "./ClassComponents/9.Life-Cycle-Methods/1.Mounting/Parent";
// import Parent from "./ClassComponents/9.Life-Cycle-Methods/2.Updating/Parent";
import Parent from "./ClassComponents/9.Life-Cycle-Methods/4.ErrorBoundry/Parent";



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

class App extends React.Component {
  constructor() {
    super()
    this.state = {
      name: "sachin"
    }
  }
  render() {
    return <>
      {/* <h2>App Com : {this.state.name}</h2>
    {{new Child().render()}}
    {<Child name={this.state.name}/>}} */}
      {/* <Jsx/> */}
      {/* <Parent/> */}
      {/* <Parent/> */}
      {/* <A/> */}
      {/* <A /> */}
      {/* <A/> */}
      {/* <Parent/> */}
      {/* <A/> */}
      {/* <Parent/> */}
      {/* <Parent/> */}
      {/* <Parent/> */}
      {/* <Parent/> */}
      {/* <Inline/> */}
      {/* <Login/>
      <SignUp/> */}
      {/* <Login/>
      <SignUp/> */}
      {/* <Parent/> */}
      {/* <Parent/> */}
      {/* <Parent/> */}
      {/* <Parent/> */}
      {/* <Parent/> */}
      {/* <Container/> */}
      {/* <Parent/> */}
      {/* <A/> */}
      {/* <A/> */}
      {/* <A/> */}
      {/* <A/> */}
      {/* <A/> */}
      {/* <A/> */}
      {/* <Variables/> */}
      {/* <Input/> */}
      {/* <Timer/> */}
      {/* <Count1/>
      <Count2/>
      <Count3/> */}
      {/* <Parent/> */}
      {/* <Controlled/> */}
      {/* <Uncontrolled/> */}
      {/* {
        new Parent().render()
      } */}
      {/* <Parent/> */}
      {/* <Parent/> */}
      {/* <Parent/> */}
      {/* <Parent/> */}
      {/* <A/> */}
      {/* <A/> */}
      {/* <Count1/> */}
        {/* <Render test={(count, updateCount)=>{
         return <Count1 count={count} updateCount={updateCount}/>
        }}/>
        <Render test={(count, updateCount)=>{
         return <Count2 count={count} updateCount={updateCount}/>
        }}/>
        <Render test={(count, updateCount)=>{
         return <Count3 count={count} updateCount={updateCount}/>
        }}/> */}

        {/* <Parent/> */}
        {/* <Parent/> */}
        <Parent/>
    </>

  }
}

export default App