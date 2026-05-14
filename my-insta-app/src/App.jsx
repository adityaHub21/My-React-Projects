import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Login from './Login'
import Navbar from './Navbar'
import Dashboard from './Dashboard'

function App() {

  return (
    <>

    <h1>Welcome to my Instagram app..</h1>

    <Navbar/>

    <Routes>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/dashboard' element={<Dashboard/>}></Route>
    </Routes>
     
    </>
  )
}

export default App
