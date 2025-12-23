import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { AddTicketApi, ticketApi, DeleteTicketApi, PostTicketByIdApi } from '../services/Service';
import type { Ticket } from '../models/auth';
import { useAuth } from '../context/AuthContext';

interface TicketsContextType {
    tickets: Ticket[];
    loading: boolean;
    refreshTickets: () => void;
    addNewTicket: (ticket: Ticket) => Promise<void>; // כדאי להחזיר Promise
    deleteTicket: (ticket: Ticket) => Promise<void>;
    updateTicket: (id: number, ticket: Ticket) => Promise<void>;
}

const TicketsContext = createContext<TicketsContextType | undefined>(undefined);

export const TicketsProvider = ({ children }: { children: ReactNode }) => {
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [loading, setLoading] = useState(true);

    const { user } = useAuth();

    const fetchTickets = async () => {
        setLoading(true); 
        try {
            const response = await ticketApi();
            setTickets(response);
        } catch (error) {
            console.error("Error fetching tickets:", error);
        } finally {
            setLoading(false);
        }
    };

    const addNewTicket = async (ticket: Ticket) => {
        try {
            // כאן לא נוגעים ב-loading הגלובלי כדי לא לגרום להבהוב מסך
            const response = await AddTicketApi(ticket);
            setTickets(prevTickets => [...prevTickets, response]);
        } catch (error) {
            console.error("Error adding ticket:", error);
            throw error; // זורקים שגיאה כדי שהקומפוננטה תוכל להציג הודעה
        }
    }

    const updateTicket = async (id: number, ticket: Ticket) => {
        try {
            await PostTicketByIdApi(id, ticket);
            await fetchTickets(); 
        } catch (error) {
            console.error("Error updating ticket:", error);
            throw error;
        }
    }

    const deleteTicket = async (ticket: Ticket) => {
        try {
            await DeleteTicketApi(ticket.id!)
            setTickets(prevTickets => prevTickets.filter(t => t.id != ticket.id));
        } catch (error) {
            console.error("Error deleting ticket:", error);
            throw error;
        }
    }

    useEffect(() => {
        if (user) {
            fetchTickets();
        } else {
            setTickets([]);
            setLoading(false);
        }
    }, [user]);

    return (
        <TicketsContext.Provider value={{ 
            tickets, 
            loading, // תיקון: loading במקום isLoading
            refreshTickets: fetchTickets, 
            addNewTicket, 
            deleteTicket, 
            updateTicket 
        }}>
            {children}
        </TicketsContext.Provider>
    );
};

export const useTickets = () => {
    const context = useContext(TicketsContext);
    if (!context) {
        throw new Error("useTickets must be used within a TicketsProvider");
    }
    return context;
};