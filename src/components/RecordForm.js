import { useState,useEffect } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Stack
} from "@mui/material";
import './RecordForm.css'

export function RecordForm({ records, onSave, onCancel }) {
    const [form, setForm] = useState(
        records || {
            id: Date.now(),
            name: "",
            email: "",
            username: "",
            issue: "",
            status: "",
            role: ""
        }
    );
    


    return (
        <Dialog open onClose={onCancel} fullWidth maxWidth="xs">
            <DialogTitle sx={{ bgcolor: "#23395B", color: "white" }}>
                {records ? "Edit Record" : "Add Record"}
            </DialogTitle>

            <DialogContent
                sx={{
                    bgcolor: "#23395B",
                    pt: 2
                }}
            >
                <Stack spacing={2}>
                    <TextField
                        label="Name"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        sx={textFieldStyle}
                    />

                    <TextField
                        label="Email"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        sx={textFieldStyle}
                    />

                    <TextField
                        label="Username"
                        value={form.username}
                        onChange={e => setForm({ ...form, username: e.target.value })}
                        sx={textFieldStyle}
                    />

                    <TextField
                        label="Issue"
                        value={form.issue}
                        onChange={e => setForm({ ...form, issue: e.target.value })}
                        sx={textFieldStyle}
                    />

                    <TextField
                        label="Status"
                        value={form.status}
                        onChange={e => setForm({ ...form, status: e.target.value })}
                        sx={textFieldStyle}
                    />

                    <TextField
                        label="Role"
                        value={form.role}
                        onChange={e => setForm({ ...form, role: e.target.value })}
                        sx={textFieldStyle}
                    />
                </Stack>
            </DialogContent>

            <DialogActions sx={{ bgcolor: "#23395B", px: 3, pb: 2 }}>
                <Button
                    onClick={() => onSave(form)}
                    variant="contained"
                    sx={{
                        bgcolor: "#CBF7ED",
                        color: "#23395B",
                        fontWeight: "bold"
                    }}
                >
                    Save
                </Button>

                <Button
                    onClick={onCancel}
                    variant="outlined"
                    sx={{
                        borderColor: "#CBF7ED",
                        color: "#CBF7ED"
                    }}
                >
                    Cancel
                </Button>
            </DialogActions>
        </Dialog>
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
