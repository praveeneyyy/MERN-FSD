import {Navigate,useLocation} from "react-router";
import {useAuth} from "../context/AuthContext";
export default function ProtectedRoute({children}){
 const {status}=useAuth(),location=useLocation();
 if(status==="loading")return <div className="center-status">Checking session...</div>;
 return status==="authenticated"?children:<Navigate to="/login" replace state={{from:location.pathname}}/>;
}
