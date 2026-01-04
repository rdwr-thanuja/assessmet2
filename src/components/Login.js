import { useContext, useState } from 'react';
import './Login.css'
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import {
    Box,
    Button,
    TextField,
    Typography,
    Paper,
    Stack
} from "@mui/material";

export function Login() {

    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const [credentials, setCredentials] = useState({
        username: "",
        password: ""
    })

    function handlelogin(e) {

        e.preventDefault();
        let users = JSON.parse(localStorage.getItem("users")) || [];
        //console.log(users)

        const user = users.find(u => u.username === credentials.username && u.password === credentials.password);
        console.log(user)
        if (!user) {
            alert("Invalid credentials");
            //console.log("invalid")
            return;
        }

        login(user);

        navigate("/dashboard", { replace: true });



    }

    return (
        <Box
            minHeight="100vh"
            display="flex"
            justifyContent="center"
            alignItems={'center'}
            bgcolor={"#f5f5f5"}
            sx={{ background: "linear-gradient(#CBF7ED,#8EA8C3)" }}
        >
            <Paper elevation={4} sx={{ p: 4, width: 360, bgcolor: "#23395B", color: "white" }}>
                <Typography variant="h5" textAlign="center" mb={2}>
                    LOG IN
                </Typography>
                <Box component="form" onSubmit={handlelogin}>
                    <Stack spacing={2}>

                        <TextField
                            label="Username"
                            fullWidth
                            required
                            sx={{
                                input: { color: "white" },                 // typed text
                                label: { color: "white" },
                                "& label.Mui-focused": { color: "#CBF7ED" }, // focused label

                            }}
                            value={credentials.username}
                            onChange={(e) =>
                                setCredentials({
                                    ...credentials,
                                    username: e.target.value
                                })
                            }
                        />
                        <TextField
                            label="Password"
                            type="password"
                            fullWidth
                            required
                            sx={{
                                input: { color: "white" },                 // typed text
                                label: { color: "white" },
                                "& label.Mui-focused": { color: "#CBF7ED" }, // focused label

                            }}
                            value={credentials.password}
                            onChange={(e) =>
                                setCredentials({
                                    ...credentials,
                                    password: e.target.value
                                })
                            }
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            sx={{
                                bgcolor: "#CBF7ED",
                                color: "#23395B",
                                "&:hover": {
                                    bgcolor: "#AEEBE0"
                                }
                            }}
                        >
                            Login
                        </Button>
                    </Stack>
                </Box>
                <Typography mt={2} textAlign="center" variant="body2">
                    No account? {" "}
                    <Link to="/" >
                        Register
                    </Link>
                </Typography>
            </Paper>
        </Box>
    );

}