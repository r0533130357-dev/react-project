import { 
    Table, 
    TableBody, 
    TableCell, 
    TableContainer, 
    TableHead, 
    TableRow, 
    Paper, 
    Button, 
    Box, 
    CircularProgress, 
    Container, 
    Typography, 
    Avatar, 
    Chip
} from '@mui/material';
import { Outlet, useNavigate } from 'react-router-dom';
import { useUsers } from '../context/UsersContext';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import GroupIcon from '@mui/icons-material/Group';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import PersonIcon from '@mui/icons-material/Person';

const Users = () => {
  const { users, loading } = useUsers();
  const navigate = useNavigate();

  const getRoleChip = (role: string) => {
      let color: "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning" = "default";
      let icon = <PersonIcon />;
      
      switch(role) {
          case 'admin':
              color = "error";
              icon = <AdminPanelSettingsIcon />;
              break;
          case 'agent':
              color = "warning";
              icon = <SupportAgentIcon />;
              break;
          case 'customer':
              color = "info";
              icon = <PersonIcon />;
              break;
      }

      return (
        <Chip 
            icon={icon} 
            label={role} 
            color={color} 
            variant="outlined" 
            size="small" 
            sx={{ fontWeight: 'bold', borderRadius: '8px' }}
        />
      );
  };

  const stringToColor = (string: string) => {
    let hash = 0;
    for (let i = 0; i < string.length; i++) {
      hash = string.charCodeAt(i) + ((hash << 5) - hash);
    }
    let color = '#';
    for (let i = 0; i < 3; i++) {
      const value = (hash >> (i * 8)) & 0xff;
      color += `00${value.toString(16)}`.slice(-2);
    }
    return color;
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 2, mb: 8 }}>
      
      {/* --- כותרת וכפתור הוספה --- */}
      <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          mb: 5,
          pb: 2,
          borderBottom: '1px solid #f0f0f0' 
      }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ 
                  p: 1.5, 
                  borderRadius: '16px', 
                  bgcolor: '#e3f2fd', 
                  color: '#1565c0',
                  boxShadow: '0 4px 10px rgba(21, 101, 192, 0.1)'
              }}>
                 <GroupIcon fontSize="medium" />
              </Box>
              <Box>
                  <Typography variant="h5" fontWeight="700" color="#1a237e">
                      ניהול משתמשים
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                      צפייה וניהול הרשאות למשתמשי המערכת
                  </Typography>
              </Box>
          </Box>

          <Button
            onClick={() => navigate('new')}
            variant="contained"
            startIcon={<PersonAddIcon />}
            sx={{ 
                borderRadius: '12px',
                textTransform: 'none',
                fontWeight: 600,
                padding: '10px 24px',
                bgcolor: '#1976d2',
                boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
                '&:hover': { bgcolor: '#1565c0', boxShadow: '0 6px 16px rgba(25, 118, 210, 0.4)' }
            }}
          >
            הוסף משתמש חדש
          </Button>
      </Box>

      <Box sx={{ mb: 4 }}>
         <Outlet />
      </Box>

      {/* --- טבלה (ללא עמודת פעולות) --- */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ 
            borderRadius: '20px', 
            border: '1px solid #f0f2f5',
            boxShadow: '0 10px 30px rgba(0,0,0,0.02)',
            overflow: 'hidden'
        }}
      >
        <Table aria-label="users table">
          <TableHead sx={{ bgcolor: '#f8f9fa' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold", color: '#546e7a', py: 2 }}>משתמש</TableCell>
              <TableCell align="left" sx={{ fontWeight: "bold", color: '#546e7a' }}>אימייל</TableCell>
              <TableCell align="center" sx={{ fontWeight: "bold", color: '#546e7a' }}>תפקיד</TableCell>
              <TableCell align="center" sx={{ fontWeight: "bold", color: '#546e7a' }}>תאריך הצטרפות</TableCell>
              {/* עמודת פעולות הוסרה מכאן */}
            </TableRow>
          </TableHead>

          <TableBody>
            {users.length === 0 ? (
                 <TableRow>
                    <TableCell colSpan={4} align="center" sx={{ py: 6 }}>
                        <Typography color="text.secondary">לא נמצאו משתמשים במערכת</Typography>
                    </TableCell>
                 </TableRow>
            ) : (
                users.map((user) => (
                  <TableRow 
                    key={user.id} 
                    sx={{ 
                        '&:hover': { bgcolor: '#f1f8e9' },
                        transition: 'background-color 0.2s'
                    }}
                  >
                    <TableCell component="th" scope="row">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar 
                                sx={{ 
                                    bgcolor: stringToColor(user.name), 
                                    width: 40, height: 40,
                                    fontSize: '1rem', fontWeight: 'bold'
                                }}
                            >
                                {user.name.charAt(0).toUpperCase()}
                            </Avatar>
                            <Box>
                                <Typography variant="subtitle2" fontWeight="600">{user.name}</Typography>
                                <Typography variant="caption" color="text.secondary">ID: {user.id}</Typography>
                            </Box>
                        </Box>
                    </TableCell>

                    <TableCell align="left">{user.email}</TableCell>

                    <TableCell align="center">
                        {getRoleChip(user.role)}
                    </TableCell>

                    <TableCell align="center" sx={{ color: 'text.secondary' }}>
                        {new Date(user.created_at).toLocaleDateString('he-IL')}
                    </TableCell>
                    
                    {/* תא עמודת פעולות הוסר מכאן */}
                  </TableRow>
                ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default Users;