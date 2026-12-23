import {Link,useNavigate} from "react-router";
import {useAuth} from "../context/AuthContext";
import {useState} from "react";
import {errorText} from "../api/axiosClient";
import Message from "../components/Message";
export default function DashboardPage(){
const {user,restore,logout}=useAuth(),navigate=useNavigate(),[error,setError]=useState(""),[busy,setBusy]=useState(false);
async function reload(){setBusy(true);setError("");try{await restore({fromAuthenticatedPage:true});}catch(e){setError(errorText(e));}finally{setBusy(false);}}
return <div className="shell"><header className="topbar"><span className="brand">◈ Meridian Banking</span><nav className="nav"><span>{user?.name}</span><button className="logout" onClick={async()=>{await logout();navigate("/login");}}>Logout</button></nav></header><main className="container"><span className="eyebrow">ACCOUNT OVERVIEW</span><h1>{user?.role==="ADMIN"?"Admin Dashboard":"Customer Dashboard"}</h1><p className="muted">Your profile details, securely retrieved from the server.</p><Message>{error}</Message><section className="card"><h2>Personal information</h2><dl className="detail-list">{[["Name",user?.name],["Email",user?.email],["Age",user?.age],["Role",user?.role]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><div className="actions"><button className="secondary" disabled={busy} onClick={reload}>{busy?"Please wait...":"Reload profile"}</button><Link to="/" className="secondary">Home</Link></div></section></main></div>;
}
