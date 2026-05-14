import React from 'react'
import { deleteEmp } from '../service'

const DeleteEmployee = ({ id, setRefresh }) => {
  const handleDelete = () => {
    deleteEmp(id)
      .then(() => {
        alert('Employee deleted successfully')
        setRefresh(prev => prev + 1)
      })
      .catch((err) => {
        console.log(err)
      })
  }

  return (
    <button className="secondary-btn" onClick={handleDelete}>
      Delete
    </button>
  )
}

export default DeleteEmployee
