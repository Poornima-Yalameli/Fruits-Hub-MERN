import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogOut() {
  const navigate = useNavigate();

  useEffect(() => {
    const logout = async () => {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        alert("You are already logged out!");
        navigate("/admin");
        return;
      }
      try {
        const res = await fetch("/api/adminLogout", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`, // send token
          },
        });
        if (res.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          alert("Session expired. Please login again.");
          navigate("/admin-login");
          return;
        }
        const data = await res.json();

        if (res.ok) {
          localStorage.removeItem("adminToken");
          localStorage.removeItem("role");
          alert("You are logged out!");
          navigate("/admin");
        } else {
          alert(data.message || "Logout failed");
        }
      } catch (err) {
        alert("Something went wrong while logging out");
        console.error(err);
      }
    };

    logout();
  }, [navigate]);
  return <div>Logging you out...</div>;
}
export default AdminLogOut;
