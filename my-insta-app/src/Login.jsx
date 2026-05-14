import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Login = () => {

    const [username , setUsername] = useState("");
    const [password , setPassword] = useState("");

    const navigate = useNavigate()

    const handleLogin = () =>{

        localStorage.setItem("uname" , username)

        navigate('/dashboard')

        console.log(username)
        console.log(password)

    }


  return (
    <div>

      <br /><input type="text" placeholder='Username, email address' onChange={(e)=> setUsername(e.target.value)}/> <br />
      <input type="password" placeholder='Password' onChange={(e)=> setPassword(e.target.value)} required/>  <br />

      <button onClick={handleLogin} >Log in</button>
      
    </div>
  )
}

export default Login
