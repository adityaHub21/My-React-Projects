import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  let [show, setShow] = useState(false)
  let [user, setUser] = useState({ username: "", gmail: "", password: "" })
  let [msg , setMsg] = useState("")

  const handleChange = (e) => {
    let { name, value } = e.target;
    setUser({ ...user, [name]: value })
  }

  const handleShow = () => {
    setShow(!show)

    console.log("show function.")
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(user)

    setUser({ username: "", gmail: "", password: "" })

  }

  
  const handleLogin = () =>{
    console.log("login start..")
    if (user.username == "radha" && user.password == "12345") {
      setMsg("Login success..")
    } else {
      setMsg("Login failed..")
    }
    console.log("login end..")
  }

  return (
    <>
      <h1>Welcome to my rendering App..</h1>

      <form onSubmit={handleSubmit} >

        <h3>Enter username : <input type="text" name='username' value={user.username} onChange={handleChange} required /> </h3>
        <h3>Enter gmail    : <input type="text" name='gmail' value={user.gmail} onChange={handleChange} /> </h3>
        <h3>Enter password : <input type={show ? "text" : "password"} name='password'  onChange={handleChange} required /> <button type='button' onClick={handleShow}>{show ? "hide " : "show"}</button> </h3>
        <button type='submit' onClick={handleLogin}>login</button>
      </form> <br />

      <h2 id='msg'>{msg}</h2>
    </>
  )
}

export default App
