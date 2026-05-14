import React, { useEffect, useState } from 'react'
import { showAllEmployee } from '../services';

const FindAllComponents = () => {

    let [emps, setEmps] = useState([])

    useEffect(() => {
        loadEmployee();
    }, [])

    const loadEmployee = () => {
        let empls = showAllEmployee();
        setEmps(empls)
    }

    return (
        <div>
            <h2>Find all Components</h2>

            <center>
    <table border={1}>
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Salary</th>
            </tr>
        </thead>

        <tbody>
            {
                emps.map(emp => (
                    <tr key={emp.id}>
                        <td>{emp.id}</td>
                        <td>{emp.name}</td>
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
export default FindAllComponents; 