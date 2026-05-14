import React, { useState } from 'react'

const AddEmployee = () => {

    let [employee, setEmployee] = useState({ empname: "", emprole: "", empsalary: "" })

    const handleChange = (e) => {
        let { name, value } = e.target;
        setEmployee({ ...employee, [name]: value })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(employee)
        setEmployee(
            {empname : "" , emprole : "" , empsalary : ""}
        )
    }

    return (
        <div>

            <h1>Add Employee component start..</h1>

            <form onSubmit={handleSubmit}>
                <h3>Enter name : <input type="text" name='empname' value={employee.empname} onChange={handleChange} required /></h3>
                <h3>Enter role : <input type="text" name='emprole' value={employee.emprole} onChange={handleChange} required/></h3>
                <h3>Enter salary : <input type="text" name='empsalary' value={employee.empsalary} onChange={handleChange} required/></h3>

                <button type='submit'>Add Employee</button>

            </form>

        </div>
    )
}

export default AddEmployee
