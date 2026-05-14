import { useState } from 'react'
import './App.css'
import ShowEmployee from './components/ShowEmployee'
import Addition from './components/Addition'
import Multiplication from './components/Multiplication'
import Subtraction from './components/Subtraction'
import Division from './components/Division'
import Greet from './components/Greet'

function App() {

  let [num1, setNum1] = useState(0)
  let [num2, setNum2] = useState(0)
  let [name , setName] = useState("")

  const handleNum1 = (e) => {

    setNum1(Number(e.target.value))

  }
  const handleNum2 = (e) => {

    setNum2(Number(e.target.value))

  }

  const handleName = (e) => {
    setName(e.target.value)
  }

  return (
    <>
      <h1>Welcome to my Effect App</h1>

      <Greet person={name}/>
      
      <h2>Enter name : <input type="text" onChange={handleName} /></h2>

      <h3>Enter Num1<input type="number" onChange={handleNum1} /></h3>
      <h3>Enter Num2<input type="number" onChange={handleNum2} /></h3>

      {/* <h3>Addition = {num1 + num2}</h3> */}

      <Addition add1 ={num1} add2={num2}/>
      <Subtraction sub1 ={num1} sub2={num2}  />
      <Multiplication multi1 ={num1} multi2 ={num2} />
      <Division div1={num1} div2={num2}/>

      <ShowEmployee />

    </>
  )
}

export default App
