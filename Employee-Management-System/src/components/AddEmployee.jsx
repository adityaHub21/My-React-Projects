import { useState } from 'react'
import { addEmployee } from '../service'

const AddEmployee = ({ setAdd }) => {
  const [emp, setEmp] = useState({ name: '', role: '', salary: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setEmp({ ...emp, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    addEmployee(emp)
      .then((res) => {
        alert('Employee added successfully!')
        setEmp({ name: '', role: '', salary: '' })
        setAdd(1)
      })
      .catch((err) => {
        alert('Failed to add employee. Please try again.')
        console.log(err)
      })
  }

  return (
    <div className="card-content">
      <h2>Add Employee</h2>
      <form className="form-stack" onSubmit={handleSubmit}>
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
          Add Employee
        </button>
      </form>
    </div>
  )
}

export default AddEmployee
