import {useState} from "react";
import {Link,useNavigate,useLocation} from "react-router";
import {useAuth} from "../context/AuthContext";
import {errorText} from "../api/axiosClient";
import {validateLogin} from "../utils/validators";
import Message from "../components/Message";
export default function LoginPage(){
const {login,notice,setNotice}=useAuth(),navigate=useNavigate(),location=useLocation();
const [v,setV]=useState({email:"",password:""}),[error,setError]=useState(""),[busy,setBusy]=useState(false);
async function submit(e){e.preventDefault();const errs=validateLogin(v);setError(errs.join(". "));if(errs.length)return;setBusy(true);
try{await login(v);setNotice("");navigate(location.state?.from||"/dashboard",{replace:true});}
catch(e){setError(errorText(e));}finally{setBusy(false);}}
return <div className="auth-page"><div className="auth-brand"><span className="eyebrow">MERIDIAN / SECURE ACCESS</span><h1>A clearer way forward.</h1><p>One secure place to keep your requests moving.</p></div><div className="auth-card"><span className="eyebrow">WELCOME BACK</span><h2>Sign in</h2><p className="muted">Access your account securely.</p><Message type="success">{location.state?.success}</Message><Message>{notice||error}</Message><form onSubmit={submit} noValidate><label>Email<input type="email" autoComplete="email" value={v.email} onChange={e=>setV({...v,email:e.target.value})} required/></label><label>Password<input type="password" autoComplete="current-password" value={v.password} onChange={e=>setV({...v,password:e.target.value})} required/></label><button className="primary full" disabled={busy}>{busy?"Please wait...":"Sign in"}</button></form><p className="muted">New here? <Link to="/register">Create account</Link></p></div></div>;
}
