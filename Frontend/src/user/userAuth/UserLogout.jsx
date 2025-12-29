import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function UserLogOut() {
  const navigate = useNavigate();

  useEffect(() => {
    const logout = async () => {
      const token = localStorage.getItem("userToken");
      if (!token) {
        alert("You are already logged out!");
        navigate("/user/allFruits");
        return;
      }
      try {
        const res = await fetch("/api/logout", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (res.ok) {
          localStorage.removeItem("userToken");
          localStorage.removeItem("cart");

          alert("You are logged out!");
          navigate("/user/allFruits");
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
export default UserLogOut;
