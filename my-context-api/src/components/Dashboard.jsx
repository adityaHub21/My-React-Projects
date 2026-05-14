import React, { useContext } from 'react'
import UserContext from '../UserContext';

const Dashboard = () => {

     const getName =useContext(UserContext);


  return (
    <div>
      
      <h2>Dashboard : {getName}</h2>


    </div>
  )
}

export default Dashboard
