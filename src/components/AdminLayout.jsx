import Navbar from "./Navbar";
import { Outlet } from "react-router";

const AdminLayout = () => {
    return (
        <div>
            <h1>Admin Paneli</h1>
            <Outlet />
        </div>
    );
}

export default AdminLayout;
