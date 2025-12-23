import { useEffect, useState, useRef, useCallback } from "react";
import { useParams } from "react-router-dom";
import { 
    Avatar, Box, CircularProgress, Fade, IconButton, 
    Paper, TextField, Typography, CssBaseline, Chip, Container 
} from "@mui/material";
import { Send, Person, Circle } from "@mui/icons-material";
import { useAuth } from "../context/AuthContext";
import { CommentsApi, AddCommentsApi, GetTicketByIdApi } from "../services/Service";
import type { Ticket } from "../models/auth";

// הגדרת טיפוס גמישה לטיפול בשגיאות כתיב מהשרת
interface CommentType {
    id: number;
    content: string;
    created_at: string;
    author_id?: number; 
    author_name?: string;
    name?: string;
}

// פונקציה לראשי תיבות
const getInitials = (name: string): string => {
    if (!name) return "U";
    return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
};

// --- רכיב הבועה (MessageBubble) ---
const MessageBubble = ({ comment, isCurrentUser }: { comment: CommentType, isCurrentUser: boolean }) => {
    // שליפת השם (תמיכה בכל הווריאציות)
    const authorName = comment.author_name  || comment.name || "User";

    return (
        <Fade in timeout={400}>
            <Box sx={{
                display: 'flex',
                width: '100%',
                mb: 2,
                gap: 1.5,
                // כיוון: אני משמאל, הוא מימין (ב-RTL)
                flexDirection: isCurrentUser ? 'row-reverse' : 'row',
                alignItems: 'flex-start'
            }}>
                <Avatar sx={{
                    width: 36, height: 36,
                    bgcolor: isCurrentUser ? '#4F46E5' : '#64748b',
                    fontSize: '0.85rem'
                }}>
                    {getInitials(authorName)}
                </Avatar>

                <Box sx={{ maxWidth: '75%', display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5, flexDirection: isCurrentUser ? 'row-reverse' : 'row' }}>
                        <Typography variant="caption" sx={{ fontWeight: 600, color: '#475569' }}>
                            {authorName}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                            {new Date(comment.created_at).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}
                        </Typography>
                    </Box>

                    <Paper elevation={0} sx={{
                        p: 1.5,
                        px: 2,
                        bgcolor: isCurrentUser ? '#eef2ff' : '#ffffff',
                        color: '#1e293b',
                        border: '1px solid',
                        borderColor: isCurrentUser ? '#c7d2fe' : '#e2e8f0',
                        borderRadius: 3,
                        // עיצוב ה"זנב" של הבועה
                        borderTopLeftRadius: isCurrentUser ? 0 : 20,
                        borderTopRightRadius: isCurrentUser ? 20 : 0,
                        textAlign: 'right',
                        position: 'relative',
                        wordBreak: 'break-word'
                    }}>
                        <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
                            {comment.content}
                        </Typography>
                    </Paper>
                </Box>
            </Box>
        </Fade>
    );
};

