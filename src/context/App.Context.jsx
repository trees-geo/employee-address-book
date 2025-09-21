import { useContext, useState } from "react";
import { createContext, useReducer } from "react";

const AppContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAppContext = () => {
  return useContext(AppContext);
};

const reducerFunc = (state, action) => {
  const { type, payload } = action;
  switch (type) {
    case "INIT_DATA":
      return [...payload];
    case "EDIT_EMPLOYEE":
      return state.map((emp) =>
        emp.employee_id == payload.employee_id ? { ...payload } : emp
      );
    default:
      return state;
  }
};

const AppProvider = ({ children }) => {
  const [appState, dispatcher] = useReducer(reducerFunc, []);
  const [process, setProcess] = useState(false);
  const [employee, setEmployee] = useState(null);
  return (
    <AppContext.Provider
      value={{
        appState,
        dispatcher,
        process,
        setProcess,
        employee,
        setEmployee,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;
