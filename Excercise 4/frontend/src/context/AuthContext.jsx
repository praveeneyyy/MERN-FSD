import {createContext,useCallback,useContext,useEffect,useState} from "react";
import {getMe,loginUser,logoutUser,registerUser} from "../api/authApi";
import {setSessionExpiredHandler} from "../api/axiosClient";
const Context=createContext(null);
export function AuthProvider({children}){
const [user,setUser]=useState(null),[status,setStatus]=useState("loading"),[notice,setNotice]=useState("");
const restore=useCallback(async({fromAuthenticatedPage=false}={})=>{
 try{const {data}=await getMe();setUser(data.data);setStatus("authenticated");return data.data;}
 catch(e){if(e.response?.status===401){if(fromAuthenticatedPage)setNotice("Session expired. Please log in again.");setUser(null);setStatus("guest");return null;}setUser(null);setStatus("guest");setNotice("Cannot reach the server. Please try again.");return null;}
},[]);
useEffect(()=>{restore();},[restore]);
useEffect(()=>{setSessionExpiredHandler(()=>{setUser(null);setStatus("guest");setNotice("Session expired. Please log in again.");});return()=>setSessionExpiredHandler(()=>{});},[]);
const login=async values=>{const r=await loginUser(values);setUser(r.data.data);setStatus("authenticated");setNotice("");return r.data;};
const register=async values=>(await registerUser(values)).data;
const logout=async()=>{try{await logoutUser();}catch{}finally{setUser(null);setStatus("guest");setNotice("");}};
return <Context.Provider value={{user,status,notice,setNotice,restore,login,register,logout}}>{children}</Context.Provider>;
}
export const useAuth=()=>useContext(Context);
