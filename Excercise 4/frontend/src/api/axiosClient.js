import axios from "axios";
const api=axios.create({baseURL:"/api",timeout:30000,withCredentials:true});
let onExpired=()=>{};
export function setSessionExpiredHandler(handler){onExpired=handler;}
api.interceptors.response.use(res=>res,error=>{
 const path=String(error.config?.url||"");
 if(error.response?.status===401&&!["/auth/login","/auth/register","/auth/me"].includes(path))onExpired();
 return Promise.reject(error);
});
export const errorText=e=>e.response?.data?.message||(e.response?"Request failed":"Cannot reach the server. Please try again.");
export const errorList=e=>e.response?.data?.errors||[];
export default api;
