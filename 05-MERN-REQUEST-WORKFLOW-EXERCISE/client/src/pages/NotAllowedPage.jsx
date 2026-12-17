import {Link} from "react-router";
export default function NotAllowedPage(){return <div className="empty-page"><span className="eyebrow">ACCESS RESTRICTED</span><h1>Not allowed</h1><p className="muted">Your account doesn't have permission to open this page.</p><Link to="/dashboard" className="primary">Back to dashboard</Link></div>;}
