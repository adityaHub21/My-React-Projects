import { useState } from 'react'
import './App.css'

function App() {

  // let name = "Aditya"

  let[name ,setName] = useState("Divya")

  const handleClick = () =>{

    setName("Radha")

    console.log("button clicked ")
    console.log("Name changed to "+name)
  }

  return (
    <>
      <h1>Hello welcome to Demo app {name}</h1>

      <button onClick={handleClick}>click here</button>
    </>
  )
}

export default App
