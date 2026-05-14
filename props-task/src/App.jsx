import { useState } from 'react'
import './App.css'
import Addition from './components/Addition'
import Substraction from './components/Substraction'
import Multiplication from './components/Multiplication'
import Division from './components/Division'
import Add from './components/Add'
import Update from './components/Update'
import Form from './components/Form'
import Child from './components/Child'

function App() {

  let [num1, setNum1] = useState(0)
  let [num2, setNum2] = useState(0)

  const handleNum1 = (e) => {
    setNum1(Number(e.target.value))
  }

  const handleNum2 = (e) => {
    setNum2(Number(e.target.value))

  }

   let [action, setAction] = useState(true)

  // let name = "Tejas Saraf"

  const handleAdd = (e) => {
    setAction(e)
  }

  let[cmsg , setCmsg] = useState("");

  const handleMsg = (e) => {
    setCmsg(e)
  }

  return (
    <>
      <h1>Welcome to the Props-Task App..</h1>

      <h3>Enter num1 : <input type="number" onChange={handleNum1} /></h3>
      <h3>Enter num2 : <input type="number" onChange={handleNum2} /></h3>

      {/* <Addition add1={num1} add2={num2}/>
      <Substraction sub1={num1} sub2={num2}/>
      <Multiplication multi1={num1} multi2={num2}/>
      <Division div1={num1} div2={num2}/> */}

      <Add addClick={handleAdd} />
      <Update updateClick={(e) => setAction(e)} />

      <Form perform={action}/>

      <Child sendMsg={handleMsg}/>

       <h2>Msg from Child to Parent = {cmsg}</h2>

    </>
  )
}

export default App
