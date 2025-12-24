import { useEffect, useState, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
    Avatar, Box, CircularProgress, Fade, IconButton, 
    Paper, TextField, Typography, CssBaseline, Chip, Container, Button, Tooltip 
} from "@mui/material";
import { Send, Person, Circle } from "@mui/icons-material";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'; // כפתור חזרה
import { useAuth } from "../context/AuthContext";
import { CommentsApi, AddCommentsApi, GetTicketByIdApi } from "../services/Service";
import type { Ticket } from "../models/auth";

// הגדרת טיפוס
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
    const authorName = comment.author_name  || comment.name || "User";

    return (
        <Fade in timeout={400}>
            <Box sx={{
                display: 'flex',
                width: '100%',
                mb: 2,
                gap: 1.5,
                // כיוון: ב-RTL, 'row' מתחיל מימין (אחרים), 'row-reverse' מתחיל משמאל (אני)
                flexDirection: isCurrentUser ? 'row-reverse' : 'row',
                alignItems: 'flex-end' // מיישר את האווטאר למטה
            }}>
                <Avatar sx={{
                    width: 32, height: 32,
                    bgcolor: isCurrentUser ? '#64B5F6' : '#90A4AE', // צבעים פסטליים
                    fontSize: '0.8rem',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
                }}>
                    {getInitials(authorName)}
                </Avatar>

                <Box sx={{ maxWidth: '70%', display: 'flex', flexDirection: 'column' }}>
                    {/* שם + שעה */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5, px: 1, flexDirection: isCurrentUser ? 'row-reverse' : 'row' }}>
                        <Typography variant="caption" sx={{ fontWeight: 700, color: '#546E7A' }}>
                            {authorName}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#90A4AE', fontSize: '0.7rem' }}>
                            {new Date(comment.created_at).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}
                        </Typography>
                    </Box>

                    {/* בועת ההודעה */}
                    <Paper elevation={0} sx={{
                        p: 2,
                        bgcolor: isCurrentUser ? '#E3F2FD' : '#FFFFFF', // שלי = תכלת בהיר, אחר = לבן
                        color: '#37474F',
                        borderRadius: 3,
                        // זנב הבועה
                        borderBottomLeftRadius: isCurrentUser ? 0 : 20,
                        borderBottomRightRadius: isCurrentUser ? 20 : 0,
                        textAlign: 'right',
                        position: 'relative',
                        wordBreak: 'break-word',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                        border: '1px solid',
                        borderColor: isCurrentUser ? '#BBDEFB' : '#ECEFF1'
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
    const navigate = useNavigate();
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

    const isClosed = ticket?.status_name?.toLowerCase() === 'closed' || ticket?.status_name === 'סגור';
    const statusColor = isClosed ? '#81C784' : '#64B5F6'; // ירוק לסגור, תכלת לפתוח

    return (
        <Box sx={{ 
            background: 'linear-gradient(135deg, #f5f7fa 0%, #eef2f6 100%)', 
            minHeight: '100vh', 
            py: 4, 
            direction: 'rtl' 
        }}>
            <CssBaseline />
            
            <Container maxWidth="md">
                
                {/* --- כפתור חזרה (מחוץ לקופסה) --- */}
                <Box sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                    <Button 
                        onClick={() => navigate('/dashboard/tickets')}
                        startIcon={<ArrowForwardIcon />} // חץ ימינה
                        sx={{ 
                            color: '#6d8a97ff', 
                            fontWeight: 'bold',
                            bgcolor:'#daddddff',
                            '&:hover': { bgcolor: 'rgba(0,0,0,0.05)' }
                        }}
                    >                           חזרה לרשימת הפניות
                    </Button>
                </Box>

                <Paper 
                    elevation={0} 
                    sx={{ 
                        height: '80vh', 
                        display: 'flex', 
                        flexDirection: 'column', 
                        borderRadius: '24px', 
                        overflow: 'hidden',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                        border: '1px solid #fff'
                    }}
                >
                    {/* --- כותרת (Header) --- */}
                    <Box sx={{ 
                        p: 2.5, 
                        borderBottom: '1px solid #ECEFF1', 
                        bgcolor: '#fff',
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center' 
                    }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar sx={{ bgcolor: '#E3F2FD', color: '#64B5F6', width: 45, height: 45 }}>
                                <Person />
                            </Avatar>
                            <Box>
                                <Typography variant="subtitle1" sx={{ fontWeight: '800', color: '#37474F' }}>
                                    פנייה #{ticketId}
                                </Typography>
                                <Typography variant="caption" sx={{ color: '#78909C', fontSize: '0.85rem' }}>
                                    {ticket?.subject}
                                </Typography>
                            </Box>
                        </Box>

                        {/* תגית סטטוס */}
                        <Chip 
                            icon={<Circle sx={{ fontSize: '10px !important' }} />}
                            label={isClosed ? "סגור" : "פתוח"} 
                            size="small"
                            sx={{ 
                                bgcolor: isClosed ? '#E8F5E9' : '#E3F2FD',
                                color: statusColor,
                                fontWeight: 'bold',
                                border: '1px solid',
                                borderColor: statusColor,
                                '& .MuiChip-icon': { color: statusColor }
                            }} 
                        />
                    </Box>

                    {/* --- גוף הצ'אט --- */}
                    <Box sx={{ 
                        flex: 1, 
                        overflowY: 'auto', 
                        p: 3, 
                        bgcolor: '#FAFAFA',
                        // פאטרן נקודות עדין
                        backgroundImage: 'radial-gradient(#CFD8DC 1px, transparent 1px)',
                        backgroundSize: '20px 20px'
                    }}>
                        {comments.length === 0 ? (
                            <Box sx={{ textAlign: 'center', mt: 8, opacity: 0.5 }}>
                                <Typography color="text.secondary">אין הודעות עדיין</Typography>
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

                    {/* --- אזור הקלדה (Footer) --- */}
                    <Box sx={{ p: 2.5, bgcolor: '#fff', borderTop: '1px solid #ECEFF1' }}>
                        <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-end' }}>
                            <TextField
                                fullWidth
                                placeholder={isClosed ? "הפנייה סגורה, לא ניתן להגיב" : "כתוב הודעה חדשה..."}
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                disabled={sending || isClosed}
                                multiline
                                maxRows={4}
                                variant="outlined"
                                sx={{ 
                                    '& .MuiOutlinedInput-root': { 
                                        borderRadius: '16px', 
                                        bgcolor: '#F5F7FA',
                                        '& fieldset': { borderColor: 'transparent' },
                                        '&:hover fieldset': { borderColor: '#B0BEC5' },
                                        '&.Mui-focused fieldset': { borderColor: '#64B5F6' }
                                    } 
                                }}
                            />
                            <Tooltip title="שלח הודעה">
                                <span> {/* נדרש עבור Tooltip כשהכפתור disabled */}
                                    <IconButton 
                                        onClick={handleSendComment}
                                        disabled={!newMessage.trim() || sending || isClosed} 
                                        sx={{ 
                                            bgcolor: '#64B5F6', 
                                            color: 'white', 
                                            width: 50, 
                                            height: 50,
                                            boxShadow: '0 4px 10px rgba(100, 181, 246, 0.4)',
                                            '&:hover': { bgcolor: '#42A5F5' },
                                            '&.Mui-disabled': { bgcolor: '#ECEFF1', color: '#B0BEC5', boxShadow: 'none' }
                                        }}
                                    >
                                        {sending ? <CircularProgress size={24} color="inherit" /> : <Send sx={{ ml: 0.5, transform: 'rotate(180deg)' }} />} 
                                    </IconButton>
                                </span>
                            </Tooltip>
                        </Box>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};

export default CommentsPage;