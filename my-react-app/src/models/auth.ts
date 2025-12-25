
export interface LoginFormData {
  email: string;
  password: string;
}


export interface User {
  id: number;
  name: string;
  email:string;
  role: string;
  created_at: string;
}


export interface NewUser {
  name: string;
  email: string;
  password:string;
  role: string;
}
export interface Ticket {
  id?:number
  subject?: string;
  description?: string;
  status_id?: number;
  priority_id?: number;
  status_name?: string;
  priority_name?: string;
  created_by?: number;
  created_by_name?: string;
  assigned_to?: number;
  assigned_to_name?:string;
  created_at?: string;
  updated_at?: string;
}
export interface Comments{
  id:number,
  ticket_id:number,
 auther_id:number,
 content:string,
 auther_name:string,
 auther_email:string,
 created_at:string
}
export interface PrioritiesANDStatuses{
    id:number,
    name:string
}