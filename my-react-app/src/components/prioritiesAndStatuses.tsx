import React, { useEffect, useState } from "react";
import type { PrioritiesANDStatuses } from "../models/auth";
import { GetPrioritiesApi, GetStatusesApi, PostPrioritiesApi, PostStatusesApi } from "../services/Service";

// UI Imports
import { Box, Typography, Paper, List, ListItem, ListItemText, Divider } from '@mui/material';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import LabelImportantIcon from '@mui/icons-material/LabelImportant';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import TuneIcon from '@mui/icons-material/Tune'; // הוספתי את האייקון לכותרת
import Swal from "sweetalert2";

const PrioritiesAndStatuses = () => {
    const [priorities, setPriorities] = useState<PrioritiesANDStatuses[]>([]);
    const [statuses, setStatuses] = useState<PrioritiesANDStatuses[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // הבאת עדיפויות
                const prioritiesData = await GetPrioritiesApi();
                setPriorities(prioritiesData);

                // הבאת סטטוסים
                const statusesData = await GetStatusesApi();
                setStatuses(statusesData);
            } catch (error) {
                console.error("Failed to fetch data", error);
            }
        }
        fetchData();
    }, []);

    const AddStatus = () => {
        Swal.fire({
            title: "הוסף שם סטטוס חדש",
            input: "text",
            inputAttributes: {
                autocapitalize: "off"
            },
            showCancelButton: true,
            confirmButtonText: "הוספה",
            cancelButtonText: "ביטול",
            showLoaderOnConfirm: true,
            customClass: {
                confirmButton: 'my-confirm-btn',
                cancelButton: 'my-cancel-btn',
                popup: 'z-50'
            },
            preConfirm: async (newStatusName) => {
                if (!newStatusName) {
                    Swal.showValidationMessage(`חובה להזין שם לסטטוס`);
                    return;
                }
                try {
                    const response = await PostStatusesApi(newStatusName);
                    if (!response) {
                        throw new Error("No response from server");
                    }
                    return response;
                } catch (error) {
                    Swal.showValidationMessage(`שגיאה בשמירה: ${error}`);
                }
            },
            allowOutsideClick: () => !Swal.isLoading()
        }).then((result) => {
            if (result.isConfirmed) {
                const newStatusData = result.value;
                setStatuses((prev) => [...prev, newStatusData]);
                Swal.fire({
                    title: "נוסף בהצלחה!",
                    text: "הסטטוס החדש נוסף למערכת.",
                    icon: "success",
                    confirmButtonText: "סגור",
                    customClass: {
                        confirmButton: "my-purple-btn"
                    }
                });
            }
        });
    }

    const AddPriority = () => {
        Swal.fire({
            title: "הוסף שם עדיפות חדש",
            input: "text",
            inputAttributes: {
                autocapitalize: "off"
            },
            showCancelButton: true,
            confirmButtonText: "הוספה",
            cancelButtonText: "ביטול",
            showLoaderOnConfirm: true,
            customClass: {
                confirmButton: 'my-confirm-btn',
                cancelButton: 'my-cancel-btn',
                popup: 'z-50'
            },
            preConfirm: async (newStatusName) => {
                if (!newStatusName) {
                    Swal.showValidationMessage(`חובה להזין שם לעדיפות`);
                    return;
                }
                try {
                    const response = await PostPrioritiesApi(newStatusName);
                    if (!response) {
                        throw new Error("No response from server");
                    }
                    return response;
                } catch (error) {
                    Swal.showValidationMessage(`שגיאה בשמירה: ${error}`);
                }
            },
            allowOutsideClick: () => !Swal.isLoading()
        }).then((result) => {
            if (result.isConfirmed) {
                const newPriorityData = result.value.data;
                console.log(newPriorityData)
                setPriorities((prev) => [...prev, newPriorityData]);
                Swal.fire({
                    title: "נוסף בהצלחה!",
                    text: "העדיפות החדשה נוספה למערכת.",
                    icon: "success",
                    confirmButtonText: "סגור",
                    customClass: {
                        confirmButton: "my-purple-btn"
                    }
                });
            }
        });
    }

    const renderAddButton = (onClickAction: () => void) => (
        <Fab
            size="small"
            onClick={onClickAction}
            aria-label="add"
            sx={{
                backgroundColor: "#E3F2FD",
                color: "#0D47A1",
                boxShadow: "none",
                width: 36,
                height: 36,
                minHeight: 36,
                "&:hover": {
                    backgroundColor: "#BBDEFB"
                }
            }}
        >
            <AddIcon fontSize="small" />
        </Fab>
    );

    return (
        <Box
            dir="rtl"
            className="p-6 bg-gray-50 min-h-screen"
        >
            <div className="max-w-5xl mx-auto">
                
                {/* --- כאן השינוי היחיד: החלפת הכותרת הישנה בכותרת המעוצבת --- */}
                <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    mb: 5,
                    pb: 2,
                    borderBottom: '1px solid #e0e0e0' 
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Box sx={{ 
                            p: 1.5, 
                            borderRadius: '16px', 
                            bgcolor: '#fff3e0', 
                            color: '#ef6c00',
                            boxShadow: '0 4px 10px rgba(239, 108, 0, 0.1)'
                        }}>
                           <TuneIcon fontSize="medium" />
                        </Box>
                        <Box>
                            <Typography variant="h5" fontWeight="700" color="#1a237e">
                                הגדרות מערכת
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                ניהול תהליכי עבודה, סטטוסים ועדיפויות
                            </Typography>
                        </Box>
                    </Box>
                </Box>
                {/* --- סוף השינוי --- */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* --- כרטיס עדיפויות (ללא שינוי) --- */}
                    <Paper elevation={0} className="rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
                        <div className="flex justify-between items-center p-4 bg-white border-b border-gray-100">
                            <div className="flex items-center gap-2">
                                <LabelImportantIcon sx={{ color: '#0D47A1' }} />
                                <Typography variant="h6" className="font-bold text-gray-700">
                                    רמות עדיפות
                                </Typography>
                            </div>
                            {renderAddButton(AddPriority)}
                        </div>

                        <List className="py-0">
                            {priorities.map((priority, index) => (
                                <React.Fragment key={priority.id}>
                                    <ListItem
                                        className="hover:bg-blue-50 transition-colors cursor-default"
                                        sx={{ py: 2 }}
                                    >
                                        <div className="w-2 h-2 rounded-full bg-blue-500 ml-3"></div>
                                        <ListItemText
                                            primary={priority.name}
                                            primaryTypographyProps={{ fontWeight: 500, color: 'text.primary' }}
                                        />
                                    </ListItem>
                                    {index < priorities.length - 1 && <Divider component="li" />}
                                </React.Fragment>
                            ))}
                            {priorities.length === 0 && (
                                <div className="p-8 text-center text-gray-400">אין עדיפויות להצגה</div>
                            )}
                        </List>
                    </Paper>

                    {/* --- כרטיס סטטוסים (ללא שינוי) --- */}
                    <Paper elevation={0} className="rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
                        <div className="flex justify-between items-center p-4 bg-white border-b border-gray-100">
                            <div className="flex items-center gap-2">
                                <AssignmentTurnedInIcon sx={{ color: '#0D47A1' }} />
                                <Typography variant="h6" className="font-bold text-gray-700">
                                    סטטוסים
                                </Typography>
                            </div>
                            {renderAddButton(AddStatus)}
                        </div>

                        <List className="py-0">
                            {statuses.map((status, index) => (
                                <React.Fragment key={status.id}>
                                    <ListItem
                                        className="hover:bg-green-50 transition-colors cursor-default"
                                        sx={{ py: 2 }}
                                    >
                                        <div className="w-2 h-2 rounded-full bg-green-500 ml-3"></div>
                                        <ListItemText
                                            primary={status.name}
                                            primaryTypographyProps={{ fontWeight: 500, color: 'text.primary' }}
                                        />
                                    </ListItem>
                                    {index < statuses.length - 1 && <Divider component="li" />}
                                </React.Fragment>
                            ))}
                            {statuses.length === 0 && (
                                <div className="p-8 text-center text-gray-400">אין סטטוסים להצגה</div>
                            )}
                        </List>
                    </Paper>

                </div>
            </div>
        </Box>
    );
}

export default PrioritiesAndStatuses;