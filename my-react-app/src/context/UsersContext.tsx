import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { User, NewUser } from "../models/auth";
import { GetUsersApi, AddUsersApi } from "../services/Service";
import { useAuth } from "./AuthContext";

interface UsersContextType {
  users: User[];
  loading: boolean; 
  fetchUsers: () => Promise<void>;
  addUser: (data: NewUser) => Promise<void>;
}

const UsersContext = createContext<UsersContextType | null>(null);

export const UsersProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  
  const { user } = useAuth();

  const fetchUsers = async () => {
    if (user?.role !== "admin") return;
    
    setLoading(true)
    try {
        const data = await GetUsersApi();
        setUsers(data);
    } catch (error) {
        console.error("Error fetching users", error);
    } finally {
        setLoading(false)
    }
  };

  const addUser = async (data: NewUser) => {
    await AddUsersApi(data);
    await fetchUsers(); 
  };

  useEffect(() => {
    if (user?.role === "admin") {
      fetchUsers();
    } else {
      setUsers([]);
      setLoading(false);
    }
  }, [user]);

  return (
    <UsersContext.Provider value={{ users, loading, fetchUsers, addUser }}>
      {children}
    </UsersContext.Provider>
  );
};

export const useUsers = () => {
  const context = useContext(UsersContext);
  if (!context) throw new Error("useUsers must be used within UsersProvider");
  return context;
};