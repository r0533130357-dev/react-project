import { useForm } from "react-hook-form";
import type { PrioritiesANDStatuses, Ticket } from "../models/auth";
import { useAuth } from "../context/AuthContext";
import { useTickets } from "../context/ticketContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { GetPrioritiesApi } from "../services/Service";
import { TextField, Button, Paper, Typography, Box, Container, MenuItem } from "@mui/material";
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';

const AddTicket = () => {
    const [priority, setPriority] = useState<PrioritiesANDStatuses[]>([]);

    useEffect(() => {
        const fetchPriorities = async () => {
            try {
                setPriority(await GetPrioritiesApi())
            } catch (error) {
                console.error("Error fetching priorities", error)
            } 
        }
        fetchPriorities()
    }, []);

    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm<Ticket>();
    const context = useAuth();
    const user = context?.user;
    const { addNewTicket } = useTickets();

    const onSubmit = async (data: Ticket) => {
        try {
            data.assigned_to = user?.id || 0;
            addNewTicket(data);
            navigate('/dashboard/tickets');
        } catch (error) {
            console.error("Adding ticket failed", error);
        }
    }

    return (
        <Container maxWidth="sm">
            <Paper elevation={4} sx={{ mt: 4, p: 4, borderRadius: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 1 }}>
                    <ConfirmationNumberIcon color="primary" fontSize="large" />
                    <Typography variant="h5" component="h2" fontWeight="bold">
                        יצירת פניה חדשה
                    </Typography>
                </Box>

                <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
                    <TextField
                        margin="normal"
                        fullWidth
                        id="title"
                        label="נושא הפניה"
                        error={!!errors.subject}
                        helperText={errors.subject?.message}
                        {...register("subject", { required: "title is required" })}
                    />

                    <TextField
                        margin="normal"
                        fullWidth
                        id="description"
                        label="תיאור"
                        multiline
                        rows={4}
                        error={!!errors.description}
                        helperText={errors.description?.message}
                        {...register("description", { required: "Description is required" })}
                    />

                    <TextField
                        margin="normal"
                        fullWidth
                        select
                        id="priority"
                        label="עדיפות"
                        defaultValue=""
                        error={!!errors.priority_id}
                        helperText={errors.priority_id?.message}
                        {...register("priority_id", { required: "Priority is required" })}
                    >
                        <MenuItem value="" disabled>בחר עדיפות</MenuItem>
                        {priority.map((p) => (
                            <MenuItem key={p.id} value={p.id}>
                                {p.name}
                            </MenuItem>
                        ))}
                    </TextField>

                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        sx={{ mt: 4, py: 1.5, borderRadius: 2 }}
                    >
                        שלח פניה
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
};

export default AddTicket;