import {useCallback,useEffect,useState} from "react";
import {Link,useLocation,useNavigate,useParams} from "react-router";
import {useAuth} from "../context/AuthContext";
import {getRequest,editRequest,submitRequest,cancelRequest,discardRequest,decideRequest} from "../api/requestApi";
import {errorText,errorList} from "../api/axiosClient";
import {toBody,validateRequest,validateDecision} from "../utils/requestValidators";
import AppShell from "../components/AppShell";
import RequestFields from "../components/RequestFields";
import StatusBadge from "../components/StatusBadge";
import ConfirmInline from "../components/ConfirmInline";
import Loading from "../components/Loading";
import Message from "../components/Message";
const when=d=>d?new Date(d).toLocaleString():"—";
export default function RequestDetailPage(){
const {id}=useParams(),{user}=useAuth(),location=useLocation(),navigate=useNavigate();
const [data,setData]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState(""),[success,setSuccess]=useState(location.state?.success||""),[errors,setErrors]=useState([]),[action,setAction]=useState(""),[editing,setEditing]=useState(false),[values,setValues]=useState({loanType:"",amount:"",tenureMonths:"",purpose:""}),[remarks,setRemarks]=useState("");
const refresh=useCallback(async()=>{const response=await getRequest(id);setData(response.data.data);return response.data.data;},[id]);
useEffect(()=>{let active=true;setLoading(true);getRequest(id).then(r=>{if(active)setData(r.data.data);}).catch(e=>{if(active)setError(errorText(e));}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[id]);
const run=async(name,fn)=>{setAction(name);setError("");setSuccess("");setErrors([]);
try{const result=await fn();setSuccess(result.data.message);setEditing(false);if(name==="discard"){navigate("/requests",{replace:true,state:{success:"Draft discarded."}});return;}await refresh();}
catch(e){setError(errorText(e));setErrors(errorList(e));if(e.response?.status===409){try{await refresh();setEditing(false);}catch{}}}
finally{setAction("");}};
const beginEdit=()=>{setValues({loanType:data.loanType,amount:String(data.amount),tenureMonths:String(data.tenureMonths),purpose:data.purpose});setEditing(true);};
const save=async(e)=>{e.preventDefault();const invalid=validateRequest(values);setErrors(invalid);if(invalid.length)return;await run("edit",()=>editRequest(id,toBody(values)));};
const canDecide=(status)=>{const errs=validateDecision(status,remarks);setErrors(errs);return errs.length===0;};
const decide=(status)=>{if(!canDecide(status))return Promise.resolve();return run(status,()=>decideRequest(id,{status,remarks:remarks.trim()}));};
const isOwner=user?.role==="USER"&&String(data?.user?._id||data?.user)===String(user?._id);
const admin=user?.role==="ADMIN";
return <AppShell><div className="section-top"><div><span className="eyebrow">REQUESTS / DETAILS</span><h1>Loan request</h1><p className="muted">{id}</p></div><Link className="secondary" to="/requests">← Back to requests</Link></div><Message>{error}</Message><Message type="success">{success}</Message>{errors.length>0&&<Message>{errors.map((e,i)=><div key={i}>{e}</div>)}</Message>}{loading?<Loading label="Loading request..."/>:!data?<section className="card"><p className="muted">Request not found or unavailable.</p><Link to="/requests">Return to requests</Link></section>:<>
<section className="card"><div className="section-top"><div><span className="eyebrow">CURRENT STATUS</span><h2>Request overview</h2></div><StatusBadge status={data.status}/></div><dl className="detail-list">{[["Loan type",data.loanType],["Amount",Number(data.amount).toLocaleString("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0})],["Tenure",data.tenureMonths+" months"],["Purpose",data.purpose],["Requested by",data.user?.name||user?.name],["Created",when(data.createdAt)],["Submitted",when(data.submittedAt)],["Reviewed by",data.reviewedBy?.name||"—"],["Reviewed at",when(data.reviewedAt)],["Remarks",data.remarks||"—"]].map(([key,val])=><div key={key}><dt>{key}</dt><dd>{val}</dd></div>)}</dl></section>
{isOwner&&data.status==="DRAFT"&&<section className="card"><span className="eyebrow">DRAFT ACTIONS</span><h2>Complete your request</h2><p className="muted">You can update or discard a draft. Submission locks the details.</p><div className="actions"><button type="button" className="secondary" disabled={!!action} onClick={editing?()=>setEditing(false):beginEdit}>{editing?"Close editor":"Edit draft"}</button><ConfirmInline title="Submit" description="After submitting you cannot edit this request. Continue?" busy={!!action} onConfirm={()=>run("submit",()=>submitRequest(id))}/><ConfirmInline title="Discard" description="Discard this draft? It will be hidden and cannot be restored." tone="danger" busy={!!action} onConfirm={()=>run("discard",()=>discardRequest(id))}/></div>{editing&&<form onSubmit={save} className="card" noValidate><RequestFields values={values} onChange={setValues}/><div className="actions"><button className="primary" disabled={!!action}>{action==="edit"?"Saving...":"Save changes"}</button></div></form>}</section>}
{isOwner&&data.status==="PENDING"&&<section className="card"><h2>Awaiting review</h2><p className="muted">Your request has been submitted. You may cancel it before a decision.</p><ConfirmInline title="Cancel request" tone="danger" busy={!!action} description="Cancel this submitted request? This action cannot be undone." onConfirm={()=>run("cancel",()=>cancelRequest(id))}/></section>}
{admin&&data.status==="PENDING"&&<section className="card"><span className="eyebrow">ADMIN / DECISION</span><h2>Review request</h2><p className="muted">Remarks are required for rejection and optional for approval.</p><label>Review remarks<textarea value={remarks} onChange={e=>setRemarks(e.target.value)} maxLength={300}/></label><p className="muted">{remarks.length}/300 characters</p><div className="actions"><ConfirmInline title="Approve" tone="primary" busy={!!action} description="Approve this loan request?" onConfirm={()=>decide("APPROVED")}/><ConfirmInline title="Reject" tone="danger" busy={!!action} beforeOpen={()=>canDecide("REJECTED")} description="Reject this request with the stated reason?" onConfirm={()=>decide("REJECTED")}/></div></section>}
</>}</AppShell>;
}