// --- העמוד הראשי ---
const CommentsPage = () => {
    const { id } = useParams<{ id: string }>();
    const ticketId = Number(id);
    const { user } = useAuth();
    
    const [comments, setComments] = useState<CommentType[]>([]);
    const [newMessage, setNewMessage] = useState("");
    const [ticket, setTicket] = useState<Ticket | null>(null);
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });

    useEffect(() => { scrollToBottom(); }, [comments]);

    useEffect(() => {
        if (!id || isNaN(ticketId)) return;
        const fetchData = async () => {
            try {
                setLoading(true);
                const [commentsRes, ticketRes] = await Promise.all([
                    CommentsApi(ticketId),
                    GetTicketByIdApi(ticketId)
                ]);
                setComments(commentsRes);
                setTicket(ticketRes);
            } catch (error) {
                console.error("Error fetching data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id, ticketId]);

    // הלוגיקה שתוקנה (המרה לסטרינגים)
    const isMyMessage = (comment: CommentType) => {
        if (!user) return false;
        const authorId = comment.author_id ;
        return String(user.id) === String(authorId);
    };

    const handleSendComment = useCallback(async () => {
        if (!newMessage.trim() || !id) return;
        setSending(true);
        try {
            await AddCommentsApi(ticketId, newMessage);
            const response = await CommentsApi(ticketId);
            setComments(response);
            setNewMessage("");
        } catch (error) {
            console.error("Error sending", error);
        } finally {
            setSending(false);
        }
    }, [newMessage, id, ticketId]);

    if (loading) return (
        <Box sx={{ display: 'flex', justifyContent: 'center', height: '100vh', alignItems: 'center' }}>
            <CircularProgress />
        </Box>
    );

    const isClosed = ticket?.status_id === 2; 

    return (
        <Box sx={{ 
            bgcolor: '#f1f5f9', 
            minHeight: '100vh', 
            py: 3, 
            direction: 'rtl' 
        }}>
            <CssBaseline />
            
            <Container maxWidth="md" sx={{ p: 0 }}> {/* מגביל את הרוחב ל-sm (בערך 600px) */}
                <Paper 
                    elevation={3} 
                    sx={{ 
                        height: '85vh', 
                        display: 'flex', 
                        flexDirection: 'column', 
                        borderRadius: 4, 
                        overflow: 'hidden' 
                    }}
                >
                    {/* --- כותרת וסטטוס --- */}
                    <Box sx={{ 
                        p: 2, 
                        borderBottom: '1px solid #e2e8f0', 
                        bgcolor: '#fff',
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center' 
                    }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar sx={{ bgcolor: '#4F46E5', width: 40, height: 40 }}>
                                <Person />
                            </Avatar>
                            <Box>
                                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', lineHeight: 1.2 }}>
                                    פנייה #{ticketId}
                                </Typography>
                                <Typography variant="caption" sx={{ color: '#64748b' }}>
                                    {ticket?.subject}
                                </Typography>
                            </Box>
                        </Box>

                        {/* תגית הסטטוס המעוצבת */}
                        <Chip 
                            icon={<Circle sx={{ fontSize: '10px !important' }} />}
                            label={isClosed ? "סגור" : "פתוח"} 
                            size="small"
                            sx={{ 
                                bgcolor: isClosed ? '#f1f5f9' : '#dcfce7',
                                color: isClosed ? '#64748b' : '#166534',
                                fontWeight: 'bold',
                                border: '1px solid',
                                borderColor: isClosed ? '#e2e8f0' : '#bbf7d0',
                                '& .MuiChip-icon': {
                                    color: isClosed ? '#94a3b8' : '#22c55e'
                                }
                            }} 
                        />
                    </Box>

                    {/* --- אזור הצ'אט --- */}
                    <Box sx={{ 
                        flex: 1, 
                        overflowY: 'auto', 
                        p: 2.5, 
                        bgcolor: '#f8fafc',
                        backgroundImage: 'radial-gradient(#e2e8f0 1px, transparent 1px)',
                        backgroundSize: '20px 20px'
                    }}>
                        {comments.length === 0 ? (
                            <Box sx={{ textAlign: 'center', mt: 4, opacity: 0.6 }}>
                                <Typography>אין הודעות עדיין</Typography>
                            </Box>
                        ) : (
                            comments.map((comment) => (
                                <MessageBubble
                                    key={comment.id}
                                    comment={comment}
                                    isCurrentUser={isMyMessage(comment)}
                                />
                            ))
                        )}
                        <div ref={messagesEndRef} />
                    </Box>

                    {/* --- אזור הקלדה --- */}
                    <Box sx={{ p: 2, bgcolor: '#fff', borderTop: '1px solid #e2e8f0' }}>
                        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                            <TextField
                                fullWidth
                                placeholder={isClosed ? "הפנייה סגורה" : "כתוב הודעה..."}
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                disabled={sending || isClosed}
                                multiline
                                maxRows={3}
                                size="small"
                                sx={{ 
                                    '& .MuiOutlinedInput-root': { 
                                        borderRadius: 3, 
                                        bgcolor: '#f8fafc',
                                        '& fieldset': { borderColor: '#e2e8f0' }
                                    } 
                                }}
                            />
                            <IconButton 
                                onClick={handleSendComment}
                                disabled={!newMessage.trim() || sending || isClosed} 
                                sx={{ 
                                    bgcolor: '#4F46E5', 
                                    color: 'white', 
                                    width: 44, 
                                    height: 44,
                                    '&:hover': { bgcolor: '#4338CA' },
                                    '&.Mui-disabled': { bgcolor: '#e2e8f0' }
                                }}
                            >
                                {sending ? <CircularProgress size={20} color="inherit" /> : <Send fontSize="small" />}
                            </IconButton>
                        </Box>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};

export default CommentsPage;