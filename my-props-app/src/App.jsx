import { useEffect, useState } from 'react'
import './App.css'
import FindAllComponents from './components/FindAllComponents'
import Child from './components/Child'
import AcceptMsg from './components/AcceptMsg'

function App() {

  let wishes = "happy birthday raj.."

  let [cmsg, setCmsg] = useState("")

  const handleMsg = (e) => {
    setCmsg(e)
  }

  return (
    <>
      <h1>Welcome to my Props App..</h1>

      {/* <FindAllComponents /> */}

      <AcceptMsg acceptWish={wishes} />

      <br />

      <Child sendMsg={handleMsg} />

      <h2>Msg from Child to Parent = {cmsg}</h2>

    </>
  )
}

export default App
