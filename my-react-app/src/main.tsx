
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { BrowserRouter } from "react-router-dom";
import { TicketsProvider } from "./context/ticketContext";
import './Index.css'
import { UsersProvider } from "./context/UsersContext";

ReactDOM.createRoot(document.getElementById("root")!).render(

  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
      <UsersProvider>
      
          <TicketsProvider>
            <App />
          </TicketsProvider>
       
      </UsersProvider>
       </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
