import React, { useEffect, useState } from "react";
import type { PrioritiesANDStatuses } from "../models/auth";
import { GetPrioritiesApi, GetStatusesApi,PostPrioritiesApi,PostStatusesApi } from "../services/Service";

// UI Imports
import { Box, Typography, Paper, List, ListItem, ListItemText, Divider } from '@mui/material';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import LabelImportantIcon from '@mui/icons-material/LabelImportant';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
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
            confirmButtonText: "הוספה", // שיניתי מ-Look up לעברית
            cancelButtonText: "ביטול",
            showLoaderOnConfirm: true,
            
            // עיצוב הכפתורים שלך (כחול ואדום)
            customClass: {
                confirmButton: 'my-confirm-btn',
                cancelButton: 'my-cancel-btn',
                popup: 'z-50'
            },

            // newStatusName = הטקסט שהמשתמש כתב בתיבה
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
                    
                    return response; // מחזירים את התשובה כדי להשתמש בה ב-then
                    
                } catch (error) {
                    Swal.showValidationMessage(`שגיאה בשמירה: ${error}`);
                }
            },
            allowOutsideClick: () => !Swal.isLoading()
        }).then((result) => {
            if (result.isConfirmed) {
                // result.value מכיל את מה שהחזרנו מ-preConfirm (את הסטטוס החדש)
                const newStatusData = result.value; 
                setStatuses((prev) => [...prev, newStatusData]); 

                // 2. הודעת הצלחה
                Swal.fire({
                    title: "נוסף בהצלחה!",
                    text: "הסטטוס החדש נוסף למערכת.",
                    icon: "success",
                    confirmButtonText: "סגור",
                    customClass: {
                        confirmButton: "my-purple-btn" // הכפתור הסגול שביקשת להודעת אישור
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
            confirmButtonText: "הוספה", // שיניתי מ-Look up לעברית
            cancelButtonText: "ביטול",
            showLoaderOnConfirm: true,
            
            // עיצוב הכפתורים שלך (כחול ואדום)
            customClass: {
                confirmButton: 'my-confirm-btn',
                cancelButton: 'my-cancel-btn',
                popup: 'z-50'
            },

            // newStatusName = הטקסט שהמשתמש כתב בתיבה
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

                // 2. הודעת הצלחה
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
                backgroundColor: "#E3F2FD", // תכלת בהיר
                color: "#0D47A1",           // כחול כהה
                boxShadow: "none",          // ללא צל
                width: 36,                  // גודל מותאם לכותרת
                height: 36,
                minHeight: 36,
                "&:hover": {
                    backgroundColor: "#BBDEFB" // תכלת מעט כהה יותר
                }
            }}
        >
            <AddIcon fontSize="small" />
        </Fab>
    );

    return (
        <Box
            dir="rtl"
            className="p-6 bg-gray-50 min-h-screen" // רקע אפור בהיר מאוד לכל העמוד
        >
            <div className="max-w-5xl mx-auto">
                <Typography variant="h4" className="mb-8 font-bold text-gray-800 text-center">
                    ניהול הגדרות מערכת
                </Typography>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* --- כרטיס עדיפויות (Priorities) --- */}
                    <Paper elevation={0} className="rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
                        {/* כותרת הכרטיס */}
                        <div className="flex justify-between items-center p-4 bg-white border-b border-gray-100">
                            <div className="flex items-center gap-2">
                                <LabelImportantIcon sx={{ color: '#0D47A1' }} />
                                <Typography variant="h6" className="font-bold text-gray-700">
                                    רמות עדיפות
                                </Typography>
                            </div>
                            {renderAddButton(AddPriority)}
                        </div>

                        {/* רשימת העדיפויות */}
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

                    {/* --- כרטיס סטטוסים (Statuses) --- */}
                    <Paper elevation={0} className="rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
                        {/* כותרת הכרטיס */}
                        <div className="flex justify-between items-center p-4 bg-white border-b border-gray-100">
                            <div className="flex items-center gap-2">
                                <AssignmentTurnedInIcon sx={{ color: '#0D47A1' }} />
                                <Typography variant="h6" className="font-bold text-gray-700">
                                    סטטוסים
                                </Typography>
                            </div>
                            {renderAddButton(AddStatus)}
                        </div>

                        {/* רשימת הסטטוסים */}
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