import {useEffect,useState} from "react";
import {Link,useLocation} from "react-router";
import {useAuth} from "../context/AuthContext";
import {getRequests} from "../api/requestApi";
import {errorText} from "../api/axiosClient";
import AppShell from "../components/AppShell";
import StatusBadge from "../components/StatusBadge";
import Loading from "../components/Loading";
import Message from "../components/Message";
export default function RequestsPage(){
const {user}=useAuth(),location=useLocation(),[rows,setRows]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(""),[filter,setFilter]=useState("All");
useEffect(()=>{let active=true;setLoading(true);getRequests(user.role).then(r=>{if(active){setRows(r.data.data||[]);setError("");}}).catch(e=>{if(active)setError(errorText(e));}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[user.role]);
const statuses=user.role==="ADMIN"?["All","PENDING","APPROVED","REJECTED","CANCELLED"]:["All","DRAFT","PENDING","APPROVED","REJECTED","CANCELLED"];
const visible=rows.filter(r=>filter==="All"||r.status===filter);
return <AppShell><div className="section-top"><div><span className="eyebrow">BANKING / WORKFLOW</span><h1>{user.role==="ADMIN"?"All requests":"My requests"}</h1><p className="muted">All records are fetched from the live API.</p></div>{user.role==="USER"&&<Link className="primary" to="/requests/new">+ New request</Link>}</div><Message type="success">{location.state?.success}</Message><Message>{error}</Message>{loading?<Loading label="Loading requests..."/>:<section className="card"><div className="section-top"><h2>Loan requests <span className="muted" style={{fontSize:".9rem"}}>({rows.length})</span></h2><label>Status <select aria-label="Filter by status" value={filter} onChange={e=>setFilter(e.target.value)}>{statuses.map(s=><option key={s}>{s}</option>)}</select></label></div>{visible.length===0?<p className="muted">No requests yet.</p>:<div className="table-wrap"><table><thead><tr><th>Loan type</th><th>Amount</th><th>Tenure</th><th>Status</th>{user.role==="ADMIN"&&<th>Requester</th>}<th>Created</th><th></th></tr></thead><tbody>{visible.map(r=><tr key={r._id}><td>{r.loanType}</td><td>{Number(r.amount).toLocaleString("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0})}</td><td>{r.tenureMonths} months</td><td><StatusBadge status={r.status}/></td>{user.role==="ADMIN"&&<td>{r.user?.name}<div className="muted">{r.user?.email}</div></td>}<td>{new Date(r.createdAt).toLocaleDateString()}</td><td><Link to={"/requests/"+r._id}>View →</Link></td></tr>)}</tbody></table></div>}</section>}</AppShell>;
}
