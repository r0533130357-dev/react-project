import { useEffect, useState } from "react"; 
import { useNavigate } from "react-router-dom";
import type { PrioritiesANDStatuses, Ticket } from "../models/auth";
import { useTickets } from "../context/ticketContext";
import { useAuth } from "../context/AuthContext";
import { GetPrioritiesApi, GetStatusesApi } from "../services/Service";
import Swal from 'sweetalert2';
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionActions from "@mui/material/AccordionActions";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useUsers } from "../context/UsersContext";
// 1. הוספתי את הייבוא הזה
import CircularProgress from '@mui/material/CircularProgress';

const Tickets = () => {
    // 2. שינוי שם: loading -> ticketsLoading
    const { tickets = [], loading: ticketsLoading, deleteTicket, updateTicket } = useTickets();
    
    // 2. שינוי שם: loading -> authLoading
    const { user, loading: authLoading } = useAuth();
    
    const { users,loading:usersLoading } = useUsers();
    
    const [priority, setPriority] = useState<PrioritiesANDStatuses[]>([]);
    const [status, setStatus] = useState<PrioritiesANDStatuses[]>([]);
    const navigate = useNavigate();
    const context = useAuth();
    
    const userRole = context.user?.role;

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

    // 3. יצירת משתנה משותף ובדיקה
    const isLoading = ticketsLoading || authLoading||usersLoading;

    if (isLoading) {
        // 4. החלפת ה-div הפשוט בספינר
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
                <CircularProgress />
            </Box>
        );
    }

    // --- מכאן והלאה זה הקוד המקורי שלך בדיוק ---

    function handleEditTicket(ticket: Ticket) {
        
        const statusOptionsHtml = status
            .map(s => {
                const isSelected = s.name === ticket.status_name ? 'selected' : '';
                return `<option value="${s.id}" ${isSelected}>${s.name}</option>`;
            })
            .join("");

        const priorityOptionsHtml = priority
            .map(p => {
                const isSelected = p.name === ticket.priority_name ? 'selected' : ''; 
                return `<option value="${p.id}" ${isSelected}>${p.name}</option>`;
            })
            .join("");

        let agentOptionsHtml = "";
        
        if (userRole === "admin") {
            const usersOptionsHtml = users
                .filter(u => u.role === "agent")
                .map(u => {
                    return `<option value="${u.id}">${u.name}</option>`; 
                })
                .join("");

            agentOptionsHtml = `
            <div class="mb-4">
                <label for="agentId" class="block text-gray-700 text-sm font-bold mb-2">סוכן מטפל</label>
                <select id="agentId" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm transition-all cursor-pointer">
                    <option value="" disabled ${!ticket.assigned_to ? 'selected' : ''}>בחר סוכן...</option>
                    ${usersOptionsHtml}
                </select>
            </div>`;
        }

        Swal.fire({
            title: 'Edit Ticket',
            html: `
              <form id="swal-form" dir="rtl" class="text-right">
                
                <div class="mb-4">
                    <label for="statusId" class="block text-gray-700 text-sm font-bold mb-2">סטטוס</label>
                    <select id="statusId" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm transition-all cursor-pointer">
                        <option value="" disabled>בחר סטטוס...</option>
                        ${statusOptionsHtml}
                    </select>
                </div>

                <div class="mb-4">
                    <label for="priorityId" class="block text-gray-700 text-sm font-bold mb-2">עדיפות</label>
                    <select id="priorityId" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm transition-all cursor-pointer">
                        <option value="" disabled>בחר עדיפות...</option>
                        ${priorityOptionsHtml}
                    </select>
                </div>
                ${agentOptionsHtml}

              </form>
            `,
            showCancelButton: true,
            confirmButtonText: 'עדכן',
            cancelButtonText: 'ביטול',
            customClass: {
                confirmButton: 'my-confirm-btn',
                cancelButton: 'my-cancel-btn',
                popup: 'z-50'
            },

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
                Swal.fire({
                    title: "Updated!",
                    text: "The ticket has been updated successfully.",
                    icon: "success",
                    confirmButtonText: "סגור",
                    customClass: {
                        confirmButton: "my-purple-btn"
                    }
                });
            }
        });
    }

    return (
        <Box dir="rtl" sx={{ maxWidth: 800, margin: "0 auto", padding: 2 }}>
            {tickets.map((ticket: Ticket) => (
                <Accordion key={ticket.id}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Typography variant="h6" textAlign="right">
                            {ticket.subject}
                        </Typography>
                    </AccordionSummary>

                    <AccordionDetails>
                        <Typography textAlign="right"><strong>id:</strong> {ticket.id}</Typography>
                        <Typography textAlign="right"><strong>תיאור הפנייה:</strong> {ticket.description}</Typography>
                        <Typography textAlign="right"><strong>סטטוס הטיפול:</strong> {ticket.status_name}</Typography>
                        <Typography textAlign="right"><strong>רמת עדיפות:</strong> {ticket.priority_name}</Typography>
                        <Typography textAlign="right"><strong>נפתחה על-ידי:</strong> {ticket.created_by}</Typography>
                        <Typography textAlign="right"><strong>מטופלת על-ידי:</strong> {ticket.assigned_to}</Typography>
                        <Typography textAlign="right"><strong>תאריך פתיחה:</strong> {ticket.created_at}</Typography>
                        <Typography textAlign="right"><strong>עדכון אחרון:</strong> {ticket.updated_at}</Typography>
                    </AccordionDetails>

                    <AccordionActions sx={{ justifyContent: "flex-start" }}>
                        <Button
                            variant="contained"
                            sx={{
                                backgroundColor: "#E3F2FD",
                                color: "#0D47A1",
                                "&:hover": { backgroundColor: "#BBDEFB" },
                                marginLeft: '10px'
                            }}
                            onClick={() => { navigate(`${ticket.id}`) }}
                        >
                            צפייה בפרטי הפנייה
                        </Button>

                        {(userRole === "admin" || userRole === "agent") && (
                            <Tooltip title="ערוך פניה">
                                <IconButton
                                    onClick={() => { handleEditTicket(ticket) }}
                                    sx={{
                                        backgroundColor: "#FFF9C4",
                                        color: "#F57F17",
                                        "&:hover": { backgroundColor: "#FFF176", boxShadow: 3 },
                                        marginRight: 1,
                                    }}
                                >
                                    <EditIcon />
                                </IconButton>
                            </Tooltip>
                        )}


                        {userRole === "admin" && (
                            <Tooltip title="מחק פניה">
                                <IconButton
                                    onClick={() => deleteTicket(ticket)}
                                    sx={{
                                        backgroundColor: "#E3F2FD",
                                        color: "#0D47A1",
                                        "&:hover": { backgroundColor: "#BBDEFB", boxShadow: 3 },
                                        marginRight: 'auto',
                                    }}
                                >
                                    <DeleteIcon />
                                </IconButton>
                            </Tooltip>
                        )}
                    </AccordionActions>
                </Accordion>
            ))}
        </Box>
    );
}

export default Tickets;