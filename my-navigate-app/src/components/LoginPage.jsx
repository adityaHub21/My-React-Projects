import React from 'react'
import Dashboard from './Dashboard';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {

    const navigate = useNavigate();

    const handleSubmit = () => {

        navigate("/dashbord")

    }

  return (
    <div>
      
      <h2>Welcome to Login..</h2>

      <form onSubmit={handleSubmit}>
      
      <h3>Enter name :<input type="text" name="" id="" required /></h3>
      <h3>Enter password :<input type="password" name="" id="" required /></h3>

      <button type='submit'>Login</button>

      </form>

    </div>
  )
}

export default LoginPage
