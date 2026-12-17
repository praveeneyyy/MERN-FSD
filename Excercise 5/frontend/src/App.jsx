import {Routes,Route,Navigate} from "react-router";
import {useAuth} from "./context/AuthContext";
import PublicOnlyRoute from "./components/PublicOnlyRoute";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import RequestsPage from "./pages/RequestsPage";
import RequestNewPage from "./pages/RequestNewPage";
import RequestDetailPage from "./pages/RequestDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
function Root(){const {status}=useAuth();return status==="loading"?<div className="center-status">Checking session...</div>:<Navigate to={status==="authenticated"?"/dashboard":"/login"} replace/>;}
export default function App(){return <Routes>
<Route path="/" element={<Root/>}/>
<Route path="/login" element={<PublicOnlyRoute><LoginPage/></PublicOnlyRoute>}/>
<Route path="/register" element={<PublicOnlyRoute><RegisterPage/></PublicOnlyRoute>}/>
<Route path="/dashboard" element={<ProtectedRoute><DashboardPage/></ProtectedRoute>}/>
<Route path="/requests" element={<ProtectedRoute><RequestsPage/></ProtectedRoute>}/>
<Route path="/requests/new" element={<ProtectedRoute><RoleRoute role="USER"><RequestNewPage/></RoleRoute></ProtectedRoute>}/>
<Route path="/requests/:id" element={<ProtectedRoute><RequestDetailPage/></ProtectedRoute>}/>
<Route path="*" element={<NotFoundPage/>}/>
</Routes>;}
