import React from 'react'

const Dashboard = () => {

    const user = localStorage.getItem("uname");

  return (
    <div>
      
      <h2>Welcome to Dashboard ... {user}</h2>

    </div>
  )
}

export default Dashboard
