import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminFooter from "./admin/adminComponents/AdminFooter";
import AdminSideNav from "./admin/adminComponents/AdminSideNav";
import AddFruit from "./admin/adminPages/AddFruit";
import Stock from "./admin/adminPages/Stock";
import ControlStock from "./admin/adminPages/ControlStock";
import AdminLogin from "./admin/adminAuth/AdminLogin";
import AdminAllOrder from "./admin/adminPages/AdminAllOrder";
import AdminOrderDetails from "./admin/adminPages/AdminOrderDetails";
import AdminUpdateOrderStatus from "./admin/adminPages/AdminUpdateOrderStatus";
import AdminWelcome from "./admin/adminPages/AdminWelcome";
import AdminLogOut from "./admin/adminAuth/AdminLogout";
import DeleteFruitStock from "./admin/adminPages/DeleteFruitStock";
import Notification from "./admin/adminPages/Notification";
import "./AdminDashBoard.css";
import AdminRegister from "./admin/adminAuth/AdminRegister";

function AdminDashBoard() {
  return (
    <div className="main-container">
      <div className="sidebar">
        <AdminSideNav />
      </div>
      <div className="app-content">
        <Routes>
          <Route path="/" element={<AdminWelcome />} />
          <Route path="/adminRegister" element={<AdminRegister />} />
          <Route path="/adminLogin" element={<AdminLogin />} />
          <Route path="/addFruit" element={<AddFruit />} />
          <Route path="/allFruits" element={<Stock />} />
          <Route path="/stock/:id/edit" element={<ControlStock />} />
          <Route path="/adminAllorders" element={<AdminAllOrder />} />
          <Route path="/order/:id" element={<AdminOrderDetails />} />
          <Route
            path="/order/update/:id"
            element={<AdminUpdateOrderStatus />}
          />
          <Route path="/adminLogout" element={<AdminLogOut />} />
          <Route path="/stock/delete/:id" element={<DeleteFruitStock />} />
          <Route path="/notifications" element={<Notification />} />
        </Routes>
      </div>
      <div className="footer-content">
        <AdminFooter />
      </div>
    </div>
  );
}
export default AdminDashBoard;
