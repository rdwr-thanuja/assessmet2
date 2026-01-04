import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RecordItem } from './RecordItem';
import { RecordForm } from './RecordForm';
import { AuthContext } from '../context/AuthContext';
import './Dashboard.css'
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper
} from "@mui/material";

export function Dashboard() {

    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext);

    const [records, setRecords] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editIndex, setEditIndex] = useState(null)


    useEffect(() => {
        if (!user) {
            navigate("/login", { replace: true });
            return;
        }
        setRecords(JSON.parse(localStorage.getItem("records")) || [])
    }, [user, navigate]);


    function handlelogout() {
        logout()
        navigate("/login", { replace: true })

    }


    function deleteRecord(index) {
        let updatedRecord = records.filter((value, i) => i !== index);
        setRecords(updatedRecord)
        localStorage.setItem("records", JSON.stringify(updatedRecord));
    }

    function saveRecord(form) {
        const updated = [...records];

        if (editIndex !== null) {
            updated[editIndex] = form;
        } else {
            updated.push(form)
        }

        setRecords(updated)
        localStorage.setItem("records", JSON.stringify(updated));
        setEditIndex(null)
        setShowForm(false)
    }

    if (!user) {
        return <p>Loading...</p>;
    }

    return (
        <>
            <AppBar position="static" sx={{ bgcolor: "#23395B" }}>
                <Toolbar sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    width: "100%"
                }}>
                    <Typography variant="h6">DASHBOARD</Typography>

                    <Stack direction="row" spacing={2}>
                        <Button
                            variant="contained"
                            onClick={handlelogout}
                            sx={{
                                bgcolor: "#CBF7ED",
                                color: "#23395B",
                                height: 40,
                                fontWeight: "bold"
                            }}
                        >
                            Logout
                        </Button>

                        <Button
                            variant="contained"
                            onClick={() => navigate("/profile")}
                            sx={{
                                borderRadius: "50%",
                                width: 50,
                                height: 50,
                                bgcolor: "#CBF7ED",
                                color: "#23395B"
                            }}
                        >
                            Profile
                        </Button>
                    </Stack>
                </Toolbar>
            </AppBar>

            <Box p={2}>
                <Typography
                    variant="h6"
                    textAlign="center"
                    fontWeight="bold"
                    mb={2}
                >
                    Welcome {user.role}
                </Typography>

                {user.role !== "support" && (

                    <Button
                        variant="contained"
                        onClick={() => setShowForm(true)}
                        sx={{ bgcolor: "#406E8E", marginBottom: 1 }}

                    >
                        + Add
                    </Button>

                )}

                <TableContainer component={Paper}>
                    <Table>
                        <TableHead sx={{ bgcolor: "#23395B" }}>
                            <TableRow>
                                {[
                                    "ID",
                                    "Name",
                                    "Email",
                                    "Username",
                                    "Issue",
                                    "Status",
                                    "Role",
                                    "Actions"
                                ].map(head => (
                                    <TableCell key={head} sx={{ color: "white" }}>
                                        {head}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>

                        <TableBody
                            sx={{
                                background:
                                    "linear-gradient(to bottom, #CBF7ED, #8EA8C3)"
                            }}
                        >
                            {records.map((r, i) => {
                                if (
                                    user.role === "customer" &&
                                    user.username !== r.username
                                )
                                    return null;

                                return (
                                    <RecordItem
                                        key={r.id}
                                        record={r}
                                        user={user}
                                        onEdit={() => {
                                            setEditIndex(i);
                                            setShowForm(true);
                                        }}
                                        onDelete={() => deleteRecord(i)}
                                    />
                                );
                            })}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>

            {showForm && (
                <RecordForm
                    records={editIndex !== null ? records[editIndex] : null}
                    onSave={saveRecord}
                    onCancel={() => setShowForm(false)}
                />
            )}
        
        </>
    );
}