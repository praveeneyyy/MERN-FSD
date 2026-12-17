import {useState} from "react";
import {Link,useNavigate} from "react-router";
import {createRequest} from "../api/requestApi";
import {errorText,errorList} from "../api/axiosClient";
import {toBody,validateRequest} from "../utils/requestValidators";
import AppShell from "../components/AppShell";
import RequestFields from "../components/RequestFields";
import Message from "../components/Message";
export default function RequestNewPage(){
const navigate=useNavigate(),[v,setV]=useState({loanType:"",amount:"",tenureMonths:"",purpose:""}),[errors,setErrors]=useState([]),[message,setMessage]=useState(""),[busy,setBusy]=useState(false);
async function submit(e){e.preventDefault();const invalid=validateRequest(v);setErrors(invalid);setMessage("");if(invalid.length)return;setBusy(true);
try{const r=await createRequest(toBody(v));navigate("/requests/"+r.data.data._id,{state:{success:"Draft saved. Submit it when you are ready."}});}
catch(e){setMessage(errorText(e));setErrors(errorList(e));}finally{setBusy(false);}}
return <AppShell><div className="section-top"><div><span className="eyebrow">REQUESTS / NEW</span><h1>Start a loan request</h1><p className="muted">Save your details as a draft. Nothing is submitted for review yet.</p></div><Link to="/requests" className="secondary">← All requests</Link></div><section className="card"><Message>{message}</Message>{errors.length>0&&<Message>{errors.map((e,i)=><div key={i}>{e}</div>)}</Message>}<form onSubmit={submit} noValidate><RequestFields values={v} onChange={setV}/><div className="actions"><button className="primary" disabled={busy}>{busy?"Saving draft...":"Save as draft"}</button><Link className="secondary" to="/requests">Cancel</Link></div></form></section></AppShell>;
}
