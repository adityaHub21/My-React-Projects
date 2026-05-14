import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Demo from './Demo'
import Home from './components/Home'
import Clothing from './components/Clothing'
import Mobiles from './components/Mobiles'
import Navbar from './components/Navbar'
import Welcome from './components/Welcome'

function App() {
  const [count, setCount] = useState(0)

  let name = "Aditya.."
  let num1 = 50
  let num2 = 100
  let sum = num1 + num2
  return (
    <>
      <h1>Hello this is react component..</h1>
      <h4>Hello, Good morning {name}</h4>
      <h4>Sum = {sum}</h4>
      <Demo></Demo>
      <Home />
      <Clothing />
      <Mobiles />
      <Welcome/>
    </>
  )
}

export default App
