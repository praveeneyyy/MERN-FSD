import {useState} from "react";
export default function ConfirmInline({title,description,onConfirm,beforeOpen,busy,disabled=false,tone="secondary"}){
const [open,setOpen]=useState(false);
return <span><button type="button" className={tone} disabled={busy||disabled} onClick={()=>{if(open||beforeOpen?.()!==false)setOpen(!open);}}>{title}</button>{open&&<div className="confirm" role="group" aria-label={title+" confirmation"}><p>{description||"Are you sure?"}</p><div className="actions"><button className={tone} disabled={busy} onClick={async()=>{await onConfirm();setOpen(false);}}>{busy?"Please wait...":"Yes, confirm"}</button><button className="secondary" disabled={busy} onClick={()=>setOpen(false)}>No, go back</button></div></div>}</span>;
}
