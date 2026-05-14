import axios from "axios"

export const showAllEmp = () => axios.get("http://localhost:9091/employees");

export const addEmployee = (emp) => axios.post("http://localhost:9091/save", emp);

// export const updateEmp = (emp) => axios.put("http://localhost:9091/update", emp) ;

export const updateEmp = (id, emp) =>
    axios.put(`http://localhost:9091/update/${id}`, emp);

export const deleteEmp = (id) =>
    axios.delete(`http://localhost:9091/delete/${id}`);

