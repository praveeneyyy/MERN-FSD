import {Link,useNavigate} from "react-router";
import {useAuth} from "../context/AuthContext";
export default function AppShell({children}){
const {user,logout}=useAuth(),navigate=useNavigate();
return <div className="shell"><header className="topbar"><Link className="brand" style={{color:"#fff"}} to="/dashboard">◈ Meridian Banking</Link><nav className="nav"><Link to="/dashboard">Overview</Link><Link to="/requests">Requests</Link><span>{user?.name} · {user?.role}</span><button className="logout" onClick={async()=>{await logout();navigate("/login");}}>Logout</button></nav></header><main className="container">{children}</main></div>;
}
