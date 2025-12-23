import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
// הוספתי את Box ו-CircularProgress לייבוא
import { Button, Box, CircularProgress } from '@mui/material';
import { Outlet, useNavigate } from 'react-router-dom';
import { useUsers } from '../context/UsersContext';

const Users = () => {
  // שלפתי גם את loading
  const { users, loading } = useUsers();
  const navigate = useNavigate();

  // בדיקת טעינה - מציג ספינר במרכז המסך
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Button
        onClick={() => navigate('new')}
        variant="contained"
        sx={{ margin: "10px" }}
      >
        הוסף משתמש
      </Button>

      <Outlet />

      <TableContainer
        component={Paper}
        sx={{ width: "fit-content", margin: "0 auto" }}
      >
        <Table aria-label="users table" sx={{ "& td, & th": { paddingX: 6, paddingY: 2 } }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>Id</TableCell>
              <TableCell align="right" sx={{ fontWeight: "bold" }}>Name</TableCell>
              <TableCell align="right" sx={{ fontWeight: "bold" }}>Email</TableCell>
              <TableCell align="right" sx={{ fontWeight: "bold" }}>Role</TableCell>
              <TableCell align="right" sx={{ fontWeight: "bold" }}>Created At</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {users.length === 0 ? (
                 <TableRow>
                    <TableCell colSpan={5} align="center">אין משתמשים להצגה</TableCell>
                 </TableRow>
            ) : (
                users.map((user) => (
                  <TableRow key={user.id} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                    <TableCell component="th" scope="row">{user.id}</TableCell>
                    <TableCell align="right">{user.name}</TableCell>
                    <TableCell align="right">{user.email}</TableCell>
                    <TableCell align="right">{user.role}</TableCell>
                    <TableCell align="right">{user.created_at}</TableCell>
                  </TableRow>
                ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default Users;