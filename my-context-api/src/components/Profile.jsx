import React, { useContext } from 'react'
import UserContext from '../UserContext'

const Profile = () => {

    const getName =useContext(UserContext);

  return (
    <div>
      
      <h2>Profile : {getName}</h2>

    </div>
  )
}

export default Profile
