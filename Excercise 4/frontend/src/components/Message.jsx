export default function Message({children,type="error"}){return children?<div className={"notice "+type} role={type==="error"?"alert":"status"}>{children}</div>:null;}
