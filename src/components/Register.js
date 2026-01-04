import { useEffect, useState } from 'react';
import './Register.css'
import { Link, useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Stack,
  MenuItem
} from "@mui/material";

export function Register() {

    const navigate=useNavigate();

    const [users, setUsers] = useState([])
    const [registerData, setRegisterData] = useState({
        id:"",
        name: "",
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: ""
    })

    useEffect(()=>{
        setUsers(JSON.parse(localStorage.getItem("users"))||[])
    },[])

    function register(e) {

        e.preventDefault()

        if (!registerData.name || !registerData.email || !registerData.username || !registerData.password || !registerData.confirmPassword || !registerData.role) {
            alert("All fields required");
            return;
        }
        if (registerData.password !== registerData.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        if (users.find(u => u.username === registerData.username)) {
            alert("Username already exists");
            return;
        }

        const updatedRegData={...registerData,id:Date.now()}
        setRegisterData(updatedRegData)

        const updatedUsers=[...users];

        updatedUsers.push(updatedRegData);
        setUsers(updatedUsers)
        localStorage.setItem("users",JSON.stringify(updatedUsers));

        navigate('/login');

    }

   return (
    <Box
      minHeight="100vh"
      display="flex"
      justifyContent="center"
      alignItems="center"
      sx={{
        background: "linear-gradient(135deg, #CBF7ED, #8EA8C3)"
      }}
    >
      <Paper
        elevation={5}
        sx={{
          bgcolor: "#23395B",
          color: "white",
          p: 4,
          width: { xs: "90%", sm: 360 },
          borderRadius: 2
        }}
      >
        <form onSubmit={register}>
          <Stack spacing={2}>
            <Typography variant="h5" textAlign="center">
              REGISTER
            </Typography>

            <TextField
              label="Name"
              fullWidth
              required
              value={registerData.name}
              onChange={e =>
                setRegisterData({ ...registerData, name: e.target.value })
              }
              sx={textFieldStyle}
            />

            <TextField
              label="Username"
              fullWidth
              required
              value={registerData.username}
              onChange={e =>
                setRegisterData({ ...registerData, username: e.target.value })
              }
              sx={textFieldStyle}
            />

            <TextField
              label="Email"
              type="email"
              fullWidth
              required
              value={registerData.email}
              onChange={e =>
                setRegisterData({ ...registerData, email: e.target.value })
              }
              sx={textFieldStyle}
            />

            <TextField
              label="Password"
              type="password"
              fullWidth
              required
              value={registerData.password}
              onChange={e =>
                setRegisterData({ ...registerData, password: e.target.value })
              }
              sx={textFieldStyle}
            />

            <TextField
              label="Confirm Password"
              type="password"
              fullWidth
              required
              value={registerData.confirmPassword}
              onChange={e =>
                setRegisterData({
                  ...registerData,
                  confirmPassword: e.target.value
                })
              }
              sx={textFieldStyle}
            />

            <TextField
              select
              label="Role"
              fullWidth
              value={registerData.role}
              onChange={e =>
                setRegisterData({ ...registerData, role: e.target.value })
              }
              sx={textFieldStyle}
            >
              <MenuItem value="">Select Role</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
              <MenuItem value="customer">Customer</MenuItem>
              <MenuItem value="support">Support</MenuItem>
            </TextField>

            <Button
              type="submit"
              variant="contained"
              sx={{
                bgcolor: "#CBF7ED",
                color: "#23395B",
                fontWeight: "bold",
                "&:hover": {
                  bgcolor: "#AEEBE0"
                }
              }}
            >
              Register
            </Button>

            <Typography variant="body2" textAlign="center">
              Already have an account?{" "}
              <Link to="/login" style={{ color: "#CBF7ED" }}>
                Login
              </Link>
            </Typography>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}

/* ---------- Shared TextField Style ---------- */
const textFieldStyle = {
  input: { color: "white" },
  label: { color: "white" },
  "& label.Mui-focused": { color: "#CBF7ED" },
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      borderColor: "white"
    },
    "&:hover fieldset": {
      borderColor: "#CBF7ED"
    },
    "&.Mui-focused fieldset": {
      borderColor: "#CBF7ED"
    }
  }
};