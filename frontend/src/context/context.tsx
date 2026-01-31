/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
interface AppContextType {
  login: (email: string, password: string) => Promise<any>;
  register: (email: string, password: string) => Promise<any>;
  isLogin: boolean;
  LogoutUser: () => void;
  getTasks: () => Promise<any>;
  createTask: (title: string, description: string) => Promise<any>;
  updateTask: (id: string, title: string, description: string) => Promise<any>;
  deleteTask: (id: string) => Promise<any>;
  deleteAllTasks: () => Promise<any>;
}

export const Context = createContext<AppContextType | undefined>(undefined);

interface ContextProviderProps {
  children: ReactNode;
}

export const ContextProvider: React.FC<ContextProviderProps> = ({
  children,
}) => {
  const [token, setToken] = useState(localStorage.getItem("Token"));
  const navigate = useNavigate();
  const storeTokenInLS = (serverToken: string) => {
    setToken(serverToken);
    return localStorage.setItem("Token", serverToken);
  };

  //ackling the log out functionality
  const isLogin = !!token;

  const LogoutUser = () => {
    setToken("");

    return localStorage.removeItem("Token");
  };

  async function login(email: string, password: string) {
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      // console.log(data);
      if (data) {
        storeTokenInLS(data.token);
        return data;
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function register(email: string, password: string) {
    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (data.success) {
        // console.log(data);

        return data;
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function getTasks() {
    try {
      const res = await fetch("http://localhost:5000/getTask", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
       // unauthrize token
      if(data.message === "Invalid token or server error"){
        LogoutUser();
        navigate("/login");
      }
      return data;
    } catch (error) {
      console.error(error);
    }
  }

  async function createTask(title: string, description: string) {
    try {
      const res = await fetch("http://localhost:5000/postTask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description }),
      });
      const data = await res.json();
       // unauthrize token
      if(data.message === "Invalid token or server error"){
        LogoutUser();
        navigate("/login");
      }
      return data;
    } catch (error) {
      console.error(error);
    }
  }

  async function updateTask(id: string, title: string, description: string) {
    try {
      const res = await fetch("http://localhost:5000/updateTask", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id, title, description }),
      });
      const data = await res.json();
       // unauthrize token
      if(data.message === "Invalid token or server error"){
        LogoutUser();
        navigate("/login");
      }
      return data;
    } catch (error) {
      console.error(error);
    }
  }

  async function deleteTask(id: string) {
    try {
      const res = await fetch(
        `http://localhost:5000/deleteTask?id=${id}&deleteTask=1`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const data = await res.json();
       // unauthrize token
      if(data.message === "Invalid token or server error"){
        LogoutUser();
        navigate("/login");
      }
      return data;
    } catch (error) {
      console.error(error);
    }
  }

  async function deleteAllTasks() {
    try {
      const res = await fetch("http://localhost:5000/deleteTask?deleteTask=all", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      // unauthrize token
      if(data.message === "Invalid token or server error"){
        LogoutUser();
        navigate("/login");
      }
      return data;
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <Context.Provider
      value={{
        login,
        register,
        isLogin,
        LogoutUser,
        getTasks,
        createTask,
        updateTask,
        deleteTask,
        deleteAllTasks,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export const useCont = () => {
  const contextValue = useContext(Context);
  if (!contextValue) {
    throw new Error("useCont must be used within ContextProvider");
  }
  return contextValue;
};
