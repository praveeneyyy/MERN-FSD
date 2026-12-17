import {useState} from "react";
import {Link,useNavigate} from "react-router";
import {useAuth} from "../context/AuthContext";
import {errorText,errorList} from "../api/axiosClient";
import {validateRegistration} from "../utils/validators";
import Message from "../components/Message";
export default function RegisterPage(){
const navigate=useNavigate(),{register}=useAuth();
const [v,setV]=useState({name:"",email:"",password:"",age:""}),[errors,setErrors]=useState([]),[message,setMessage]=useState(""),[busy,setBusy]=useState(false);
const onChange=e=>setV({...v,[e.target.name]:e.target.value});
async function submit(e){e.preventDefault();const errs=validateRegistration(v);setErrors(errs);setMessage("");if(errs.length)return;setBusy(true);
try{await register({...v,age:Number(v.age)});navigate("/login",{state:{success:"Registration successful. Please log in."}});}
catch(err){setMessage(errorText(err));setErrors(errorList(err));}
finally{setBusy(false);}}
return <div className="auth-page"><div className="auth-brand"><span className="eyebrow">MERIDIAN / SECURE ACCESS</span><h1>Banking, without the complexity.</h1><p>Manage your requests with clarity and confidence.</p></div><div className="auth-card"><span className="eyebrow">NEW ACCOUNT</span><h2>Create your account</h2><p className="muted">Your banking workspace starts here.</p><Message>{message}</Message>{errors.length>0&&<Message>{errors.map((x,i)=><div key={i}>{x}</div>)}</Message>}<form onSubmit={submit} noValidate>{[["name","Full name","text"],["email","Email","email"],["password","Password","password"],["age","Age","number"]].map(([name,label,type])=><label key={name}>{label}<input name={name} type={type} value={v[name]} onChange={onChange} autoComplete={name==="password"?"new-password":name} required /></label>)}<button className="primary full" disabled={busy}>{busy?"Please wait...":"Create account"}</button></form><p className="muted">Already registered? <Link to="/login">Sign in</Link></p></div></div>;
}
