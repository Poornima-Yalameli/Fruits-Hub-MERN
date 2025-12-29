import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Notification.css";

function Notification() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("adminToken");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNotifications = async () => {
      if (!token) {
        setNotifications([]);
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(`/api/notifications`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.status === 403) {
          localStorage.removeItem("adminToken"); // remove expired token
          alert("Session expired, please log in again.");
          navigate("/user/allFruits");
          return;
        }
        const data = await res.json();
        console.log("notifications fetched:", data);
        setNotifications(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching notifications:", error);
        setLoading(false);
      }
    };
    fetchNotifications();
  }, []);
  if (loading) return <div>Loading notifications....</div>;
  if (notifications.length === 0) return <div>No notifications available</div>;
  return (
    <div>
      {notifications.map((note) => (
        <div key={note._id} className="notification mb-3">
          <br></br>
          <span className="noteidlabel">Stock added by:</span>&nbsp;
          <span>{note.addedBy}</span>
          <br></br>
          <span className="noteidvalue">
            {note.message.replace("New order placed by user ID:", "").trim()}
          </span>{" "}
          <br></br>
          <span className="notetime">
            {new Date(note.createdAt).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}
export default Notification;
