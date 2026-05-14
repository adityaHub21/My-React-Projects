import React, { useEffect, useState } from 'react'
import { showAllEmp } from '../service'
import DeleteEmployee from './DeleteEmployee'

const ShowEmployee = ({ refresh, setRefresh }) => {
  const [emps, setEmps] = useState([])

  useEffect(() => {
    loadEmployee()
  }, [refresh])

  const loadEmployee = () => {
    showAllEmp()
      .then((res) => {
        setEmps(res.data)
      })
      .catch((err) => {
        console.log(err)
      })
  }

  return (
    <div className="card-content">
      <h2>All Employees</h2>
      <div className="table-wrapper">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Role</th>
              <th>Salary</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {emps.length === 0 ? (
              <tr>
                <td colSpan={5} className="no-data">
                  No employee records found.
                </td>
              </tr>
            ) : (
              emps.map((e) => (
                <tr key={e.id}>
                  <td>{e.id}</td>
                  <td>{e.name}</td>
                  <td>{e.role}</td>
                  <td>{e.salary}</td>
                  <td>
                    <DeleteEmployee id={e.id} setRefresh={setRefresh} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ShowEmployee
