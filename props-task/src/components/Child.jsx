import React from 'react'

const Child = ({sendMsg}) => {

  let msg = " Hello dalle kya chal raha he bsdk child.."; 

  sendMsg(msg)

  return (
    <div>

      <h2>Child Component shows...</h2> <br />
      
    </div>
  )
}

export default Child
