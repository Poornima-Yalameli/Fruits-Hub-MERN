import { Modal } from "react-responsive-modal";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../popupStyles/Popup.css";
import "./UserSignUp.css";
import { formValidation } from "../../javascript/scriptValidation";

function UserSignUp() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [open, setOpen] = useState(true);

  useEffect(() => {
    formValidation();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await res.json();
      console.log(data.message);

      if (res.ok) {
        alert("Signup successful!");
        // Optionally, you can log in the user automatically after signup
        navigate("/user/login");
      } else {
        alert("Signup failed. Try again.");
      }

      setUsername("");
      setEmail("");
      setPassword("");
      setOpen(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Modal
      open={open}
      onClose={() => {
        setOpen(false);
        navigate("/user/allFruits");
      }}
      center
      closeOnOverlayClick={false}
      styles={{
        modal: {
          width: "70vw",
          overflow: "auto",
          padding: "3rem",
          backgroundColor: "#f2f2f2",
        },
        closeButton: {
          fill: "#8b0000",
        },
      }}
    >
      <form className="needs-validation" onSubmit={handleSubmit} noValidate>
        <h6 className="text-center header">
          FruitsHub
          <i className="fa-solid fa-apple-whole"></i>
        </h6>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            Username
          </label>
          <input
            name="username"
            className="form-control single-line-input"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            name="email"
            type="email"
            className="form-control single-line-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            name="password"
            type="password"
            className="form-control single-line-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="text-center">
          <button type="submit" className="btn btn-sm text-uppercase auth-btn">
            SignUp
          </button>
        </div>
      </form>
    </Modal>
  );
}
export default UserSignUp;
