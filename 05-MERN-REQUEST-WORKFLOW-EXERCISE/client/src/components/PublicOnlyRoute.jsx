import {Navigate} from "react-router";
import {useAuth} from "../context/AuthContext";
export default function PublicOnlyRoute({children}){
const {status}=useAuth();
if(status==="loading")return <div className="center-status">Checking session...</div>;
return status==="authenticated"?<Navigate to="/dashboard" replace/>:children;
}
