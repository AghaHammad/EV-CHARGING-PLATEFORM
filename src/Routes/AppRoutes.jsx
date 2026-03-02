import { Routes, Route } from "react-router-dom";
import Registration from "../pages/Registration"
import Login from "../pages/Login";
import ClientDashboard from "../pages/ClientDashboard";



const AppRoutes = () =>{
    return(
        <Routes>
            <Route path="/Registration" element={<Registration />} />
            <Route path="/login" element={<Login />} />
            <Route path="/clientDashboard" element={<ClientDashboard/>}/>
             
        </Routes>
    )
}

export default AppRoutes;