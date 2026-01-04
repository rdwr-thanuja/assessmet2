import './RecordItem.css'
import { TableRow, TableCell, Button, Stack } from "@mui/material";

export function RecordItem({ record, user,onEdit,onDelete }) {
    return (
        <TableRow>
      <TableCell align="center">{record.id}</TableCell>
      <TableCell align="center">{record.name}</TableCell>
      <TableCell align="center">{record.email}</TableCell>
      <TableCell align="center">{record.username}</TableCell>
      <TableCell align="center">{record.issue}</TableCell>
      <TableCell align="center">{record.status}</TableCell>
      <TableCell align="center">{record.role}</TableCell>

      <TableCell align="center">
        <Stack direction="row" spacing={1} justifyContent="center">
          {(user.role === "admin" || user.role === "support") && (
            <Button
              variant="contained"
              size="small"
              onClick={onEdit}
              sx={{
                bgcolor: "#23395B",
                "&:hover": { bgcolor: "#1b2f4a" }
              }}
            >
              Edit
            </Button>
          )}

          {(user.role === "admin" ||
            (user.role === "customer" &&
              record.username === user.username)) && (
            <Button
              variant="contained"
              size="small"
              onClick={onDelete}
              sx={{
                bgcolor: "#23395B",
                "&:hover": { bgcolor: "#1b2f4a" }
              }}
            >
              Delete
            </Button>
          )}
        </Stack>
      </TableCell>
    </TableRow>
  );
}