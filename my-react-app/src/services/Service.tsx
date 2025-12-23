// src/services/authService.ts
import axios from "axios";
import type { LoginFormData, NewUser, Ticket } from "../models/auth";

const API_URL = "http://localhost:4000"; 

// פונקציית התחברות
export const loginApi = async (data: LoginFormData) => {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, data);
    return response.data; // החזרת ה-user וה-token שמגיעים מהשרת
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Login failed");
  }
};

// פונקציה לקבלת הפניות (Tickets)
export const ticketApi = async () => {
  try {
    const token = localStorage.getItem("token"); 
    if (!token) {
      throw new Error("No token found");
    }

    const response = await axios.get(`${API_URL}/tickets`, {
      headers: {
        Authorization: `Bearer ${token}`, 
      },
    });

    return response.data; // החזרת הפניות שמגיעות מהשרת
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Fetching tickets failed");
  }
};

export const AddTicketApi = async (ticketData: Ticket) => {
  try {
   
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("No token found");
    }

    const response = await axios.post(`${API_URL}/tickets`, ticketData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Adding ticket failed");
  }
};
export const CommentsApi=async(id:number)=>{
 try {
   
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("No token found");
    }

    const response = await axios.get(`${API_URL}/tickets/${id}/comments`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Adding ticket failed");
  }

}
export const AddCommentsApi = async (ticketId: number, content: string) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("No token found");
    }

    const response = await axios.post(
      `${API_URL}/tickets/${ticketId}/comments`,
      { content }, // כאן עוטפים את ההודעה באובייקט עם שדה content
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Adding ticket failed");
  }
};
export const DeleteTicketApi = async (ticketId: number) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("No token found");
    }

    const response = await axios.delete(
      `${API_URL}/tickets/${ticketId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Deleting ticket failed");
  }
};


export const GetTicketByIdApi = async (ticketId: number) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("No token found");
    }

    const response = await axios.get(
      `${API_URL}/tickets/${ticketId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Getting ticket failed");
  }
};


export const PostTicketByIdApi = async (ticketId: number,ticket:Ticket) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("No token found");
    }
    const response = await axios.patch(
      `${API_URL}/tickets/${ticketId}`,
      ticket,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Getting ticket failed");
  }
};







export const GetUsersApi = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("No token found");
    }

    const response = await axios.get(
      `${API_URL}/users`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Getting users failed");
  }
};


export const AddUsersApi = async (user:NewUser) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("No token found");
    }

    const response = await axios.post(
      `${API_URL}/users`,
      user,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Adding user failed");
  }
};


export const GetPrioritiesApi= async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("No token found");
    }

    const response = await axios.get(
      `${API_URL}/priorities`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Getting priorities failed");
  }
};


export const GetStatusesApi= async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("No token found");
    }

    const response = await axios.get(
      `${API_URL}/statuses`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Getting statuses failed");
  }
};


export const PostPrioritiesApi= async (priorityName:string) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("No token found");
    }

      const response=await axios.post(
      `${API_URL}/priorities`, { name: priorityName },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
      
    );
    return response;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Adding ticket failed");
  }
};
export const PostStatusesApi = async (statusName: string) => { 
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("No token found");
    }

    const response = await axios.post(
      `${API_URL}/statuses`,
      { name: statusName }, 
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data; 
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Adding status failed");
  }
};
export const registerApi = async (data: NewUser) => {
  try {
    const response = await axios.post(`${API_URL}/auth/register`, data);
    return response.data; // החזרת ה-user וה-token שמגיעים מהשרת
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Login failed");
  }
};

