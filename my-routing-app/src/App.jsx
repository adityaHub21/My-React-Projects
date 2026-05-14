
import './App.css'
import Navbar from './components/Navbar'
import { Route, Router, Routes } from 'react-router-dom'
import Homepage from './components/Homepage'
import Mobiles from './components/Mobiles'
import Fashion from './components/Fashion'

function App() {


  return (
    <>
      <h1>Welcome to my Routing App...</h1>
      <Navbar />

      <Routes>
        <Route path="/home" element={<Homepage />} />
        <Route path="/mobiles" element={<Mobiles />} />
        <Route path="/fashion" element={<Fashion />} />
      </Routes>


    </>
  )
}

export default App
