import { Routes, Route } from "react-router-dom";
import Registration from "../pages/Registration"
import Login from "../pages/Login";



const AppRoutes = () =>{
    return(
        <Routes>
            <Route path="/Registration" element={<Registration />} />
            <Route path="/login" element={<Login />} />
        </Routes>
    )
}

export default AppRoutes;