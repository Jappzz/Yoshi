import { Route, Routes } from "react-router-dom";
import { Login } from "../../components/Pages/LoginPage";
import { Homepage } from "../../components/Pages/Homepage";
import { Register } from "../../components/Pages/RegisterPage";
import { Dashboard } from "../../components/Pages/DashboardPage";
import { EditPage } from "../../components/Pages/EditPage";
import { PublicRoutes } from "../PublicRoutes";
import { PrivateRoutes } from "../PrivateRoutes";
import { UpdatePasswordPage } from "../../components/Pages/UpdatePasswordPage";


export const RouterMain = () => {
    return (
        <Routes>
            <Route element={<PublicRoutes/>}>
                <Route path="/" element={<Homepage />} />
                <Route path="/login" element={<Login/>}/>   
                <Route path="/register" element={<Register/>}/>
            </Route>

            <Route element={<PrivateRoutes/>}>
                <Route path="/dashboard" element={<Dashboard/>}/>
                <Route path="/edit" element={<EditPage/>}/>
                <Route path="/update-password" element={<UpdatePasswordPage/>} />
            </Route>
        </Routes>
    );
};