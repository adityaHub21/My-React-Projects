import React, { useEffect, useState } from 'react'

const ShowEmployee = () => {

  let employees = [

    { id: 1, name: "Aditya", salary: 15000 },
    { id: 2, name: "Shreyash", salary: 12000 },
    { id: 3, name: "Aniket", salary: 20000 },
    { id: 4, name: "Bhavesh", salary: 10000 },
    { id: 5, name: "Rishabh", salary: 25000 },

  ]

  function loadEmployees() {
    console.log(employees)
  }

  // useEffect(loadEmployees, [])

  let [count , setCount] = useState(0);

  useEffect(() => {
    loadEmployees();
    count++;

    console.log("Count --> " + count)

  }, [count])

  return (
    <div>

      <h2>Show Employees Component</h2>
<button onClick={()=> setCount(count+1)}>Refresh count</button><br /> <br />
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
              employees.map((emp) => (

                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.salary}</td>
                </tr>
              )
              )
            }
          </tbody>
        </table>
      </center>
    </div>
  )
}

export default ShowEmployee
