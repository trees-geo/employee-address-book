import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { Box, Button, InputAdornment, TextField } from "@mui/material";
import { useAppContext } from "../../context/App.Context";

export const DisplayEmployee = ({handleProcess}) => {
  const {appState: state} = useAppContext();
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pt: 12,
        pb: 2,
        width: "500px",
        margin: "auto",
        gap: 1,
        border: "1px solid grey",
        borderRadius: 2,
        height: "820px",
        flexDirection: "column",
        overflowY: "scroll",
      }}
    >
      {state.map((employee) => {
        return (
          <Box key={employee.employee_id}>
            <TextField
              sx={{ mt: 2 }}
              id="input-with-icon-textfield"
              label="First Name"
              defaultValue={employee.first_name}
              variant="standard"
              slotProps={{
                input: {
                  readOnly: true,
                  startAdornment: (
                    <InputAdornment position="start">
                      <AccountCircleIcon />
                    </InputAdornment>
                  ),
                },
              }}
            />
            <TextField
              sx={{ mt: 2 }}
              id="input-with-icon-textfield"
              label="Last Name"
              defaultValue={employee.last_name}
              variant="standard"
              slotProps={{
                input: {
                  readOnly: true,
                },
              }}
            />
            <Button sx={{ mt: 2 }} variant="contained" onClick={()=>handleProcess(employee)}>
              Process
            </Button>
          </Box>
        );
      })}
    </Box>
  );
};
