import {
  Box,
  Button,
  FormControlLabel,
  Switch,
  TextField,
} from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { styled } from "@mui/material/styles";
import Badge from "@mui/material/Badge";
import { useState } from "react";
import { useAppContext } from "../../context/App.Context";

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    // backgroundColor: '#44b700',
    // color: '#44b700',
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    "&::after": {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      borderRadius: "50%",
      //   border: '1px solid currentColor',
      content: '""',
    },
  },
}));

export const EmployeeProfile = () => {
  const { employee, setProcess, dispatcher } = useAppContext();

  const [checked, setChecked] = useState(false);
  const [edit, setEdit] = useState(false);

  const handleChange = () => {
    setChecked((p) => !p);
  };
  const handleEdit = () => setEdit(true)
  
  const handleSubmit = () =>{
    console.log(employee);
    dispatcher({type:"EDIT_EMPLOYEE", payload: employee})
  }


  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          pt: 2,
          pb: 2,
          width: "500px",
          margin: "auto",
          gap: 1,
          border: "1px solid grey",
          borderRadius: 2,
          height: "500px",
        }}
      >
        <Box
          sx={{ display: "flex", flexDirection: "column" }}
          key={employee.employee_id}
        >
          <StyledBadge
            overlap="circular"
            anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
            variant="dot"
            sx={{
              "& .MuiBadge-badge": {
                backgroundColor:
                  employee.employee_status === "on leave" ? "tomato" : "green",
                color:
                  employee.employee_status === "on leave" ? "tomato" : "green",
              },
            }}
          >
            <AccountCircleIcon sx={{ alignSelf: "center" }} fontSize="large" />
          </StyledBadge>

          <TextField
            sx={{ mt: 2 }}
            id="outlined-read-only-input"
            label="First Name"
            defaultValue={employee.first_name}
            variant="standard"
            slotProps={{
              input: {
                readOnly: !edit,
              },
            }}
            onChange={(e)=>employee.first_name=e.target.value}
          />
          <TextField
            sx={{ mt: 2 }}
            id="outlined-read-only-input"
            label="Last Name"
            defaultValue={employee.last_name}
            variant="standard"
            slotProps={{
              input: {
                readOnly: !edit,
              },
            }}
            onChange={(e)=>employee.last_name=e.target.value}
          />

          <TextField
            sx={{ mt: 2 }}
            id="outlined-read-only-input"
            label="Job Title"
            defaultValue={employee.job_title}
            variant="standard"
            slotProps={{
              input: {
                readOnly: !edit,
              },
            }}
            onChange={(e)=>employee.job_title=e.target.value}
          />
          <TextField
            sx={{ mt: 2, borderBottom: employee.salary > 50000? "3px solid green": "3px solid tomato"}}
            id="outlined-read-only-input"
            label="Salary"
            defaultValue={employee.salary}
            variant="standard"
            slotProps={{
              input: {
                readOnly: !edit,
              },
            }}
            onChange={(e)=>employee.salary=e.target.value}
          />

          <FormControlLabel
            control={
              <Switch
                checked={checked}
                onChange={handleChange}
                name="showInfo"
              />
            }
            label="Show Info"
          />
          {checked && (
            <>
              <TextField
                sx={{ mt: 2 }}
                id="outlined-read-only-input"
                label="Phone"
                defaultValue={employee.phone_number}
                variant="standard"
                slotProps={{
                  input: {
                    readOnly: true,
                  },
                }}
              />
              <TextField
                sx={{ mt: 2 }}
                id="outlined-read-only-input"
                label="Bank Account"
                defaultValue={employee.bank_account_number}
                variant="standard"
                slotProps={{
                  input: {
                    readOnly: true,
                  },
                }}
              />
            </>
          )}
          <Box>
            <Button
            sx={{ mt: 2 }}
            variant="contained"
            onClick={handleEdit}
          >
            Edit
          </Button>
          {edit && (
            <>
            <Button
            sx={{ mt: 2, mx:5}}
            variant="contained"
            onClick={handleSubmit}
            >
            Save
          </Button>
          <Button
            sx={{ mt: 2, mx:5}}
            variant="contained"
            onClick={()=>setProcess(false)}
            >
            Back
          </Button>
              </>
              )
          }
          </Box>
          
        </Box>
      </Box>
    </>
  );
};
