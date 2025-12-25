import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { PrioritiesANDStatuses, Ticket } from "../models/auth";
import { useTickets } from "../context/ticketContext";
import { useAuth } from "../context/AuthContext";
import { GetPrioritiesApi, GetStatusesApi } from "../services/Service";
import Swal from 'sweetalert2';
import { useUsers } from "../context/UsersContext";
import {
    Accordion,AccordionSummary,AccordionDetails,AccordionActions,Typography,Button,Box,IconButton,Tooltip,CircularProgress,Container,Chip,Grid,Divider,useTheme,alpha
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EventIcon from '@mui/icons-material/Event';
import PersonIcon from '@mui/icons-material/Person';
import LabelIcon from '@mui/icons-material/Label';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import DescriptionIcon from '@mui/icons-material/Description';

const Tickets = () => {
    const { tickets = [], loading: ticketsLoading, deleteTicket, updateTicket } = useTickets();
    const { loading: authLoading } = useAuth();
    const { users, loading: usersLoading } = useUsers();

    const [priority, setPriority] = useState<PrioritiesANDStatuses[]>([]);
    const [status, setStatus] = useState<PrioritiesANDStatuses[]>([]);
    const navigate = useNavigate();
    const context = useAuth();
    const userRole = context.user?.role;
    const [expandedPanel, setExpandedPanel] = useState<string | false>(false);

    useEffect(() => {
        const fetchPriorities = async () => {
            try {
                const prioritiesData = await GetPrioritiesApi();
                const statusesData = await GetStatusesApi();
                setPriority(prioritiesData);
                setStatus(statusesData);
            }
            catch (error) {
                console.error("Error fetching priorities", error);
            }
        }
        fetchPriorities();
    }, []);

    const isLoading = ticketsLoading || authLoading || usersLoading;

    const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
        setExpandedPanel(isExpanded ? panel : false);
    };

    const getStatusHexColor = (statusName: string | undefined) => {
        const name = (statusName || '').trim().toLowerCase();
        if (name === 'open') return '#64B5F6';
        if (name === 'closed') return '#81C784';
        if (name === 'in progress') return '#FFB74D';
        return '#90A4AE';
    };

    const getPriorityHexColor = (priorityName: string | undefined) => {
        const name = (priorityName || '').trim().toLowerCase();
        if (name === 'high') return '#E57373';
        if (name === 'medium') return '#FFB74D';
        if (name === 'low') return '#81C784';
        return '#B0BEC5';
    };

    function handleEditTicket(ticket: Ticket) {
        const statusOptionsHtml = status.map(s => `<option value="${s.id}" ${s.name === ticket.status_name ? 'selected' : ''}>${s.name}</option>`).join("");
        const priorityOptionsHtml = priority.map(p => `<option value="${p.id}" ${p.name === ticket.priority_name ? 'selected' : ''}>${p.name}</option>`).join("");
        let agentOptionsHtml = "";
        if (userRole === "admin") {
            const usersOptionsHtml = users.filter(u => u.role === "agent").map(u => `<option value="${u.id}">${u.name}</option>`).join("");
            agentOptionsHtml = `<div class="mb-4"><label for="agentId" class="block text-gray-700 text-sm font-bold mb-2">סוכן מטפל</label><select id="agentId" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm transition-all cursor-pointer"><option value="" disabled ${!ticket.assigned_to ? 'selected' : ''}>בחר סוכן...</option>${usersOptionsHtml}</select></div>`;
        }

        Swal.fire({
            title: 'עריכת פניה',
            html: `<form id="swal-form" dir="rtl" class="text-right"><div class="mb-4"><label for="statusId" class="block text-gray-700 text-sm font-bold mb-2">סטטוס</label><select id="statusId" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm transition-all cursor-pointer"><option value="" disabled>בחר סטטוס...</option>${statusOptionsHtml}</select></div><div class="mb-4"><label for="priorityId" class="block text-gray-700 text-sm font-bold mb-2">עדיפות</label><select id="priorityId" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm transition-all cursor-pointer"><option value="" disabled>בחר עדיפות...</option>${priorityOptionsHtml}</select></div>${agentOptionsHtml}</form>`,
            showCancelButton: true,
            confirmButtonText: 'עדכן',
            cancelButtonText: 'ביטול',
            customClass: { confirmButton: 'my-confirm-btn', cancelButton: 'my-cancel-btn', popup: 'z-50' },
            preConfirm: async () => {
                const statusEl = document.getElementById("statusId") as HTMLSelectElement;
                const priorityEl = document.getElementById("priorityId") as HTMLSelectElement;
                const agentEl = document.getElementById("agentId") as HTMLSelectElement;
                const statusVal = statusEl?.value;
                const priorityVal = priorityEl?.value;
                const agentVal = agentEl?.value;
                const updatePayload: any = {};
                if (statusVal) updatePayload.status_id = Number(statusVal);
                if (priorityVal) updatePayload.priority_id = Number(priorityVal);
                if (agentVal) updatePayload.assigned_to = Number(agentVal)
                try {
                    await updateTicket(ticket.id!, updatePayload);
                } catch (err) {
                    Swal.showValidationMessage("שגיאה בעדכון הפניה");
                }
            }
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire({ title: "עודכן!", text: "הפניה עודכנה בהצלחה.", icon: "success", confirmButtonText: "סגור", customClass: { confirmButton: "my-purple-btn" } });
            }
        });
    }

    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container maxWidth={false} sx={{ mt: 2, mb: 8, maxWidth: '1800px' }}>

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 5, pb: 2, borderBottom: '1px solid #f0f0f0' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{ p: 1.5, borderRadius: '16px', bgcolor: '#E3F2FD', color: '#64B5F6', boxShadow: '0 4px 10px rgba(100, 181, 246, 0.1)' }}>
                        <ConfirmationNumberIcon fontSize="medium" />
                    </Box>
                    <Box>
                        <Typography variant="h5" fontWeight="700" color="#546E7A">ניהול פניות (Tickets)</Typography>
                        <Typography variant="body2" color="text.secondary">צפייה, מעקב וטיפול בכל הפניות במערכת</Typography>
                    </Box>
                </Box>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {tickets.length === 0 ? (
                    <Typography textAlign="center" color="text.secondary" sx={{ py: 4 }}>לא נמצאו פניות להצגה.</Typography>
                ) : (
                    tickets.map((ticket: Ticket) => {
                        const statusHexColor = getStatusHexColor(ticket.status_name);
                        const priorityHexColor = getPriorityHexColor(ticket.priority_name);
                        const isExpanded = expandedPanel === `panel-${ticket.id}`;

                        return (
                            <Accordion
                                key={ticket.id}
                                expanded={isExpanded}
                                onChange={handleChange(`panel-${ticket.id}`)}
                                disableGutters
                                elevation={0}
                                sx={{
                                    bgcolor: isExpanded ? '#ffffff' : alpha(statusHexColor, 0.08),
                                    border: '1px solid',
                                    borderColor: alpha(statusHexColor, 0.2),
                                    borderRadius: '16px !important',
                                    '&:before': { display: 'none' },
                                    mb: 2,
                                    transition: 'all 0.3s ease',
                                    borderRight: `6px solid ${statusHexColor}`,
                                    '&:hover': {
                                        bgcolor: alpha(statusHexColor, 0.12),
                                        boxShadow: `0 8px 20px ${alpha(statusHexColor, 0.1)}`,
                                        transform: 'translateY(-2px)'
                                    }
                                }}
                            >
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon sx={{ color: statusHexColor }} />}
                                    sx={{
                                        px: { xs: 2, md: 3 },
                                        py: 1.5,
                                        borderRadius: isExpanded ? '16px 16px 0 0' : '16px',
                                        '& .MuiAccordionSummary-content': {
                                            display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2
                                        }
                                    }}
                                >
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
                                        <Typography variant="h6" fontWeight="700" sx={{ color: '#455A64' }}>
                                            {ticket.subject || 'ללא נושא'}
                                        </Typography>
                                        <Typography variant="caption" sx={{ bgcolor: 'white', color: statusHexColor, px: 1, py: 0.5, borderRadius: '8px', fontWeight: 'bold', border: `1px solid ${alpha(statusHexColor, 0.3)}` }}>
                                            #{ticket.id}
                                        </Typography>
                                    </Box>

                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Chip
                                            label={ticket.status_name || 'unknown'}
                                            sx={{ bgcolor: statusHexColor, color: '#fff', fontWeight: 'bold', height: 24, boxShadow: `0 2px 5px ${alpha(statusHexColor, 0.3)}` }}
                                        />
                                        <Chip
                                            label={ticket.priority_name || 'unknown'}
                                            sx={{ fontWeight: 'bold', height: 24, bgcolor: 'white', color: priorityHexColor, borderColor: priorityHexColor, border: '1px solid' }}
                                        />
                                    </Box>
                                </AccordionSummary>

                                <Divider sx={{ borderColor: alpha(statusHexColor, 0.1) }} />
                                <AccordionDetails sx={{ px: { xs: 2, md: 3 }, py: 4, bgcolor: '#ffffff' }} dir="rtl">
                                    <Grid container spacing={3} sx={{ textAlign: 'right' }}>

                                     
                                        <Grid size={{ xs:12}}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5, color: statusHexColor }}>
                                                <DescriptionIcon fontSize="small" />
                                                <Typography variant="subtitle2" fontWeight="bold">תיאור הפנייה:</Typography>
                                            </Box>

                                            <Typography
                                                variant="body1"
                                                sx={{
                                                    whiteSpace: 'pre-wrap',
                                                    bgcolor: alpha(statusHexColor, 0.04),
                                                    borderRadius: 3,
                                                    border: `1px solid ${alpha(statusHexColor, 0.15)}`,
                                                    color: '#546E7A',
                                                    minHeight: '120px',
                                                    lineHeight: 1.6,
                                                    fontSize: '1rem',
                                                    width: '100%',
                                                    boxSizing: 'border-box' 
                                                }}
                                            >
                                                {ticket.description || 'אין תיאור'}
                                            </Typography>
                                        </Grid>

                                        {userRole === "admin" && (
                                            <>
                                                 <Grid size={{xs:6, md:3}}>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#78909C', mb: 0.5 }}>
                                                        <PersonIcon fontSize="small" sx={{ color: statusHexColor }} />
                                                        <Typography variant="body2">נפתחה על-ידי:</Typography>
                                                    </Box>
                                                    <Typography fontWeight="600" color="#455A64">
                                                        {ticket.created_by_name}
                                                    </Typography>
                                                </Grid>

                                                 <Grid size={{xs:6, md:3}}>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#78909C', mb: 0.5 }}>
                                                        <SupportAgentIcon fontSize="small" sx={{ color: statusHexColor }} />
                                                        <Typography variant="body2">מטופלת על-ידי:</Typography>
                                                    </Box>
                                                    <Typography fontWeight="600" color="#455A64">
                                                        {ticket.assigned_to_name || 'טרם שויך'}
                                                    </Typography>
                                                </Grid>
                                            </>
                                        )}


                                        <Grid size={{xs:6, md:3}}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#78909C', mb: 0.5 }}>
                                                <LabelIcon fontSize="small" sx={{ color: statusHexColor }} />
                                                <Typography variant="body2">סטטוס נוכחי:</Typography>
                                            </Box>
                                            <Typography fontWeight="700" sx={{ color: statusHexColor }}>
                                                {ticket.status_name || 'לא מוגדר'}
                                            </Typography>
                                        </Grid>

                                        <Grid size={{xs:6, md:3}}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#78909C', mb: 0.5 }}>
                                                <EventIcon fontSize="small" sx={{ color: statusHexColor }} />
                                                <Typography variant="body2">נוצר בתאריך:</Typography>
                                            </Box>
                                            <Typography fontWeight="600" color="#455A64">
                                                {ticket.created_at ? new Date(ticket.created_at).toLocaleDateString('he-IL') : 'לא ידוע'}
                                            </Typography>
                                        </Grid>
                                    </Grid>
                                </AccordionDetails>

                                <Divider />

                                <AccordionActions sx={{ p: 2, bgcolor: '#FAFAFA', justifyContent: 'space-between' }}>
                                    <Button
                                        variant="outlined"
                                        startIcon={<VisibilityIcon />}
                                        onClick={() => { navigate(`${ticket.id}`) }}
                                        sx={{
                                            borderRadius: '10px',
                                            fontWeight: 600,
                                            borderColor: statusHexColor,
                                            color: statusHexColor,
                                            '&:hover': { borderColor: statusHexColor, bgcolor: alpha(statusHexColor, 0.05) }
                                        }}
                                    >
                                        צפייה בפרטים מלאים ותגובות
                                    </Button>

                                    <Box>
                                        {(userRole === "admin" || userRole === "agent") && (
                                            <Tooltip title="עריכת סטטוס ופרטים">
                                                <IconButton
                                                    onClick={() => { handleEditTicket(ticket) }}
                                                    sx={{ color: '#FFB74D', bgcolor: alpha('#FFB74D', 0.1), mr: 1, '&:hover': { bgcolor: alpha('#FFB74D', 0.2) } }}
                                                >
                                                    <EditIcon />
                                                </IconButton>
                                            </Tooltip>
                                        )}

                                        {userRole === "admin" && (
                                            <Tooltip title="מחיקת פניה לצמיתות">
                                                <IconButton
                                                    onClick={() => deleteTicket(ticket)}
                                                    sx={{ color: '#E57373', bgcolor: alpha('#E57373', 0.1), '&:hover': { bgcolor: alpha('#E57373', 0.2) } }}
                                                >
                                                    <DeleteIcon />
                                                </IconButton>
                                            </Tooltip>
                                        )}
                                    </Box>
                                </AccordionActions>
                            </Accordion>
                        );
                    })
                )}
            </Box>
        </Container>
    );
}

export default Tickets;