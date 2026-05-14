import React from 'react'

const Child = ({sendMsg}) => {

    let msg = "Hello from child Component.."

    sendMsg(msg)

  return (
    <div>
      
    </div>
  )
}

export default Child
