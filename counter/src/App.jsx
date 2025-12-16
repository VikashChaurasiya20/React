import { useState } from 'react'
import './App.css'



function App() {


  let [Counter, setCount] = useState(0)

let addValue = () => {
  // Counter +=1
  Counter<20? setCount(Counter + 1): setCount(Counter)
  console.log(Counter)
}

let removeValue = () => {

  Counter>0?setCount(Counter - 1):setCount(Counter)
  console.log(Counter)
}
let resetValue =()=>{
  setCount(0)
}

  return (
    <>
         <h1>React Counter App</h1>
      <h2>Counter Value: {Counter}</h2>

      <button onClick={addValue}>Add Value</button> &nbsp;&nbsp;
      <button onClick={removeValue}>Remove Value</button> &nbsp;&nbsp;
      <button onClick={resetValue}>Reset Value</button>
      
    </>
  )
}

export default App
