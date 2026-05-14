import React, { useState } from 'react'
import { updateEmp } from '../service'

const UpdateEmployee = ({ setRefresh }) => {
  const [emp, setEmp] = useState({ id: '', name: '', role: '', salary: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setEmp({ ...emp, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    updateEmp(emp.id, emp)
      .then((res) => {
        alert('Employee updated successfully!')
        setEmp({ id: '', name: '', role: '', salary: '' })
        setRefresh()
      })
      .catch((err) => {
        alert('Failed to update employee. Please try again.')
        console.log(err)
      })
  }

  return (
    <div className="card-content">
      <h2>Update Employee</h2>
      <form className="form-stack" onSubmit={handleSubmit}>
        <label>
          Employee ID
          <input type="text" name="id" value={emp.id} onChange={handleChange} required />
        </label>

        <label>
          Name
          <input type="text" name="name" value={emp.name} onChange={handleChange} required />
        </label>

        <label>
          Role
          <input type="text" name="role" value={emp.role} onChange={handleChange} required />
        </label>

        <label>
          Salary
          <input type="number" name="salary" value={emp.salary} onChange={handleChange} />
        </label>

        <button type="submit" className="primary-btn">
          Update Employee
        </button>
      </form>
    </div>
  )
}

export default UpdateEmployee
