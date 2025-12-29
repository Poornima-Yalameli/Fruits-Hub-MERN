import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AdminDashBoard from "./AdminDashBoard";
import UserDashBoard from "./UserDashBoard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/admin/*" element={<AdminDashBoard />} />
        <Route path="/user/*" element={<UserDashBoard />} />
      </Routes>
    </Router>
  );
}
export default App;
