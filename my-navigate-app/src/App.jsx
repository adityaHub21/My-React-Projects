import { Route, Routes } from 'react-router-dom'
import './App.css'
import LoginPage from './components/LoginPage'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import Home from './components/Home'

function App() {

  return (
    <>
      <h1>Welcome to Navigate App..</h1>
      
      <Navbar/>

      <Routes>
        {/* <Route path="/" element={<Home />} /> */}
        <Route path='/login' element={<LoginPage/>}></Route>
        <Route path='/dashbord' element={<Dashboard/>}></Route>
      </Routes>
    </>
  )
}

export default App
