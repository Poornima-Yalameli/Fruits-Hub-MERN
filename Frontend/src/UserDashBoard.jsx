import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserNav from "./user/userComponents/UserNav";
import ShopFruits from "./user/userPages/ShopFruits";
import UserFooter from "./user/userComponents/UserFooter";
import UserWelcome from "./user/userPages/UserWelcome";
import UserSignUp from "./user/userAuth/UserSignUp";
import FruitDetails from "./user/userPages/FruitDetails";
import UserLogin from "./user/userAuth/UserLogin";
import UserLogOut from "./user/userAuth/UserLogout";
import MyCart from "./user/userPages/MyCart";
import SearchFruits from "./user/userPages/SearchFruit";
import AddAddress from "./user/userPages/AddAddress";
import GetAddress from "./user/userPages/GetAddress";
import OrderSuccess from "./user/userPages/OrderSuccess";
import OrderList from "./user/userPages/OrderList";
import ForgotPassword from "./user/userAuth/ForgotPassword";
import "./UserDashBoard.css";
import ViewOrderDetails from "./user/userPages/ViewOrderDetails";

function UserDashBoard() {
  return (
    <div className="main-content">
      <div className="navbar-container">
        <UserNav />
      </div>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<UserWelcome />} />
          <Route path="/allFruits" element={<ShopFruits />} />
          <Route path="/search/:searchTerm" element={<SearchFruits />} />
          <Route path="/fruits/:id" element={<FruitDetails />} />
          <Route path="/signup" element={<UserSignUp />} />
          <Route path="/login" element={<UserLogin />} />
          <Route path="/logout" element={<UserLogOut />} />
          <Route path="/cart" element={<MyCart />} />
          <Route path="/addAddress" element={<AddAddress />} />
          <Route path="/getAddress" element={<GetAddress />} />
          <Route path="/order-success/:orderId" element={<OrderSuccess />} />
          <Route path="/orders" element={<OrderList />} />
          <Route path="/forgotPassword" element={<ForgotPassword />} />
          <Route path="/order/:orderId" element={<ViewOrderDetails />} />
        </Routes>
      </div>
      <div className="footer-container">
        <UserFooter />
      </div>
    </div>
  );
}
export default UserDashBoard;
