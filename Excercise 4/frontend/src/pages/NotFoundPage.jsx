import {Link} from "react-router";
export default function NotFoundPage(){return <main className="empty-page"><span className="eyebrow">404 / NOT FOUND</span><h1>That page doesn't exist.</h1><p className="muted">The link may have changed, or this page may have moved.</p><Link className="primary" to="/">Return home</Link></main>;}
