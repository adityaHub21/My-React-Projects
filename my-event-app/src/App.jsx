import { useState } from 'react'
import './App.css'
import AddEmployee from './AddEmployee'

function App() {

  let [name, setName] = useState("")
  let [password, setPassword] = useState("")
  let [msg, setMsg] = useState("")

  const handleName = (e) => {

    console.log(e.target.name)
    console.log(e.target.value)

    setName(e.target.value)

  }

  const handlePassword = (e) => {

    console.log(e.target.name)
    console.log(e.target.value)

    setPassword(e.target.value)

  }

  const handleLogin = () =>{
    console.log("login start..")
    if (name == "radha" && password == "12345") {
      setMsg("Login success..")
    } else {
      setMsg("Login failed..")
    }
    console.log("login end..")
  }


  return (
    <>
    <center>
      <h1>Welcome to my event app.. {name} </h1>

      <h2> Enter name :<input type="text" name='username' onChange={handleName} /></h2>
      <h2> Enter password :<input type="text" name='password' onChange={handlePassword} /></h2>

      <button type='button' onClick={handleLogin}>Login</button>

      <h2 id='msg'>{msg}</h2>

    </center>  
    <AddEmployee/>
    </>
  )
}

export default App
