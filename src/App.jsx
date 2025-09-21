import axios from "axios";
import {  useEffect } from "react";
import { DisplayEmployee } from "./components/display/displayEmployee";
import { EmployeeProfile } from "./components/profile/EmployeeProfile";
import { useAppContext } from './context/App.Context';

function App() {
  const {dispatcher, process, setProcess, setEmployee} = useAppContext();

  const handleProcess = (emp) => {
    // console.log(emp)
    setProcess(true);
    setEmployee(JSON.parse(JSON.stringify(emp)))
  };

  useEffect(() => {
    axios
      .get("http://localhost:5173/data.json")
      .then((response) => {
        const initialData = response.data.map((eachObj) => {
          const {
            employee_id,
            first_name,
            last_name,
            job_title,
            salary,
            employee_status,
            phone_number,
            bank_account_number,
          } = eachObj;
          return {
            employee_id,
            first_name,
            last_name,
            job_title,
            salary,
            employee_status,
            phone_number,
            bank_account_number,
          };
        });
        dispatcher({ type: "INIT_DATA", payload: initialData });
      })
      .catch((e) => {
        console.log(e);
      });
  }, [dispatcher]);
  // console.log(process);

  return !process ? (
    <DisplayEmployee handleProcess={handleProcess}/>
  ) : (
    <EmployeeProfile/>
  );
}

export default App;
