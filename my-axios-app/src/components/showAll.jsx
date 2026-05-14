import React, { useEffect, useState } from 'react'
import { ShowAllEmployee } from '../services';

const showAll = () => {

    let [employees, setEmployees] = useState([])

    useEffect(() => {
        loadEmployee();
    }, []

    )

    const loadEmployee = () => {
        ShowAllEmployee().then((res) => {
            console.log(res.data)
            setEmployees(res.data)
        }).catch((err) => {
            console.log("error -->", err)
        })
    }
    return (
        <div>

            <h2>Show All Employees..</h2>

            <button onClick={loadEmployee}>show All</button> <br /><br />

            <center>
                <table border={1}>
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Role</th>
                            <th>Salary</th>
                        </tr>
                    </thead>
                  <tbody>
                        {
                            employees.map((emp) => (
                                <tr key={emp.id}>
                                    <td>{emp.id}</td>
                                    <td>{emp.name}</td>
                                    <td>{emp.role}</td>
                                    <td>{emp.salary}</td>
                                </tr>
                            ))
                        }
                    </tbody>

                </table>
            </center>

        </div>
    )
}

export default showAll
