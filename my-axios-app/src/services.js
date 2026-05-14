import axios from "axios";

export const ShowAllEmployee = () => axios.get("http://localhost:8082/show-all-emps");