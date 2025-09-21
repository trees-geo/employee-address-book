import axios from "axios";
import { useEffect, useReducer, useState } from "react";
import { DisplayEmployee } from "./components/display/displayEmployee";
import { EmployeeProfile } from "./components/profile/EmployeeProfile";

function App() {
  const [process, setProcess] = useState(false);
  const [employee, setEmployee] = useState(null);


  // useEffect(()=>{
  //   console.log({employee, process})
  // },[process, employee])

  const handleProcess = (emp) => {
    // console.log(emp)
    setProcess(true);
    setEmployee(JSON.parse(JSON.stringify(emp)))
  };

  const reducer = (state, action) => {
    const { type, payload } = action;
    switch (type) {
      case "ALL_USERS":
        return payload;
      case "EDIT_EMPLOYEE":
        return state.map((emp)=>emp.employee_id==payload.employee_id?{...payload}:emp)
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(reducer, []);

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
        dispatch({ type: "ALL_USERS", payload: initialData });
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);
  // console.log(process);

   console.log({state, employee, process})
  return !process ? (
    <DisplayEmployee
      state={state}
      handleProcess={handleProcess}
    />
  ) : (
    <EmployeeProfile employee={employee} setProcess={setProcess} dispatch={dispatch} />
  );
}

export default App;
