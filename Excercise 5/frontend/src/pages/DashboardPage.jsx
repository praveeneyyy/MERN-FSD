import {useState} from "react";
import {Link} from "react-router";
import {useAuth} from "../context/AuthContext";
import {errorText} from "../api/axiosClient";
import AppShell from "../components/AppShell";
import Message from "../components/Message";
export default function DashboardPage(){
const {user,restore}=useAuth(),[busy,setBusy]=useState(false),[error,setError]=useState(""),[success,setSuccess]=useState("");
async function reload(){setBusy(true);setError("");setSuccess("");try{const u=await restore();if(u)setSuccess("Profile refreshed successfully");}catch(e){setError(errorText(e));}finally{setBusy(false);}}
return <AppShell><div className="section-top"><div><span className="eyebrow">ACCOUNT / OVERVIEW</span><h1>{user?.role==="ADMIN"?"Admin Dashboard":"Customer Dashboard"}</h1><p className="muted">Your banking account, in one secure workspace.</p></div><Link className="primary" to="/requests">Manage requests →</Link></div><Message>{error}</Message><Message type="success">{success}</Message><section className="card"><h2>Account profile</h2><dl className="detail-list">{[["Name",user?.name],["Email",user?.email],["Age",user?.age],["Role",user?.role]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><div className="actions"><button className="secondary" disabled={busy} onClick={reload}>{busy?"Please wait...":"Reload profile"}</button></div></section><section className="card"><span className="eyebrow">YOUR WORKSPACE</span><h2>{user?.role==="ADMIN"?"Review incoming requests":"Start with a loan request"}</h2><p className="muted">{user?.role==="ADMIN"?"Evaluate submitted requests and track decisions.":"Save a draft, make changes, and submit when ready."}</p><Link className="primary" to={user?.role==="ADMIN"?"/requests":"/requests/new"}>{user?.role==="ADMIN"?"Review requests":"Create a draft"}</Link></section></AppShell>;
}
