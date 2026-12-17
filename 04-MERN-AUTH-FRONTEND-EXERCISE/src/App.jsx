import {Routes,Route,Navigate} from "react-router";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicOnlyRoute from "./components/PublicOnlyRoute";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import NotFoundPage from "./pages/NotFoundPage";
import {useAuth} from "./context/AuthContext";
function Root(){const {status}=useAuth();if(status==="loading")return <div className="center-status">Checking session...</div>;return <Navigate to={status==="authenticated"?"/dashboard":"/login"} replace/>;}
export default function App(){return <Routes>
<Route path="/" element={<Root/>}/>
<Route path="/register" element={<PublicOnlyRoute><RegisterPage/></PublicOnlyRoute>}/>
<Route path="/login" element={<PublicOnlyRoute><LoginPage/></PublicOnlyRoute>}/>
<Route path="/dashboard" element={<ProtectedRoute><DashboardPage/></ProtectedRoute>}/>
<Route path="*" element={<NotFoundPage/>}/>
</Routes>;}
